// App flow: home -> lobby -> match -> results.
import { firebaseConfig } from './firebase-config.js';
import { localBackend, firebaseBackend, newRoomCode } from './net.js';
import { createVoice } from './voice.js';
import { LINES, getLevel, isUnlocked, MATCH_SECONDS } from './levels.js';
import { createGame, secondsLeft, clock } from './game.js';
import { T, t, toggleLang } from './i18n.js';
import { h, toast, PLAYER_COLORS } from './dom.js';

const app = document.getElementById('app');
const MAX_PLAYERS = 6;

let backend = null;
let session = null; // { room, code, uid, practice, voice, state, game, view }
let busy = false;

const loadProgress = () => {
  try { return JSON.parse(localStorage.getItem('echo-progress')) || {}; } catch { return {}; }
};
function saveProgress(levelId, stars) {
  const progress = loadProgress();
  progress[levelId] = Math.max(stars, progress[levelId] || 0);
  localStorage.setItem('echo-progress', JSON.stringify(progress));
}

async function onlineBackend() {
  if (!backend) backend = firebaseConfig ? await firebaseBackend(firebaseConfig) : localBackend();
  return backend;
}

const onlinePlayers = (state) => Object.entries(state.players || {})
  .filter(([, p]) => p.name && p.online)
  .sort((a, b) => a[1].joinedAt - b[1].joinedAt);

/** The host, or the longest-standing online player if the host has gone. */
function actingHost(state) {
  const list = onlinePlayers(state);
  return list.some(([id]) => id === state.meta.hostId) ? state.meta.hostId : list[0]?.[0];
}

// ---- home ----
function home() {
  const name = h('input', { maxlength: 14, placeholder: t('nickname'), value: localStorage.getItem('echo-name') || '' });
  const code = h('input', { maxlength: 5, placeholder: t('codeHint'), class: 'code small', autocapitalize: 'characters', value: new URLSearchParams(location.search).get('room') || '' });
  const need = () => {
    const value = name.value.trim();
    if (!value) { toast(t('needName')); name.focus(); return null; }
    localStorage.setItem('echo-name', value);
    return value;
  };
  app.replaceChildren(h('main', { class: 'screen home' },
    h('button', { class: 'ghost lang', onclick: () => { toggleLang(); home(); } }, '中 / EN'),
    h('h1', null, t('title')),
    h('p', { class: 'muted' }, t('tagline')),
    h('div', { class: 'card stack' },
      name,
      h('button', { class: 'primary', onclick: () => need() && enter({ nick: need(), create: true }) }, t('create')),
      h('div', { class: 'row' }, code, h('button', { onclick: () => need() && enter({ nick: need(), code: code.value.trim().toUpperCase() }) }, t('join'))),
      h('button', { class: 'ghost', onclick: () => enter({ nick: name.value.trim() || 'ECHO', create: true, practice: true }) }, t('practice'))),
    firebaseConfig ? null : h('p', { class: 'notice' }, t('localMode'))));
}

async function enter({ nick, create, code, practice }) {
  if (busy) return;
  busy = true;
  if (!practice && firebaseConfig) toast(t('connecting'));
  try {
    const net = practice ? localBackend() : await onlineBackend();
    const uid = net.uid;
    let room;
    let state = null;
    if (create) {
      do {
        code = newRoomCode();
        room = net.room(code);
        state = await room.get();
      } while (state);
      await room.update({ meta: { hostId: uid, status: 'lobby', levelId: 'archive-1', createdAt: room.now() } });
    } else {
      if (!/^[A-Z2-9]{5}$/.test(code)) return toast(t('noRoom'));
      room = net.room(code);
      state = await room.get();
      if (!state?.meta) return toast(t('noRoom'));
      const rejoin = Boolean(state.players?.[uid]);
      if (state.meta.status !== 'lobby' && !Array.from(state.meta.roster || []).includes(uid)) return toast(t('inGame'));
      if (!rejoin && onlinePlayers(state).length >= MAX_PLAYERS) return toast(t('roomFull'));
    }
    const joinedAt = state?.players?.[uid]?.joinedAt || room.now();
    await room.update({ [`players/${uid}/name`]: nick, [`players/${uid}/joinedAt`]: joinedAt, [`players/${uid}/online`]: true, [`players/${uid}/voice`]: null, [`players/${uid}/muted`]: null });
    session = { room, code, uid, practice: Boolean(practice), voice: createVoice(room, uid), state: null, game: null, view: '' };
    if (!practice) history.replaceState(null, '', `?room=${code}`);
    room.present();
    room.watch(onState);
  } catch (error) {
    console.error(error);
    toast(t('netError'));
  } finally {
    busy = false;
  }
}

async function leave() {
  const s = session;
  if (!s) return;
  session = null;
  s.game?.dispose();
  s.voice.stop();
  await s.room.leave(s.state?.meta.status === 'lobby').catch(console.warn);
  history.replaceState(null, '', location.pathname);
  home();
}

async function toggleVoice() {
  const s = session;
  if (!s.voice.on) {
    await s.voice.start();
    if (s.voice.listenOnly) toast(t('listenOnly'));
  } else {
    s.voice.toggleMute();
  }
  s.voice.sync(s.state);
  render();
  s.game?.redraw();
}

function onState(state) {
  if (!session || !state?.meta) return;
  session.state = state;
  session.voice.sync(state);
  render();
}

function render() {
  const s = session;
  if (!s?.state) return;
  const { state } = s;
  const { status } = state.meta;
  if (status === 'playing' && getLevel(state.meta.levelId)) {
    const matchKey = `play:${state.meta.seed}`;
    if (s.view !== matchKey) {
      s.view = matchKey;
      s.game?.dispose();
      s.game = createGame(app, {
        room: s.room, uid: s.uid, practice: s.practice, voice: s.voice, state,
        actingHost: () => actingHost(session.state), onVoice: toggleVoice, onLeave: leave,
      });
    } else {
      s.game.update(state);
    }
    return;
  }
  s.game?.dispose();
  s.game = null;
  if (status === 'won' || status === 'lost') results();
  else lobby();
}

// ---- lobby ----
function startMatch(levelId) {
  const { room, state } = session;
  const roster = onlinePlayers(state).slice(0, MAX_PLAYERS).map(([id]) => id);
  const map = { solved: null, wrong: null, hints: null, notes: null, chat: null, pings: null };
  for (const id of Object.keys(state.players || {})) map[`players/${id}/pos`] = null;
  map.meta = { ...state.meta, status: 'playing', levelId, roster, seed: newRoomCode(), startedAt: room.now(), endedAt: null };
  room.update(map);
}

function lobby() {
  const s = session;
  const { state, uid, code } = s;
  const list = onlinePlayers(state);
  const hostId = actingHost(state);
  const isHost = hostId === uid;
  const selected = getLevel(state.meta.levelId) || getLevel('archive-1');
  const progress = loadProgress();
  const key = JSON.stringify(['lobby', list.map(([id, p]) => [id, p.name, p.voice, p.muted]), hostId, selected.id, s.voice.on, s.voice.muted]);
  if (s.view === key) return;
  s.view = key;
  const enough = s.practice || list.length >= 2;

  const copy = async () => {
    const link = `${location.origin}${location.pathname}?room=${code}`;
    try { await navigator.clipboard.writeText(link); toast(t('copied')); } catch { toast(link); }
  };

  app.replaceChildren(h('main', { class: 'screen lobby' },
    h('button', { class: 'ghost lang', onclick: () => { toggleLang(); s.view = ''; lobby(); } }, '中 / EN'),
    s.practice ? h('h2', null, t('practice')) : h('header', { class: 'roomcode' },
      h('span', { class: 'muted' }, t('room')), h('strong', null, code), h('button', { onclick: copy }, t('copy'))),
    s.practice ? null : h('section', { class: 'card' },
      h('h3', null, `${t('players')} ${list.length}/${MAX_PLAYERS}`),
      h('ul', { class: 'team' }, list.map(([id, p], i) => h('li', null,
        h('span', { class: 'dot', style: `background:${PLAYER_COLORS[i % 6]}` }), p.name,
        id === uid ? ` (${t('you')})` : '', id === hostId ? ` · ${t('host')}` : '', p.voice ? (p.muted ? ' 🔇' : ' 🎤') : ''))),
      h('button', { onclick: toggleVoice }, !s.voice.on ? t('voiceOn') : s.voice.muted ? t('unmute') : t('mute'))),
    h('h3', null, isHost ? t('chooseLevel') : t('hostPicks')),
    h('div', { class: 'lines' }, LINES.map((line) => h('section', { class: 'card line', style: `--accent:#${line.theme.accent.toString(16).padStart(6, '0')}` },
      h('h4', null, T(line.name)),
      h('p', { class: 'muted' }, T(line.blurb)),
      line.levels.map((level, i) => {
        const open = isUnlocked(level.id, progress);
        return h('button', {
          class: 'level', 'aria-pressed': String(level.id === selected.id),
          disabled: !isHost || !open, title: open ? '' : t('locked'),
          onclick: () => s.room.update({ 'meta/levelId': level.id }),
        }, `${i + 1}. ${T(level.name)}`, h('span', null, isHost && !open ? '🔒' : '★'.repeat(progress[level.id] || 0)));
      })))),
    h('p', { class: 'story' }, T(selected.intro)),
    h('div', { class: 'row center' },
      isHost ? h('button', { class: 'primary big', disabled: !enough || !isUnlocked(selected.id, progress), onclick: () => startMatch(selected.id) }, enough ? t('start') : t('needTwo')) : null,
      h('button', { class: 'ghost', onclick: leave }, t('leave')))));
}

// ---- results ----
function results() {
  const s = session;
  const { state, uid } = s;
  const won = state.meta.status === 'won';
  const level = getLevel(state.meta.levelId);
  const used = MATCH_SECONDS - secondsLeft(state, s.room.now());
  const mistakes = Object.keys(state.wrong || {}).length;
  const hints = Object.values(state.hints || {}).reduce((n, x) => n + Object.values(x).filter(Boolean).length, 0);
  const stars = won ? 1 + (hints === 0 ? 1 : 0) + (mistakes <= 1 && used <= MATCH_SECONDS / 2 ? 1 : 0) : 0;
  if (won) saveProgress(level.id, stars);
  const isHost = actingHost(state) === uid;
  const key = JSON.stringify(['results', state.meta.seed, isHost]);
  if (s.view === key) return;
  s.view = key;
  const next = level.line.levels[level.line.levels.findIndex((l) => l.id === level.id) + 1];
  const toLobby = (levelId) => s.room.update({ 'meta/status': 'lobby', 'meta/levelId': levelId });

  app.replaceChildren(h('main', { class: 'screen results' },
    h('h1', null, won ? t('won') : t('lost')),
    h('h3', null, T(level.name)),
    won ? h('p', { class: 'stars' }, '★'.repeat(stars) + '☆'.repeat(3 - stars)) : null,
    won ? h('p', { class: 'story' }, T(level.outro)) : null,
    h('dl', { class: 'card' },
      h('dt', null, t('time')), h('dd', null, clock(used)),
      h('dt', null, t('mistakes')), h('dd', null, String(mistakes)),
      h('dt', null, t('hintsUsed')), h('dd', null, String(hints))),
    h('div', { class: 'row center wrap' },
      isHost ? [
        won && next ? h('button', { class: 'primary', onclick: () => startMatch(next.id) }, t('next')) : null,
        h('button', { onclick: () => startMatch(level.id) }, t('again')),
        h('button', { onclick: () => toLobby(level.id) }, t('toLobby')),
      ] : h('p', { class: 'muted' }, t('waitHost')),
      h('button', { class: 'ghost', onclick: leave }, t('leave')))));
}

home();
