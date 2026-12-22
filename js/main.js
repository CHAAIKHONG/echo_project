// App flow: menu -> case select (alone or in a room) -> match -> results.
import { initPlatform, platform } from './platform.js';
import { firebaseConfig } from './firebase-config.js';
import { localBackend, firebaseBackend, newRoomCode } from './net.js';
import { createVoice } from './voice.js';
import { LINES, THEMES, allLevels, getLevel, isUnlocked, caseAccess, levelSeconds, dailyId, today } from './levels.js';
import { createGame, secondsLeft, clock } from './game.js';
import { createWorld, SPOTS } from './world.js';
import { centreZ } from './scenery.js';
import { GENERATORS, generate } from './puzzles.js';
import { documentView } from './docs.js';
import { lockView } from './locks.js';
import { initLang, getLang, setLang, T, t } from './i18n.js';
import { h, toast, PLAYER_COLORS } from './dom.js';
import { audio } from './audio.js';
import { filterText } from './filter.js';
import { getSettings, saveSettings, loadProgress, loadStats, loadUnsealed, saveUnsealed, recordWin, streak, AWARDS } from './store.js';
import { STEAM_URL, PRIVACY_URL } from './links.js';
/* global BUILD */

const app = document.getElementById('app');
const backdropEl = document.getElementById('backdrop');
const MAX_PLAYERS = 6;
const PROTOCOL = 2; // bump when old and new clients can no longer share a room
const BUILD_ID = typeof BUILD === 'undefined' ? 'dev' : BUILD;

let backend = null;
let session = null; // { room, code, uid, practice, voice, state, game, view, won }
let busy = false;
let backdrop = null; // { world, theme }

// ---- shared bits ----
const button = (label, onclick, cls = '', extra = {}) => h('button', { class: cls, ...extra, onclick: (e) => { audio.play('click'); onclick(e); } }, label);
const starRow = (n) => h('span', { class: 'stars', role: 'img', 'aria-label': `${n}/3` }, [1, 2, 3].map((i) => h('i', { class: i <= n ? 'on' : '' })));
const showAwards = (list) => list.forEach((a) => toast(t('awardGot', { name: T(a.name) }), 'award'));

function setBackdrop(theme) {
  if (backdrop?.theme === theme) return;
  backdrop?.world.dispose();
  backdrop = null;
  if (!theme) return;
  try {
    const s = getSettings();
    backdrop = { theme, world: createWorld(backdropEl, { theme, rooms: 1, attract: true, touch: platform.touch, quality: platform.touch ? 'low' : s.quality, calm: s.calm }) };
  } catch (error) {
    console.warn(error); // no WebGL: the menu still works on a plain background
  }
}

function screen(cls, ...children) {
  app.replaceChildren(h('main', { class: `page ${cls}` }, ...children));
}

const access = (id) => caseAccess(id, { progress: loadProgress(), unsealed: loadUnsealed(), ads: platform.rewardedAds });

/** The story case to continue with: the first open one without a star, or else the first sealed one. */
function nextCase() {
  const progress = loadProgress();
  const left = allLevels().filter((l) => !progress[l.id] && isUnlocked(l.id, progress));
  return left.find((l) => access(l.id) === 'open') || left[0] || allLevels()[0];
}

/** Shows an ad with the rest of the game covered and silent. Resolves true if it was watched to the end. */
async function watchAd(type) {
  const cover = h('div', { class: 'overlay adwait' }, h('p', { class: 'notice' }, t('adLoading')));
  document.body.append(cover);
  try {
    return await platform.ad(type, { onStart: () => audio.setAd(true), onEnd: () => audio.setAd(false) });
  } finally {
    cover.remove();
  }
}

/** Offers the ad for a sealed case. Resolves true once the case is open. */
async function unseal(id) {
  if (!await watchAd('rewarded')) { toast(t('unsealFailed'), 'bad'); return false; }
  saveUnsealed(id);
  audio.play('unlock');
  toast(t('unsealed', { name: T(getLevel(id).name) }), 'good');
  return true;
}

// ---- menu ----
function home() {
  platform.leaveRoom();
  audio.music('menu');
  const progress = loadProgress();
  const stats = loadStats();
  const fresh = !progress.tutorial && !stats.solved;
  const up = nextCase();
  setBackdrop(up.line.theme);
  const dailyStars = stats.daily[today()];
  const days = streak(stats);
  const row = (name, note, onclick, cls = '') => h('button', { class: `entry ${cls}`, onclick: () => { audio.play('click'); onclick(); } }, h('b', null, name), h('span', null, note));
  const dailyNote = [dailyStars ? t('dailyDone') : t('dailyOpen'), days ? t('streak', { n: days }) : ''].filter(Boolean).join(getLang() === 'zh' ? '，' : ', ');
  screen('home',
    h('div', { class: 'masthead' }, h('h1', { 'data-text': t('title') }, t('title')), h('p', null, t('tagline'))),
    h('nav', { class: 'entries' },
      fresh ? row(t('playFirst'), t('playFirstNote'), () => startSolo('tutorial'), 'lead')
        : row(t('solo'), T(up.name), () => enter({ solo: true }), 'lead'),
      row(t('friends'), t('friendsNote'), () => friends()),
      row(t('daily'), dailyNote, () => startSolo(dailyId())),
      h('div', { class: 'row small-entries' },
        button(t('archive'), archive, 'quiet'),
        button(t('settings'), () => openSettings(home), 'quiet'),
        button(getLang() === 'zh' ? 'English' : '中文', () => { setLang(getLang() === 'zh' ? 'en' : 'zh'); home(); }, 'quiet'),
        platform.desktop ? button(t('quit'), () => window.close(), 'quiet') : null,
        STEAM_URL && !platform.desktop && !platform.portal ? h('a', { class: 'quiet', href: STEAM_URL, target: '_blank', rel: 'noopener' }, 'Steam') : null,
        h('a', { class: 'quiet', href: PRIVACY_URL, target: '_blank', rel: 'noopener' }, t('privacy')))));
}

function friends(code = '') {
  const saved = platform.storage.get('echo-name') || '';
  const name = h('input', { maxlength: 14, placeholder: t('nickname'), 'aria-label': t('nickname'), value: saved });
  const codeInput = h('input', { maxlength: 5, placeholder: t('codeHint'), 'aria-label': t('codeHint'), class: 'code', autocapitalize: 'characters', autocomplete: 'off', value: code });
  const need = () => {
    const value = filterText(name.value.trim());
    if (!value) { toast(t('needName'), 'bad'); name.focus(); return null; }
    platform.storage.set('echo-name', value);
    return value;
  };
  const join = () => { const nick = need(); if (nick) enter({ nick, code: codeInput.value.trim().toUpperCase() }); };
  screen('friends',
    button(t('back'), home, 'quiet backlink'),
    h('h1', { class: 'title' }, t('friends')),
    h('section', { class: 'paper stack' },
      name,
      code ? null : button(t('create'), () => { const nick = need(); if (nick) enter({ nick, create: true }); }, 'primary big'),
      code ? null : h('p', { class: 'small' }, t('orJoin')),
      h('form', { class: 'row', onsubmit: (e) => { e.preventDefault(); join(); } }, codeInput, h('button', { class: code ? 'primary' : '' }, t('join')))),
    firebaseConfig ? null : h('p', { class: 'notice' }, t('localMode')));
  (saved ? codeInput : name).focus();
  if (!saved) platform.username().then((u) => { if (u && !name.value) name.value = u.slice(0, 14); });
}

// ---- my files ----
function archive() {
  const stats = loadStats();
  const progress = loadProgress();
  const stars = Object.entries(progress).filter(([id]) => id !== 'tutorial').reduce((n, [, x]) => n + x, 0);
  const levels = allLevels();
  const stat = (label, value) => h('div', null, h('dt', null, label), h('dd', null, String(value)));
  screen('archive',
    button(t('back'), home, 'quiet backlink'),
    h('h1', { class: 'title' }, t('archive')),
    h('dl', { class: 'stats' }, stat(t('statSolved'), stats.solved), stat(t('statStars'), `${stars}/${levels.length * 3}`), stat(t('statLocks'), stats.locks), stat(t('statCoop'), stats.coop)),
    h('h2', null, t('memos')),
    h('p', { class: 'small' }, t('memoHint')),
    h('ul', { class: 'memos' }, levels.filter((l) => l.memo).map((l) => {
      const got = stats.memos.includes(l.id);
      return h('li', { class: got ? 'got' : '' }, h('b', null, T(l.name)), h('p', null, got ? T(l.memo) : t('memoMissing')));
    })),
    h('h2', null, `${t('awards')} ${stats.awards.length}/${AWARDS.length}`),
    h('ul', { class: 'awards' }, AWARDS.map((a) => h('li', { class: stats.awards.includes(a.id) ? 'got' : '' }, h('i'), h('b', null, T(a.name)), h('p', null, T(a.how))))));
}

// ---- settings ----
function openSettings(redraw) {
  document.querySelector('.settings')?.remove();
  const s = getSettings();
  const apply = (patch) => { saveSettings(patch); audio.refresh(); session?.game?.tune(); };
  const slider = (label, key, min, max) => h('label', { class: 'field' }, h('span', null, label),
    h('input', { type: 'range', min, max, step: 0.05, value: s[key], oninput: (e) => apply({ [key]: Number(e.target.value) }), onchange: () => audio.play('click') }));
  const pick = (label, value, options, onpick) => h('div', { class: 'field' }, h('span', null, label), h('div', { class: 'segments' }, options.map(([v, text]) => h('button', { 'aria-pressed': String(v === value), onclick: () => { audio.play('click'); onpick(v); again(); } }, text))));
  const close = () => { box.remove(); window.removeEventListener('keydown', esc, true); session?.game?.setPaused(false); redraw?.(); };
  const again = () => { window.removeEventListener('keydown', esc, true); openSettings(redraw); };
  const esc = (e) => { if (e.code === 'Escape') { e.stopPropagation(); close(); } };
  const box = h('div', { class: 'overlay settings', onpointerdown: (e) => e.target === box && close() }, h('section', { class: 'panel', role: 'dialog', 'aria-label': t('settings') },
    h('header', null, h('h2', null, t('settings')), h('button', { class: 'x', 'aria-label': t('close'), onclick: close }, '✕')),
    h('div', { class: 'panelbody stack' },
      pick(t('setLang'), getLang(), [['zh', '中文'], ['en', 'English']], (v) => setLang(v)),
      slider(t('setMusic'), 'music', 0, 1),
      slider(t('setSfx'), 'sfx', 0, 1),
      slider(t('setLook'), 'sensitivity', 0.4, 2),
      pick(t('setQuality'), s.quality, [['auto', t('qAuto')], ['low', t('qLow')], ['medium', t('qMedium')], ['high', t('qHigh')]], (v) => apply({ quality: v })),
      pick(t('setCalm'), s.calm, [[false, t('off')], [true, t('on')]], (v) => apply({ calm: v })))));
  document.body.append(box);
  window.addEventListener('keydown', esc, true);
  session?.game?.setPaused(true);
}

// ---- rooms ----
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

const startSolo = (levelId) => enter({ solo: true, start: levelId });

async function enter({ nick, create, code, solo, start }) {
  if (busy) return;
  if (session) await leave(true);
  if (!solo && !create && !/^[A-Z2-9]{5}$/.test(code)) { toast(t('badCode'), 'bad'); return; }
  busy = true;
  const waiting = !solo && firebaseConfig ? toast(t('connecting')) : null;
  try {
    const net = solo ? localBackend() : await onlineBackend();
    const { uid } = net;
    let room;
    let state = null;
    if (solo || create) {
      do {
        code = newRoomCode();
        room = net.room(code);
        state = await room.get();
      } while (state);
      await room.update({ meta: { v: PROTOCOL, hostId: uid, status: 'lobby', levelId: nextCase().id, createdAt: room.now() } });
    } else {
      room = net.room(code);
      state = await room.get();
      if (!state?.meta) return void toast(t('noRoom', { code }), 'bad');
      if (state.meta.v !== PROTOCOL) return void toast(t('oldRoom'), 'bad');
      const rejoin = Boolean(state.players?.[uid]);
      if (state.meta.status === 'playing' && !Array.from(state.meta.roster || []).includes(uid)) return void toast(t('inGame'), 'bad');
      if (!rejoin && onlinePlayers(state).length >= MAX_PLAYERS) return void toast(t('roomFull'), 'bad');
    }
    const joinedAt = state?.players?.[uid]?.joinedAt || room.now();
    await room.update({ [`players/${uid}/name`]: nick || 'Agent', [`players/${uid}/joinedAt`]: joinedAt, [`players/${uid}/online`]: true, [`players/${uid}/left`]: null, [`players/${uid}/voice`]: null, [`players/${uid}/muted`]: null });
    session = { room, code, uid, practice: Boolean(solo), voice: createVoice(room, uid), state: null, game: null, view: '', won: '' };
    if (!solo) {
      if (!platform.portal && !platform.desktop) history.replaceState(null, '', `?room=${code}`);
      platform.enterRoom(code, true);
    }
    room.present();
    if (start) {
      session.state = await room.get();
      await startMatch(start);
    }
    room.watch(onState);
  } catch (error) {
    console.error(error);
    backend = null; // try a fresh connection next time
    toast(t('netError'), 'bad');
  } finally {
    waiting?.remove();
    busy = false;
  }
}

async function leave(silent) {
  const s = session;
  if (!s) return;
  session = null;
  s.game?.dispose();
  s.voice.stop();
  // someone who only lost the connection may still come back, so their seat keeps the room alive
  const others = Object.entries(s.state?.players || {}).some(([id, p]) => id !== s.uid && p.name && !p.left);
  await s.room.leave(!others ? 'room' : s.state.meta.status === 'playing' ? 'offline' : 'player').catch(console.warn);
  platform.leaveRoom();
  if (!platform.portal && !platform.desktop) history.replaceState(null, '', location.pathname);
  if (silent !== true) home();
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
  if (!session) return;
  if (!state?.meta) {
    if (session.state && !session.practice) { toast(t('roomGone'), 'bad'); leave(); }
    return;
  }
  session.state = state;
  session.voice.sync(state);
  render();
}

function render() {
  const s = session;
  if (!s?.state) return;
  const { state } = s;
  const { status } = state.meta;
  if (status === 'playing') {
    if (!getLevel(state.meta.levelId)) {
      if (s.view === 'missing') return;
      s.view = 'missing';
      screen('friends', h('p', { class: 'notice' }, t('steamOnly')), button(t('leave'), leave));
      return;
    }
    const matchKey = `play:${state.meta.seed}:${state.meta.startedAt}`;
    if (s.view !== matchKey) {
      s.view = matchKey;
      s.game?.dispose();
      setBackdrop(null);
      platform.enterRoom(s.code, false);
      s.game = createGame(app, {
        room: s.room, uid: s.uid, practice: s.practice, voice: s.voice, state,
        actingHost: () => actingHost(session.state), onVoice: toggleVoice, onLeave: leave,
        onAwards: showAwards, onSettings: () => openSettings(() => s.game?.redraw()),
        onSkip: () => { recordWin({ level: getLevel('tutorial'), stars: 1, seconds: 0, mistakes: 0, hints: 0, players: 1, locks: 0 }); startMatch('archive-1'); },
      });
    } else {
      s.game.update(state);
    }
    return;
  }
  s.game?.dispose();
  s.game = null;
  if (!s.practice) platform.enterRoom(s.code, true);
  if (status === 'won' || status === 'lost') results();
  else lobby();
}

async function startMatch(levelId, { ad } = {}) {
  if (ad && platform.rewardedAds) await watchAd('midgame');
  if (!session) return;
  const { room, state } = session;
  const level = getLevel(levelId);
  const roster = onlinePlayers(state).slice(0, MAX_PLAYERS).map(([id]) => id);
  const map = { solved: null, wrong: null, hints: null, notes: null, chat: null, pings: null, echo: null };
  for (const id of Object.keys(state.players || {})) map[`players/${id}/pos`] = null;
  map.meta = { ...state.meta, status: 'playing', levelId, roster, seed: level.fixedSeed || newRoomCode(), startedAt: room.now(), endedAt: null, bonus: null };
  await room.update(map);
}

// ---- case select ----
function lobby() {
  const s = session;
  const { state, uid, code } = s;
  const list = onlinePlayers(state);
  const hostId = actingHost(state);
  const isHost = hostId === uid;
  const unknown = !getLevel(state.meta.levelId); // the host has a paid case selected
  const selected = getLevel(state.meta.levelId) || allLevels()[0];
  const key = JSON.stringify(['lobby', list.map(([id, p]) => [id, p.name, p.voice, p.muted]), hostId, state.meta.levelId, s.voice.on, s.voice.muted, getLang()]);
  if (s.view === key) return;
  const scroll = app.querySelector('.cases')?.scrollTop || 0;
  s.view = key;
  audio.music('menu');
  setBackdrop(selected.line.theme);
  const progress = loadProgress();
  const stats = loadStats();
  const enough = s.practice || list.length >= 2;
  const choose = (id) => s.room.update({ 'meta/levelId': id });

  const copy = async () => {
    const link = platform.inviteLink(code);
    try { await navigator.clipboard.writeText(link); toast(t('copied'), 'good'); } catch { toast(link); }
  };
  const levelRow = (id, name, right, open = true) => h('button', {
    class: 'case', 'aria-pressed': String((id === selected.id && !unknown) || (id.length === 6 && selected.id.startsWith(id))),
    disabled: !isHost || !open, title: open ? null : t('locked'),
    onclick: () => { audio.play('paper'); choose(id.length === 6 ? `${id}-${newRoomCode()}` : id); },
  }, h('span', null, name), right);
  const tabs = LINES.map((line) => h('section', { class: 'line', style: `--accent:#${line.theme.accent.toString(16).padStart(6, '0')}` },
    h('h2', null, T(line.name)), h('p', null, T(line.blurb)),
    line.levels.map((level) => {
      const state = isHost ? access(level.id) : 'open';
      return levelRow(level.id, T(level.name), state === 'open' ? starRow(progress[level.id] || 0) : h('span', { class: 'locked' }, t(state)), state !== 'locked');
    })));
  tabs.push(h('section', { class: 'line', style: '--accent:#aeb4e6' }, h('h2', null, t('cold')), h('p', null, t('coldBlurb')),
    levelRow(dailyId(), t('daily'), starRow(stats.daily[today()] || 0)),
    [1, 2, 3].map((n) => levelRow(`cold-${n}`, t(`cold${n}`), null))));

  const sealed = isHost && access(selected.id) === 'sealed';
  const before = sealed ? selected.line.levels[selected.index - 1] : null;
  const openSealed = async () => {
    await unseal(selected.id);
    if (session === s && s.state.meta.status === 'lobby') { s.view = ''; lobby(); }
  };
  const best = stats.best[selected.line.id === 'cold' ? 'cold' : selected.id];
  screen('lobby',
    h('header', { class: 'lobbyhead' },
      button(t(s.practice ? 'back' : 'leave'), leave, 'quiet backlink'),
      s.practice ? h('h1', { class: 'title' }, t('chooseLevel')) : h('div', { class: 'roomcode' }, h('span', null, t('room')), h('strong', null, code), button(t('copy'), copy, 'primary'))),
    s.practice ? null : h('section', { class: 'teamcard' },
      h('b', null, t('players', { n: list.length })),
      h('ul', { class: 'team' }, list.map(([id, p], i) => h('li', null,
        h('span', { class: 'lensdot', style: `background:${PLAYER_COLORS[i % 6]}` }), filterText(p.name),
        id === uid ? ` (${t('you')})` : '', id === hostId ? ` ${t('host')}` : '', p.voice ? (p.muted ? ' 🔇' : ' 🎤') : ''))),
      platform.voice ? button(!s.voice.on ? t('voiceOn') : s.voice.muted ? t('unmute') : t('mute'), toggleVoice) : null,
      enough ? null : h('p', { class: 'small' }, t('waitFriends'))),
    h('div', { class: 'desk' },
      h('div', { class: 'cases' }, isHost ? null : h('p', { class: 'small' }, t('hostPicks')), tabs),
      unknown && !isHost ? h('aside', { class: 'folder' }, h('p', null, t('steamOnly'))) : h('aside', { class: 'folder' },
        h('h2', null, T(selected.name)),
        h('p', null, T(selected.intro)),
        h('dl', null,
          h('dt', null, t('limit')), h('dd', null, clock(levelSeconds(selected))),
          best ? [h('dt', null, t('best')), h('dd', null, clock(best))] : null),
        sealed ? [
          h('p', { class: 'small' }, t('sealedNote', { name: T(before.name) })),
          button(`▶ ${t('unsealAd')}`, openSealed, 'primary big'),
          button(t('unsealStars'), () => choose(before.id), 'primary big'),
        ] : isHost ? button(enough ? t('start') : t('needTwo'), () => startMatch(selected.id), 'primary big', { disabled: !enough || !isUnlocked(selected.id, progress) }) : null)));
  app.querySelector('.cases').scrollTop = scroll;
}

// ---- results ----
function results() {
  const s = session;
  const { state, uid } = s;
  const won = state.meta.status === 'won';
  const level = getLevel(state.meta.levelId);
  const isHost = actingHost(state) === uid;
  const key = JSON.stringify(['results', state.meta.seed, state.meta.startedAt, isHost]);
  if (s.view === key) return;
  s.view = key;
  const mistakes = Object.keys(state.wrong || {}).length;
  const hints = Object.values(state.hints || {}).reduce((n, x) => n + Object.values(x || {}).filter(Boolean).length, 0);
  const used = (state.meta.endedAt - state.meta.startedAt) / 1000;
  const half = levelSeconds(level) / 2;
  const stars = won ? 1 + (hints === 0 ? 1 : 0) + (mistakes <= 1 && used <= half ? 1 : 0) : 0;
  const matchKey = `${state.meta.seed}:${state.meta.startedAt}`;
  if (won && s.won !== matchKey) {
    s.won = matchKey;
    const fresh = recordWin({ level, stars, seconds: Math.round(used), mistakes, hints, players: s.practice ? 1 : state.meta.roster.length, locks: level.puzzles.length });
    setTimeout(() => showAwards(fresh), 1400);
    if (stars === 3) platform.celebrate();
  }
  audio.music('menu');
  audio.play(won ? 'win' : 'lose');
  if (won) setTimeout(() => audio.play('stamp'), 350);
  setBackdrop(level.line.theme);

  const tutorial = level.id === 'tutorial';
  const next = tutorial ? getLevel('archive-1') : level.line.levels[level.line.levels.findIndex((l) => l.id === level.id) + 1];
  const daily = level.line.id === 'daily';
  const again = (id) => startMatch(id, { ad: true });
  const sealed = Boolean(won && next && isHost && access(next.id) === 'sealed');
  const openNext = async () => { if (await unseal(next.id) && session === s && s.state.meta.status === 'won') startMatch(next.id); };
  const share = async () => {
    const text = t('shareText', { date: level.id.slice(6), stars: '★'.repeat(stars) + '☆'.repeat(3 - stars), time: clock(used) });
    try { await navigator.clipboard.writeText(text); toast(t('copied'), 'good'); } catch { toast(text); }
  };
  const moreTime = async () => {
    const seen = await watchAd('rewarded');
    if (!session) return;
    if (!seen) { toast(t('adFailed'), 'bad'); return; }
    // carry on where the clock stopped, with five extra minutes
    const now = s.room.now();
    await s.room.update({ 'meta/status': 'playing', 'meta/startedAt': state.meta.startedAt + (now - state.meta.endedAt), 'meta/endedAt': null, 'meta/bonus': (state.meta.bonus || 0) + 300 });
  };

  screen('results', h('section', { class: `folder report ${won ? 'won' : 'lost'}` },
    h('p', { class: 'casename' }, T(level.name)),
    h('h1', { class: 'stamp' }, t(won ? 'won' : 'lost')),
    won && !tutorial ? starRow(stars) : null,
    h('p', { class: 'story' }, won ? T(level.outro) : t('lostNote')),
    tutorial ? null : h('dl', null,
      h('dt', null, t('time')), h('dd', null, clock(used)),
      h('dt', null, t('mistakes')), h('dd', null, String(mistakes)),
      h('dt', null, t('hintsUsed')), h('dd', null, String(hints))),
    won && stars < 3 && !tutorial ? h('p', { class: 'small' }, t('starRule')) : null,
    h('div', { class: 'actions' }, isHost ? [
      sealed ? [
        h('p', { class: 'small' }, t('sealedNext', { name: T(next.name) })),
        button(`▶ ${t('unsealAd')}`, openNext, 'primary big'),
        button(t('unsealStars'), () => startMatch(level.id), 'primary big'),
      ] : won && next ? button(t('next'), () => startMatch(next.id, { ad: !tutorial }), 'primary big') : null,
      won && daily ? button(t('shareDaily'), share, 'primary big') : null,
      won && level.line.id === 'cold' ? button(t('another'), () => again(`cold-${level.id[5]}-${newRoomCode()}`), 'primary big') : null,
      !won ? button(t('retry'), () => again(level.id), 'primary big') : null,
      !won && s.practice && platform.rewardedAds ? button(`▶ ${t('moreTime')}`, moreTime, 'primary big') : null,
      won && !tutorial && !sealed ? button(t('again'), () => again(level.id)) : null,
      button(t('toLobby'), () => s.room.update({ 'meta/status': 'lobby', 'meta/levelId': won && next ? next.id : daily ? nextCase().id : level.id })),
    ] : h('p', { class: 'small' }, t('waitHost')),
    button(s.practice ? t('home') : t('leave'), leave, 'quiet'))));
}

// ---- start ----
/** Reloads once if a newer version has been published, so everyone in a room runs the same one. */
async function refreshIfOutdated() {
  if (platform.portal || platform.desktop || BUILD_ID === 'dev' || session) return;
  try {
    const { build } = await (await fetch('version.json', { cache: 'no-store' })).json();
    if (build !== BUILD_ID && !session && sessionStorage.getItem('echo-reloaded') !== build) {
      sessionStorage.setItem('echo-reloaded', build);
      location.reload();
    }
  } catch { /* offline: keep playing the version we have */ }
}

async function boot() {
  await initPlatform();
  initLang();
  if (platform.touch) document.documentElement.classList.add('touch');
  const guest = async () => platform.storage.get('echo-name') || (await platform.username())?.slice(0, 14) || `Agent${100 + Math.floor(Math.random() * 900)}`;
  const invited = String(platform.invitedRoom()).toUpperCase();
  platform.onInvite(async (code) => enter({ nick: await guest(), code: String(code).toUpperCase() }));
  home();
  if (platform.portal && invited) enter({ nick: await guest(), code: invited });
  else if (platform.instantMultiplayer) enter({ nick: await guest(), create: true });
  else if (invited) friends(invited);
  platform.loaded();
  refreshIfOutdated();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshIfOutdated(); });
}
const debug = { access, get session() { return session; }, startSolo, SPOTS, centreZ, getLevel, THEMES, GENERATORS, generate, documentView, lockView, allLevels };
if (BUILD_ID === 'test') window.__game = debug;
boot();
