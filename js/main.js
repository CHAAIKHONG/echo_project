// App flow: menu -> case select (alone or in a room) -> match -> results.
import { initPlatform, platform } from './platform.js';
import { firebaseConfig } from './firebase-config.js';
import { localBackend, firebaseBackend, newRoomCode } from './net.js';
import { createVoice } from './voice.js';
import { LINES, THEMES, allLevels, getLevel, isUnlocked, caseAccess, levelSeconds, themeOf, hasRandomCases, dailyId, today } from './levels.js';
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
import { savedRooms, rememberRoom, forgetRoom, CLEAN } from './rooms.js';
import { getSettings, saveSettings, loadProgress, loadStats, loadUnsealed, saveUnsealed, recordWin, streak, AWARDS } from './store.js';
import { STEAM_URL, PRIVACY_URL } from './links.js';
import { moveHouse } from './move.js';
import { consent, consentBar, consentPanel, decide, mustAsk, onConsent } from './consent.js';
import { startStats, count, countOnce, caseKey } from './stats.js';
/* global BUILD */

const app = document.getElementById('app');
const backdropEl = document.getElementById('backdrop');
const MAX_PLAYERS = 6;
const PROTOCOL = 3; // bump when old and new clients can no longer share a room
const BUILD_ID = typeof BUILD === 'undefined' ? 'dev' : BUILD;

let backend = null;
let session = null; // { room, code, uid, practice, voice, state, game, view, won, theme, after }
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
  app.replaceChildren(h('main', { class: `page ${cls}` }, ...children.filter(Boolean)));
}

/** Closed cases and their stars: your own when you play alone, the room's when you play with friends. */
const progressOf = (s) => (!s || s.practice ? loadProgress() : s.state?.save?.progress || {});
const unsealedOf = (s) => (!s || s.practice ? loadUnsealed() : Object.keys(s.state?.save?.unsealed || {}));
const access = (id, progress = progressOf(session)) => caseAccess(id, { progress, unsealed: unsealedOf(session), ads: platform.rewardedAds });

/** The story case to continue with: the first open one without a star, or else the first sealed one. */
function nextCase(progress = progressOf(session), levels = allLevels()) {
  const left = levels.filter((l) => !progress[l.id] && isUnlocked(l.id, progress));
  return left.find((l) => access(l.id, progress) === 'open') || left[0] || levels[0];
}

/** Shows an ad with the rest of the game covered and silent. Resolves true if it was watched to the end. */
async function watchAd(type) {
  const cover = h('div', { class: 'overlay adwait' }, h('p', { class: 'notice' }, t('adLoading')));
  document.body.append(cover);
  try {
    if (type === 'rewarded') count('ad_ask');
    const seen = await platform.ad(type, { onStart: () => audio.setAd(true), onEnd: () => audio.setAd(false) });
    if (seen && type === 'rewarded') count('ad_done');
    return seen;
  } finally {
    cover.remove();
  }
}

/** Offers the ad for a sealed case. Resolves true once the case is open. */
async function unseal(id) {
  if (!await watchAd('rewarded')) { toast(t('unsealFailed'), 'bad'); return false; }
  if (!session || session.practice) saveUnsealed(id);
  else await session.room.update({ [`save/unsealed/${id}`]: 1 });
  audio.play('unlock');
  toast(t('unsealed', { name: T(getLevel(id).name) }), 'good');
  return true;
}

// ---- menu ----
const trained = () => Boolean(loadProgress().tutorial || loadStats().solved);
/** The first time, whatever you choose starts with the training; your choice follows right after it. */
const begin = (next) => (trained() ? next() : enter({ solo: true, start: 'tutorial', after: next }));

function home() {
  platform.leaveRoom();
  audio.music('menu');
  const stats = loadStats();
  const up = nextCase(loadProgress());
  setBackdrop(up.line.theme);
  const dailyStars = stats.daily[today()];
  const days = streak(stats);
  const row = (name, note, onclick, cls = '') => h('button', { class: `entry ${cls}`, onclick: () => { audio.play('click'); onclick(); } }, h('b', null, name), h('span', null, note));
  const dailyNote = [dailyStars ? t('dailyDone') : t('dailyOpen'), days ? t('streak', { n: days }) : ''].filter(Boolean).join(getLang() === 'zh' ? '，' : ', ');
  const rooms = savedRooms().length;
  screen(mustAsk() ? 'home asking' : 'home',
    h('div', { class: 'masthead' }, h('h1', { 'data-text': t('title') }, t('title')), h('p', null, t('tagline'))),
    h('nav', { class: 'entries' },
      trained() ? null : h('p', { class: 'small' }, t('trainingFirst')),
      row(t('solo'), t('soloNote', { themes: LINES.length, cases: allLevels().length }), () => begin(() => enter({ solo: true })), 'lead'),
      row(t('friends'), rooms ? t('friendsSaved', { n: rooms }) : t('friendsNote'), () => begin(() => friends())),
      row(t('daily'), dailyNote, () => begin(() => startSolo(dailyId()))),
      h('div', { class: 'row small-entries' },
        button(t('training'), () => startSolo('tutorial'), 'quiet'),
        button(t('archive'), archive, 'quiet'),
        platform.portal || platform.desktop ? null : h('a', { class: 'quiet', href: getLang() === 'zh' ? 'guide-zh.html' : 'guide.html' }, t('guide')),
        button(t('settings'), () => openSettings(home), 'quiet'),
        button(getLang() === 'zh' ? 'English' : '中文', () => { setLang(getLang() === 'zh' ? 'en' : 'zh'); home(); }, 'quiet'),
        platform.desktop ? button(t('quit'), () => window.close(), 'quiet') : null,
        STEAM_URL && !platform.desktop && !platform.portal ? h('a', { class: 'quiet', href: STEAM_URL, target: '_blank', rel: 'noopener' }, 'Steam') : null,
        platform.privacyLink ? button(t('privacy'), platform.privacyLink, 'quiet') : h('a', { class: 'quiet', href: PRIVACY_URL, target: '_blank', rel: 'noopener' }, t('privacy')))),
    consentBar(home));
}

const starCount = (progress) => Object.values(progress).reduce((n, x) => n + x, 0);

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
  const roomCard = (room) => {
    const { progress } = room;
    const erase = button(t('eraseRoom'), () => {
      if (!erase.classList.contains('sure')) { erase.classList.add('sure'); erase.textContent = t('eraseSure'); return; }
      forgetRoom(room.code);
      dropRoom(room.code);
      friends(code);
    }, 'quiet');
    return h('li', null,
      h('strong', null, room.code),
      h('div', null, h('b', null, room.names.length ? t('roomWith', { names: room.names.map(filterText).join(getLang() === 'zh' ? '、' : ', ') }) : t('roomAlone')),
        h('span', null, Object.keys(progress).length ? t('roomDone', { n: Object.keys(progress).length, total: allLevels().length, stars: starCount(progress) }) : t('roomFresh'))),
      button(t('continueRoom'), () => { const nick = need(); if (nick) enter({ nick, code: room.code, restore: room }); }, 'primary'), erase);
  };
  const rooms = code ? [] : savedRooms();
  screen(mustAsk() ? 'friends asking' : 'friends',
    button(t('back'), home, 'quiet backlink'),
    h('h1', { class: 'title' }, t('friends')),
    h('div', { class: 'friendsdesk' },
      h('section', { class: 'paper stack' },
        name,
        code ? null : button(t('create'), () => { const nick = need(); if (nick) enter({ nick, create: true }); }, 'primary big'),
        code ? null : h('p', { class: 'small' }, t('createNote')),
        code ? null : h('p', { class: 'small' }, t('orJoin')),
        h('form', { class: 'row', onsubmit: (e) => { e.preventDefault(); join(); } }, codeInput, h('button', { class: code ? 'primary' : '' }, t('join')))),
      rooms.length ? h('section', { class: 'saves' }, h('h2', null, t('savedRooms')), h('ul', null, rooms.map(roomCard))) : null),
    firebaseConfig ? null : h('p', { class: 'notice' }, t('localMode')),
    consentBar(() => friends(code)));
  (saved ? codeInput : name).focus();
  if (!saved) platform.username().then((u) => { if (u && !name.value) name.value = u.slice(0, 14); });
}

/** Leaves a saved room for good; the last one out takes the room with them. */
async function dropRoom(code) {
  try {
    const net = await onlineBackend();
    const room = net.room(code);
    const state = await room.get();
    if (!state) return;
    const others = Object.entries(state.players || {}).some(([id, p]) => id !== net.uid && p.name);
    await room.leave(others ? 'player' : 'room');
  } catch (error) {
    console.warn(error); // offline: it is off this list in any case
  }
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
      pick(t('setCalm'), s.calm, [[false, t('off')], [true, t('on')]], (v) => apply({ calm: v })),
      platform.portal || platform.desktop ? null : h('div', { class: 'field' }, h('span', null, 'Cookie'), h('div', { class: 'segments' }, h('button', { onclick: () => { audio.play('click'); consentPanel(); } }, t('cookiePick')))))));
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
const newMeta = (room, uid) => ({ v: PROTOCOL, hostId: uid, status: 'lobby', levelId: '', createdAt: room.now() });

/** Whether this player can walk back into the match that is still running in an empty room. */
const canResume = (state, uid, now) => state.meta.status === 'lobby'
  || (state.meta.status === 'playing' && Array.from(state.meta.roster || []).includes(uid) && Boolean(getLevel(state.meta.levelId)) && secondsLeft(state, now) > 0);

/** Clears the finished or abandoned match and selects the next case of the team's own progress. */
function backToLobby(state) {
  const progress = state.save?.progress || {};
  return { ...CLEAN, signals: null, 'meta/status': 'lobby', 'meta/roster': null, 'meta/endedAt': null, 'meta/bonus': null, 'meta/levelId': Object.keys(progress).length ? nextCase(progress).id : '' };
}

async function enter({ nick, create, code, solo, start, restore, after }) {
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
      await room.update({ meta: newMeta(room, uid), ...(solo ? {} : { save: { startedAt: room.now() } }) });
      if (!solo) count('room_new');
    } else {
      room = net.room(code);
      state = await room.get();
      if (!state?.meta && restore) { // the room is gone, but this browser still has its save
        await room.update({ meta: newMeta(room, uid), save: { startedAt: room.now(), progress: restore.progress, unsealed: restore.unsealed } });
        state = await room.get();
      }
      if (!state?.meta) return void toast(t('noRoom', { code }), 'bad');
      if (state.meta.v !== PROTOCOL) return void toast(t('oldRoom'), 'bad');
      if (!onlinePlayers(state).some(([id]) => id !== uid) && !canResume(state, uid, room.now())) {
        await room.update(backToLobby(state)); // nobody is inside: open the save where the team left off
        state = await room.get();
      }
      const rejoin = Boolean(state.players?.[uid]);
      if (state.meta.status === 'playing' && !Array.from(state.meta.roster || []).includes(uid)) return void toast(t('inGame'), 'bad');
      if (!rejoin && onlinePlayers(state).length >= MAX_PLAYERS) return void toast(t('roomFull'), 'bad');
      count(restore ? 'room_back' : 'room_join');
    }
    const joinedAt = state?.players?.[uid]?.joinedAt || room.now();
    await room.update({ [`players/${uid}/name`]: nick || 'Agent', [`players/${uid}/joinedAt`]: joinedAt, [`players/${uid}/online`]: true, [`players/${uid}/left`]: null, [`players/${uid}/voice`]: null, [`players/${uid}/muted`]: null });
    session = { room, code, uid, practice: Boolean(solo), voice: createVoice(room, uid), state: null, game: null, view: '', won: '', after };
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
  // a room shared with friends is a save and stays; the last one out only clears the match.
  // Someone who merely lost the connection may still come back to it.
  if (!s.practice && s.state) {
    remember(s);
    const others = Object.entries(s.state.players || {}).some(([id, p]) => id !== s.uid && p.name && !p.left);
    if (!others) await s.room.update(backToLobby(s.state)).catch(console.warn);
  }
  await s.room.leave(s.practice ? 'room' : 'offline').catch(console.warn);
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

const remember = (s) => rememberRoom(s.code, {
  names: Object.entries(s.state.players || {}).filter(([id, p]) => id !== s.uid && p.name).map(([, p]) => p.name),
  save: s.state.save,
});

function onState(state) {
  if (!session) return;
  if (!state?.meta) {
    if (session.state && !session.practice) { toast(t('roomGone'), 'bad'); leave(); }
    return;
  }
  session.state = state;
  if (!session.practice) remember(session);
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
      countOnce(state.meta.levelId === 'tutorial' ? 'tutorial' : 'play');
      s.game?.dispose();
      setBackdrop(null);
      platform.enterRoom(s.code, false);
      s.game = createGame(app, {
        room: s.room, uid: s.uid, practice: s.practice, voice: s.voice, state,
        actingHost: () => actingHost(session.state), onVoice: toggleVoice, onLeave: leave,
        onAwards: showAwards, onSettings: () => openSettings(() => s.game?.redraw()),
        onSkip: () => { countOnce('trained'); recordWin({ level: getLevel('tutorial'), stars: 1, seconds: 0, mistakes: 0, hints: 0, players: 1, locks: 0 }); afterTraining(); },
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

/** Training is over: on to whatever the player had chosen. */
async function afterTraining() {
  const next = session?.after;
  await leave(true);
  if (next) next(); else home();
}

async function startMatch(levelId, { ad } = {}) {
  if (ad && platform.rewardedAds) await watchAd('midgame');
  if (!session) return;
  const { room, state } = session;
  const level = getLevel(levelId);
  const roster = onlinePlayers(state).slice(0, MAX_PLAYERS).map(([id]) => id);
  const map = { ...CLEAN };
  for (const id of Object.keys(state.players || {})) map[`players/${id}/pos`] = null;
  map.meta = { ...state.meta, status: 'playing', levelId, roster, seed: level.fixedSeed || newRoomCode(), startedAt: room.now(), endedAt: null, bonus: null };
  await room.update(map);
  count(`play_${caseKey(level)}`);
  if (levelId !== 'tutorial') count(`team_${roster.length}`);
}

// ---- theme and case select ----
const accent = (theme) => `--accent:#${theme.accent.toString(16).padStart(6, '0')}`;

function lobby() {
  const s = session;
  const { state, uid, code } = s;
  const list = onlinePlayers(state);
  const hostId = actingHost(state);
  const isHost = hostId === uid;
  const { levelId } = state.meta;
  const selected = levelId ? getLevel(levelId) : null;
  const unknown = Boolean(levelId) && !selected; // the host has a paid case selected
  // the host may be back at the themes while a case is still selected; everyone else follows the selected case
  const line = isHost && s.theme !== undefined ? LINES.find((l) => l.id === s.theme) : selected && themeOf(selected);
  const key = JSON.stringify(['lobby', list.map(([id, p]) => [id, p.name, p.voice, p.muted]), hostId, levelId, line?.id, state.save, s.voice.on, s.voice.muted, getLang()]);
  if (s.view === key) return;
  const same = s.shown === `${line?.id}` && app.querySelector('.lobby');
  const scroll = same ? [app.querySelector('.lobby').scrollTop, app.querySelector('.cases')?.scrollTop || 0] : [0, 0];
  s.view = key;
  s.shown = `${line?.id}`;
  audio.music('menu');
  const progress = progressOf(s);
  setBackdrop((line || nextCase(progress).line).theme);

  const copy = async () => {
    if (platform.canInvite) {
      if (!await platform.invite(code, t('inviteText'))) toast(t('inviteCode', { code }));
      return;
    }
    const link = platform.inviteLink(code);
    try { await navigator.clipboard.writeText(link); toast(t('copied'), 'good'); } catch { toast(link); }
  };
  const again = () => { s.view = ''; if (session === s) render(); };
  const ui = { s, list, isHost, selected, progress, enough: s.practice || list.length >= 2, choose: (id) => s.room.update({ 'meta/levelId': id }), go: (theme) => { s.theme = theme; again(); }, again };
  screen(`lobby ${line ? 'incases' : 'inthemes'}`,
    h('header', { class: 'lobbyhead' },
      line && isHost ? button(`← ${t('themes')}`, () => ui.go(null), 'quiet backlink') : button(t(s.practice ? 'back' : 'leave'), leave, 'quiet backlink'),
      s.practice ? null : h('div', { class: 'roomcode' }, h('span', null, t('room')), h('strong', null, code), button(t(platform.canInvite ? 'inviteFriends' : 'copy'), copy, 'primary'))),
    s.practice ? null : h('section', { class: 'teamcard' },
      h('b', null, t('players', { n: list.length })),
      h('ul', { class: 'team' }, list.map(([id, p], i) => h('li', null,
        h('span', { class: 'lensdot', style: `background:${PLAYER_COLORS[i % 6]}` }), filterText(p.name),
        id === uid ? ` (${t('you')})` : '', id === hostId ? ` ${t('host')}` : '', p.voice ? (p.muted ? ' 🔇' : ' 🎤') : ''))),
      platform.voice ? button(!s.voice.on ? t('voiceOn') : s.voice.muted ? t('unmute') : t('mute'), toggleVoice) : null,
      h('p', { class: 'small' }, t(ui.enough ? 'roomSaves' : 'waitFriends'))),
    unknown && !isHost ? h('p', { class: 'notice' }, t('steamOnly'))
      : line ? caseList(line, ui)
        : isHost ? themeGrid(ui) : h('p', { class: 'notice' }, t('hostPicks')));
  if (same) {
    app.querySelector('.lobby').scrollTop = scroll[0];
    const cases = app.querySelector('.cases');
    if (cases) cases.scrollTop = scroll[1];
  }
}

const nextInLine = (line, progress) => nextCase(progress, allLevels().filter((l) => l.line === line));

function themeGrid({ progress, choose, go, selected }) {
  const stats = loadStats();
  const daily = getLevel(dailyId());
  const open = (line) => {
    audio.play('paper');
    go(line.id);
    if (!selected || themeOf(selected) !== line) choose(nextInLine(line, progress).id);
  };
  return h('div', { class: 'themes' },
    h('h1', { class: 'title' }, t('chooseTheme')),
    h('div', { class: 'prints' }, LINES.map((line) => {
      const stars = line.levels.reduce((n, l) => n + (progress[l.id] || 0), 0);
      const done = line.levels.filter((l) => progress[l.id]).length;
      return h('button', { class: 'print', 'data-theme': line.id, style: accent(line.theme), onclick: () => open(line) },
        line.picture ? h('img', { src: line.picture, alt: '', width: 640, height: 800, loading: 'lazy' }) : h('i', { class: 'noimg' }),
        h('b', null, T(line.name)),
        h('span', null, T(line.blurb)),
        h('em', null, t('themeDone', { n: done, total: line.levels.length }), h('span', { class: 'stars' }, h('i', { class: 'on' })), `${stars}/${line.levels.length * 3}`));
    })),
    h('button', { class: 'entry daily', onclick: () => { audio.play('paper'); go(daily.line.home); choose(daily.id); } },
      h('b', null, t('daily')), h('span', null, `${T(daily.name)} (${T(themeOf(daily).name)})`), starRow(stats.daily[today()] || 0)));
}

function caseList(line, { s, isHost, selected, progress, enough, choose, again }) {
  const stats = loadStats();
  // the choice may still be on its way to the room
  const pick = selected && themeOf(selected) === line ? selected : nextInLine(line, progress);
  const row = (id, name, right, { open = true, n } = {}) => h('button', {
    class: 'case', 'aria-pressed': String(id === pick.id), disabled: !isHost || !open, title: open ? null : t('locked'),
    onclick: () => { audio.play('paper'); choose(id); },
  }, n ? h('i', null, String(n)) : null, h('span', null, name), right);
  const stories = line.levels.map((level, i) => {
    const how = isHost ? access(level.id) : 'open';
    return row(level.id, T(level.name), how === 'open' ? starRow(progress[level.id] || 0) : h('span', { class: 'locked' }, t(how === 'locked' ? 'lockedShort' : how)), { open: how !== 'locked', n: i + 1 });
  });
  const random = hasRandomCases(line) ? h('div', { class: 'random' }, h('h3', null, t('cold')), h('p', { class: 'small' }, t('coldBlurb')),
    h('div', { class: 'row' }, [1, 2, 3].map((n) => h('button', {
      class: 'case', disabled: !isHost, 'aria-pressed': String(pick.id.startsWith(`cold-${n}`)),
      onclick: () => { audio.play('paper'); choose(`cold-${n}-${newRoomCode()}-${line.id}`); },
    }, t(`cold${n}`))))) : null;

  const story = pick.line.id === line.id;
  const sealed = isHost && story && access(pick.id) === 'sealed';
  const before = sealed ? line.levels[pick.index - 1] : null;
  const openSealed = async () => { await unseal(pick.id); if (session === s && s.state.meta.status === 'lobby') again(); };
  const best = stats.best[pick.line.id === 'cold' ? 'cold' : pick.id];
  return h('div', { class: 'desk', style: accent(line.theme) },
    h('div', { class: 'cases' },
      h('div', { class: 'line' }, h('h1', { class: 'title' }, T(line.name)), h('p', null, T(line.blurb))),
      isHost ? null : h('p', { class: 'small' }, t('hostPicks')),
      stories, random),
    h('aside', { class: 'folder' },
      h('h2', null, T(pick.name)),
      h('p', null, T(pick.intro)),
      h('dl', null,
        h('dt', null, t('locks')), h('dd', null, String(pick.puzzles.length)),
        h('dt', null, t('limit')), h('dd', null, clock(levelSeconds(pick))),
        best ? [h('dt', null, t('best')), h('dd', null, clock(best))] : null),
      sealed ? [
        h('p', { class: 'small' }, t('sealedNote', { name: T(before.name) })),
        button(`▶ ${t('unsealAd')}`, openSealed, 'primary big'),
        button(t('unsealStars'), () => choose(before.id), 'primary big'),
      ] : isHost ? button(enough ? t('start') : t('needTwo'), () => startMatch(pick.id), 'primary big', { disabled: !enough || (story && !isUnlocked(pick.id, progress)) }) : null));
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
  const steps = Object.values(state.hints || {}).map((x) => Object.keys(x || {}).filter((k) => x[k]));
  const hints = steps.flat().length;
  const told = steps.flat().includes('3'); // the last step of the help is the answer itself
  const used = (state.meta.endedAt - state.meta.startedAt) / 1000;
  const half = levelSeconds(level) / 2;
  const stars = !won ? 0 : told ? 1 : 1 + (hints === 0 ? 1 : 0) + (mistakes <= 1 && used <= half ? 1 : 0);
  const matchKey = `${state.meta.seed}:${state.meta.startedAt}`;
  if (won && s.won !== matchKey) {
    s.won = matchKey;
    const fresh = recordWin({ level, stars, seconds: Math.round(used), mistakes, hints, players: s.practice ? 1 : state.meta.roster.length, locks: level.puzzles.length });
    setTimeout(() => showAwards(fresh), 1400);
    if (stars === 3) platform.celebrate();
    if (!s.practice && LINES.includes(level.line) && stars > (progressOf(s)[level.id] || 0)) s.room.update({ [`save/progress/${level.id}`]: stars });
  }
  if (won) countOnce(level.id === 'tutorial' ? 'trained' : 'win');
  if (isHost && s.counted !== `${matchKey}:${won}`) { // one count per team
    s.counted = `${matchKey}:${won}`;
    const name = caseKey(level);
    count(`${won ? 'win' : 'lose'}_${name}`);
    count(`hint_${name}`, hints);
    if (won) { count(`secs_${name}`, used); count(`stars_${name}`, stars); }
  }
  audio.music('menu');
  audio.play(won ? 'win' : 'lose');
  if (won) setTimeout(() => audio.play('stamp'), 350);
  setBackdrop(level.line.theme);

  const tutorial = level.id === 'tutorial';
  const progress = { ...progressOf(s) };
  if (won) progress[level.id] = Math.max(stars, progress[level.id] || 0); // the room's copy may still be on its way
  const next = level.line.levels[level.line.levels.findIndex((l) => l.id === level.id) + 1];
  const daily = level.line.id === 'daily';
  const again = (id) => startMatch(id, { ad: true });
  const sealed = Boolean(won && next && isHost && access(next.id, progress) === 'sealed');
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

  if (tutorial) {
    s.after ??= () => enter({ solo: true });
    return screen('results', h('section', { class: 'folder report won' },
      h('h1', { class: 'stamp' }, t('trained')),
      h('p', { class: 'story' }, T(level.outro)),
      h('ul', { class: 'learned' }, ['learn1', 'learn2', 'learn3'].map((k) => h('li', null, t(k)))),
      h('div', { class: 'actions' }, button(t('startReal'), afterTraining, 'primary big'))));
  }
  const toLobby = () => {
    s.theme = won && !next && level.line.id !== 'cold' ? null : undefined;
    s.room.update({ ...CLEAN, 'meta/status': 'lobby', 'meta/levelId': won && next ? next.id : level.id });
  };

  return screen('results', h('section', { class: `folder report ${won ? 'won' : 'lost'}` },
    h('p', { class: 'casename' }, T(level.name)),
    h('h1', { class: 'stamp' }, t(won ? 'won' : 'lost')),
    won ? starRow(stars) : null,
    h('p', { class: 'story' }, won ? T(level.outro) : t('lostNote')),
    h('dl', null,
      h('dt', null, t('time')), h('dd', null, clock(used)),
      h('dt', null, t('mistakes')), h('dd', null, String(mistakes)),
      h('dt', null, t('hintsUsed')), h('dd', null, String(hints))),
    won && stars < 3 ? h('p', { class: 'small' }, t('starRule')) : null,
    h('div', { class: 'actions' }, isHost ? [
      sealed ? [
        h('p', { class: 'small' }, t('sealedNext', { name: T(next.name) })),
        button(`▶ ${t('unsealAd')}`, openNext, 'primary big'),
        button(t('unsealStars'), () => startMatch(level.id), 'primary big'),
      ] : won && next ? button(t('next'), () => startMatch(next.id, { ad: true }), 'primary big') : null,
      won && daily ? button(t('shareDaily'), share, 'primary big') : null,
      won && level.line.id === 'cold' ? button(t('another'), () => again(`cold-${level.id[5]}-${newRoomCode()}-${level.line.home}`), 'primary big') : null,
      !won ? button(t('retry'), () => again(level.id), 'primary big') : null,
      !won && s.practice && platform.rewardedAds ? button(`▶ ${t('moreTime')}`, moreTime, 'primary big') : null,
      won && !sealed ? button(t('again'), () => again(level.id)) : null,
      button(t('toLobby'), toLobby),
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

/** Statistics and ads follow the player's cookie choice, now and whenever it changes. */
function applyConsent() {
  startStats({ stats: consent().stats, touch: platform.touch, lang: getLang() });
  platform.personalAds(consent().ads === true);
}

async function boot() {
  if (moveHouse()) return;
  await initPlatform();
  initLang();
  if (getSettings().stats === false && consent().stats === null) decide({ stats: false, ads: false }); // switched off before there was a cookie question
  onConsent(applyConsent);
  applyConsent();
  if (platform.touch) document.documentElement.classList.add('touch');
  const guest = async () => platform.storage.get('echo-name') || (await platform.username())?.slice(0, 14) || `Agent${100 + Math.floor(Math.random() * 900)}`;
  const invited = String(platform.invitedRoom()).toUpperCase();
  platform.onInvite(async (code) => enter({ nick: await guest(), code: String(code).toUpperCase() }));
  home();
  if (platform.portal && invited) enter({ nick: await guest(), code: invited });
  else if (platform.instantMultiplayer) enter({ nick: await guest(), create: true });
  else if (invited) begin(() => friends(invited));
  if (location.hash === '#cookies') { // from the privacy page
    history.replaceState(null, '', location.pathname + location.search);
    if (!platform.portal && !platform.desktop) consentPanel(session ? null : home);
  }
  platform.loaded();
  refreshIfOutdated();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshIfOutdated(); });
}
const debug = { access, get session() { return session; }, startSolo, SPOTS, centreZ, getLevel, THEMES, GENERATORS, generate, documentView, lockView, allLevels };
if (BUILD_ID === 'test') window.__game = debug;
boot();
