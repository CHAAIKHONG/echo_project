// In-match screen: HUD, documents, locks, notes, chat, hints, lenses, tutorial and world wiring.
import { createWorld } from './world.js';
import { buildPuzzles, getLevel, levelSeconds, WRONG_PENALTY_SECONDS, HINT_DELAY_SECONDS } from './levels.js';
import { makeRng } from './puzzles.js';
import { T, t, QUICK } from './i18n.js';
import { h, put, toast, PLAYER_COLORS } from './dom.js';
import { documentView, scrambled } from './docs.js';
import { lockView } from './locks.js';
import { audio } from './audio.js';
import { platform } from './platform.js';
import { filterText } from './filter.js';
import { getSettings, recordMemo } from './store.js';

const SOLO_LENSES = 3;
const LOOKS = { mine: ['desk', 'crate', 'crate'], other: ['desk', 'screen', 'case'] };
const STEPS = ['hintStep1', 'hintStep2', 'hintStep3', 'hintStep4'];
const NUDGE_AFTER = 150; // seconds on one lock without asking for help
const ECHO_SPOTS = [[-2.6, 3.4], [2.6, 3.5], [0, -2.6], [-2.4, -3.6], [3, 0.2]];
const values = (o) => Object.values(o || {});

export function secondsLeft(state, now) {
  const level = getLevel(state.meta.levelId);
  if (level.untimed) return Infinity;
  const end = state.meta.endedAt || now;
  return levelSeconds(level) + (state.meta.bonus || 0) - (end - state.meta.startedAt) / 1000 - values(state.wrong).length * WRONG_PENALTY_SECONDS;
}
export const clock = (sec) => {
  const v = Math.max(0, Math.ceil(sec));
  return `${Math.floor(v / 60)}:${String(v % 60).padStart(2, '0')}`;
};

export function createGame(root, ctx) {
  const { room, uid, practice, voice, actingHost, onVoice } = ctx;
  let state = ctx.state;
  const { levelId, seed } = state.meta;
  const level = getLevel(levelId);
  const { theme } = level.line;
  const tutorial = level.id === 'tutorial';
  const settings = getSettings();
  const touch = platform.touch;
  const roster = Array.from(state.meta.roster);
  // one clue per player at every lock: two players find two, six find six; alone you carry three lenses
  const slots = practice ? SOLO_LENSES : Math.max(2, roster.length);
  const puzzles = buildPuzzles(levelId, seed, slots);
  let slot = Math.max(0, roster.indexOf(uid));
  // '2d' is what the view behind the player was before: a plan of the room
  let mode = !tutorial && ['third', '2d'].includes(platform.storage.get('echo-view')) ? 'third' : 'first';
  let panel = null; // { el, refresh, key, lock }
  let cooldownUntil = 0;
  const startedSeen = room.now();
  const seenChat = new Set(Object.keys(state.chat || {}));
  const seenPings = new Set(Object.keys(state.pings || {}));
  let wrongSeen = values(state.wrong).length;

  const solvedCount = () => {
    let n = 0;
    while (state.solved?.[n]) n++;
    return n;
  };
  const player = (id) => state.players?.[id];
  const nameOf = (id) => filterText(player(id)?.name || '?');
  const colorOfSlot = (i) => PLAYER_COLORS[i % PLAYER_COLORS.length];
  const colorOf = (id) => colorOfSlot(Math.max(0, roster.indexOf(id)));

  /** Which slot can read document j of puzzle i. Falls to a teammate if the owner is offline. */
  function ownerSlot(i, j) {
    const base = (i + j) % slots;
    if (practice) return base;
    for (let k = 0; k < slots; k++) {
      const n = (base + k) % slots;
      if (player(roster[n])?.online) return n;
    }
    return base;
  }

  const objects = puzzles.flatMap((p, i) => [
    { id: `lock-${i}`, kind: 'lock', room: i, puzzle: i },
    ...p.fragments.map((_, j) => ({ id: `doc-${i}-${j}`, kind: 'doc', room: i, puzzle: i, frag: j, spot: j, label: String(j + 1), look: (LOOKS[theme.kit] || LOOKS.other)[(i + j) % 3] })),
  ]);
  // one hidden echo per story case, visible through a single lens
  const rng = makeRng(`echo:${levelId}:${seed}`);
  const echo = level.memo ? { id: 'echo', kind: 'echo', room: rng.int(puzzles.length), at: rng.pick(ECHO_SPOTS), slot: rng.int(slots) } : null;
  let echoHeard = false;
  if (echo) objects.push(echo);

  // ---- layout ----
  const stage = h('div', { class: 'stage' });
  const tint = h('div', { class: 'tint' });
  const hud = h('div', { class: 'hud' });
  const timer = h('div', { class: 'timer', role: 'timer' });
  const coach = h('div', { class: 'coach', hidden: true });
  const prompt = h('button', { class: 'prompt', hidden: true, onclick: () => inspect(world.nearest()) });
  const aim = h('i', { class: 'aim', hidden: true });
  const lookHint = h('p', { class: 'lookhint', hidden: true }, t('lookHint'));
  const stickKnob = h('i');
  const stickBase = h('div', { class: 'stick', hidden: !touch }, stickKnob);
  const overlay = h('div', { class: 'overlay', hidden: true, onpointerdown: (e) => e.target === overlay && close() });
  root.replaceChildren(h('div', { class: `game ${touch ? 'touch' : ''}`, style: `--lens:${colorOfSlot(slot)}` }, stage, tint, aim, hud, timer, coach, prompt, lookHint, stickBase, overlay));
  const gameEl = root.firstChild;

  let world;
  try {
    world = createWorld(stage, {
      theme, rooms: puzzles.length, objects, touch,
      quality: settings.quality, sensitivity: settings.sensitivity, calm: settings.calm,
      onTap: (id) => inspect(id), onStep: () => audio.play('step', theme.kit),
    });
  } catch (error) {
    console.error(error);
    root.replaceChildren(h('main', { class: 'page' }, h('p', { class: 'notice' }, t('noWebgl')), h('button', { onclick: ctx.onLeave }, t('home'))));
    return { update() {}, redraw() {}, dispose() {} };
  }
  world.pose.x = practice ? 0 : (slot % 3 - 1) * 1.2;
  world.pose.z = (mode === 'third' ? 2.3 : 3.4) - Math.floor(slot / 3); // the camera behind you needs room too
  world.setMode(mode);
  world.setSelf(colorOfSlot(slot));
  audio.music(theme.music);
  platform.play();

  // ---- panels ----
  function close() {
    if (!panel) return;
    panel.el.remove();
    panel = null;
    overlay.hidden = true;
    world.setEnabled(true);
  }
  function open(title, body, { refresh, key, wide, aside } = {}) {
    panel?.el.remove();
    const el = h('section', { class: `panel ${wide ? 'wide' : ''}`, role: 'dialog', 'aria-label': title, tabindex: '-1' },
      h('header', null, h('h2', null, title), h('button', { class: 'x', 'aria-label': t('close'), onclick: () => { audio.play('click'); close(); } }, '✕')),
      h('div', { class: 'panelbody' }, body, aside || null));
    overlay.append(el);
    overlay.hidden = false;
    world.setEnabled(false);
    panel = { el, refresh, key };
    refresh?.();
    el.focus({ preventScroll: true });
  }

  function inspect(id) {
    const o = objects.find((x) => x.id === id);
    if (!o) return;
    if (o.kind === 'doc') openDocument(o);
    else if (o.kind === 'echo') hearEcho();
    else openLock(o.puzzle);
  }

  function hearEcho() {
    if (echoHeard) return;
    echoHeard = true;
    world.setShown('echo', false);
    audio.play('echo');
    room.update({ echo: uid }); // teammates get it in their files too
    const fresh = recordMemo(levelId);
    open(t('echoFound'), h('div', { class: 'memo' }, h('blockquote', null, T(level.memo)), h('p', { class: 'small' }, t('echoSaved'))));
    ctx.onAwards(fresh);
  }

  function openDocument(o) {
    const fragment = puzzles[o.puzzle].fragments[o.frag];
    const owner = ownerSlot(o.puzzle, o.frag);
    if (owner === slot) {
      audio.play('paper');
      step.read.add(o.id);
      if (!state.read?.[o.puzzle]?.[o.frag]) room.update({ [`read/${o.puzzle}/${o.frag}`]: true });
      return open(T(fragment.title), h('div', { class: 'reveal', style: `--lens:${colorOfSlot(slot)}` }, documentView(fragment)));
    }
    audio.play('paper');
    step.blocked = true;
    const body = h('div', { class: 'blocked' }, scrambled(colorOfSlot(owner)),
      h('p', null, h('span', { class: 'lensdot', style: `background:${colorOfSlot(owner)}` }), practice ? t('lockedSolo') : t('lockedClue', { name: nameOf(roster[owner]) })),
      practice ? h('button', { class: 'primary', style: `--go:${colorOfSlot(owner)}`, onclick: () => { setLens(owner); openDocument(o); } }, t('useLens', { n: owner + 1 })) : null);
    return open(t('clue'), body);
  }

  function noteList(withDelete) {
    const notes = Object.entries(state.notes || {});
    if (!notes.length) return [h('li', { class: 'muted' }, t('emptyNotes'))];
    return notes.map(([key, n]) => h('li', null,
      practice ? null : h('b', { style: `color:${colorOf(n.by)}` }, nameOf(n.by)), h('span', null, filterText(n.text)),
      withDelete ? h('button', { class: 'x', 'aria-label': t('erase'), onclick: () => room.update({ [`notes/${key}`]: null }) }, '✕') : null));
  }

  function openLock(i) {
    const puzzle = puzzles[i];
    if (state.solved?.[i]) return open(T(puzzle.title), h('p', null, t('solvedAlready')));
    if (i > solvedCount()) return undefined;
    const device = lockView(puzzle.input);
    const go = h('button', { class: 'primary big', onclick: submit }, t('submit'));
    function submit() {
      if (!device.full() || state.solved?.[i] || state.meta.status !== 'playing') return undefined;
      if (room.now() < cooldownUntil) return toast(t('wait'));
      const answer = device.read();
      if (puzzle.check ? puzzle.check(answer) : answer === puzzle.answer) {
        close();
        const map = { [`solved/${i}`]: { by: uid, at: room.now() } };
        if (i === puzzles.length - 1) Object.assign(map, { 'meta/status': 'won', 'meta/endedAt': room.now() });
        room.update(map);
      } else {
        cooldownUntil = room.now() + (tutorial ? 1000 : 4000);
        const box = panel.el;
        box.classList.remove('shake');
        requestAnimationFrame(() => box.classList.add('shake'));
        room.push('wrong', { by: uid, puzzle: i, at: room.now() });
      }
      return undefined;
    }
    const notes = h('ul', { class: 'list' });
    const aside = values(state.notes).length ? h('aside', { class: 'locknotes' }, h('h3', null, t('notebook')), notes) : null;
    const unread = puzzle.fragments.filter((_, j) => !state.read?.[i]?.[j]).length;
    open(T(puzzle.title), h('div', { class: 'lock' },
      h('div', null, h('p', null, T(puzzle.lock)), h('p', { class: 'small' }, t(`how_${puzzle.input.kind}`)),
        tutorial ? h('p', { class: 'hint' }, T(puzzle.hints[0])) : unread ? h('p', { class: 'small warn' }, t('unread', { n: unread })) : null),
      device.el, go), {
      wide: true,
      aside,
      refresh: () => aside && notes.replaceChildren(...noteList(false)),
      key: (e) => {
        if (e.key === 'Enter') { if (document.activeElement?.tagName !== 'BUTTON') { submit(); return true; } return false; }
        return device.key?.(e) || false;
      },
    });
    panel.lock = i;
    return undefined;
  }

  function openNotebook() {
    audio.play('paper');
    const list = h('ul', { class: 'list' });
    const input = h('input', { maxlength: 200, placeholder: practice ? '' : t('notePh'), 'aria-label': t('notebook') });
    const add = (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      input.value = '';
      room.push('notes', { by: uid, text: filterText(text), at: room.now() });
    };
    open(t('notebook'), h('div', null, list, h('form', { class: 'row', onsubmit: add }, input, h('button', { class: 'primary' }, t('add')))), { refresh: () => list.replaceChildren(...noteList(true)) });
    if (!touch) input.focus();
  }

  const chatText = (m) => (m.quick && QUICK[m.quick] ? t(m.quick) : platform.settings.disableChat ? '…' : filterText(m.text || ''));

  function openChat() {
    const list = h('ul', { class: 'list chatlog' });
    const input = h('input', { maxlength: 200, placeholder: t('typeMsg'), 'aria-label': t('chat') });
    const sendText = (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      input.value = '';
      room.push('chat', { by: uid, text: filterText(text), at: room.now() });
    };
    const quick = h('div', { class: 'row wrap' }, Object.keys(QUICK).map((key) => h('button', {
      class: 'chip', onclick: () => room.push('chat', { by: uid, quick: key, at: room.now() }),
    }, t(key))));
    const typed = platform.settings.disableChat ? h('p', { class: 'small' }, t('chatOff')) : h('form', { class: 'row', onsubmit: sendText }, input, h('button', { class: 'primary' }, t('send')));
    open(t('chat'), h('div', null, list, quick, typed), {
      refresh: () => {
        list.replaceChildren(...values(state.chat).slice(-50).map((m) => h('li', null, h('b', { style: `color:${colorOf(m.by)}` }, nameOf(m.by)), h('span', null, chatText(m)))));
        list.scrollTop = list.scrollHeight;
      },
    });
    if (!touch) input.focus();
  }

  /** Help in four steps: how to start, the first step worked out, all but the last step, the answer. */
  function openHints() {
    const i = Math.min(solvedCount(), puzzles.length - 1);
    const puzzle = puzzles[i];
    const box = h('div', { class: 'hintbox' });
    let drawn = '';
    open(t('hints'), box, {
      refresh: () => {
        const shown = state.hints?.[i] || {};
        const wrongs = values(state.wrong).filter((w) => w.puzzle === i).length;
        let k = 0;
        while (k < 4 && shown[k]) k++;
        const wait = !k || tutorial || wrongs >= k ? 0 : Math.max(0, Math.ceil(HINT_DELAY_SECONDS - (room.now() - shown[k - 1]) / 1000));
        const clues = puzzle.fragments.map((_, j) => ({ owner: ownerSlot(i, j), read: Boolean(state.read?.[i]?.[j]) }));
        const key = JSON.stringify([k, wait, clues]);
        if (key === drawn) return;
        drawn = key;
        const left = clues.filter((c) => !c.read).length;
        put(box, h('h3', null, T(puzzle.title)), h('p', null, T(puzzle.lock)),
          h('ul', { class: 'clues' }, clues.map((c, j) => h('li', { class: c.read ? 'read' : '' },
            h('span', { class: 'lensdot', style: `background:${colorOfSlot(c.owner)}` }), h('b', null, t('clueN', { n: j + 1 })),
            h('span', null, practice ? t('lens', { n: c.owner + 1 }) : nameOf(roster[c.owner])), h('em', null, t(c.read ? 'clueRead' : 'clueUnread'))))),
          left ? h('p', { class: 'small' }, t(practice ? 'cluesLeftSolo' : 'cluesLeft', { n: left })) : null,
          k ? h('ol', { class: 'steps' }, STEPS.slice(0, k).map((name, n) => h('li', { class: n === 3 ? 'hint final' : 'hint' }, h('b', null, t(name)), h('p', null, T(n === 3 ? puzzle.solution : puzzle.hints[n]))))) : null,
          k === 4 ? null : h('button', { class: 'primary', disabled: wait > 0, onclick: () => { audio.play('hint'); room.update({ [`hints/${i}/${k}`]: room.now() }); } },
            wait ? t('hintWait', { s: wait, step: t(STEPS[k]) }) : t('askHint', { step: t(STEPS[k]) })),
          tutorial || k === 4 ? null : h('p', { class: 'small' }, t(k === 3 ? 'answerCost' : 'hintCost')));
      },
    });
  }

  function askLeave() {
    open(t('leave'), h('div', { class: 'stack' }, h('p', null, t('leaveSure')), h('div', { class: 'row' }, h('button', { class: 'primary', onclick: close }, t('stay')), h('button', { onclick: ctx.onLeave }, t('leave')))));
  }

  function ping() {
    const { x, z, yaw } = world.pose;
    room.push('pings', { by: uid, x: x - Math.sin(yaw) * 1.5, z: z - Math.cos(yaw) * 1.5, at: room.now() });
  }

  function switchView() {
    mode = mode === 'first' ? 'third' : 'first';
    platform.storage.set('echo-view', mode);
    world.setMode(mode);
    drawHud();
  }

  function setLens(next) {
    if (!practice || next === slot || next >= slots) return;
    slot = next;
    step.lens = true;
    audio.play('lens');
    gameEl.style.setProperty('--lens', colorOfSlot(slot));
    tint.classList.remove('swap');
    requestAnimationFrame(() => tint.classList.add('swap'));
    world.setSelf(colorOfSlot(slot));
    drawHud();
    markers();
  }

  // ---- HUD ----
  function drawHud() {
    const n = Math.min(solvedCount() + 1, puzzles.length);
    const team = practice ? null : h('ul', { class: 'team' }, roster.map((id, i) => h('li', { class: player(id)?.online ? '' : 'off' },
      h('span', { class: 'lensdot', style: `background:${colorOfSlot(i)}` }),
      nameOf(id), id === uid ? ` (${t('you')})` : '',
      player(id)?.voice && player(id)?.online ? (player(id).muted ? ' 🔇' : ' 🎤') : '',
      player(id)?.online ? '' : `, ${t('offline')}`)));
    const lenses = practice ? h('div', { class: 'lenses', role: 'group' }, Array.from({ length: slots }, (_, i) => h('button', {
      class: 'lensbtn', style: `--c:${colorOfSlot(i)}`, 'aria-pressed': String(i === slot), 'aria-label': t('lens', { n: i + 1 }), onclick: () => setLens(i),
    }, h('span', null, String(i + 1))))) : null;
    const tool = (label, key, action) => h('button', { class: 'tool', onclick: () => { audio.play('click'); action(); } }, label, touch ? null : h('kbd', null, key));
    const voiceLabel = !voice.on ? t('voiceOn') : voice.muted ? t('unmute') : t('mute');
    put(hud,
      h('div', { class: 'top' },
        h('div', { class: 'casecard' }, h('strong', null, T(level.name)), h('span', null, t('lockOf', { n, total: puzzles.length })),
          h('div', { class: 'pips' }, puzzles.map((_, i) => h('i', { class: state.solved?.[i] ? 'done' : '' })))),
        h('div', { class: 'right' }, team, h('button', { class: 'x', 'aria-label': t('settings'), onclick: ctx.onSettings }, '⚙'), h('button', { class: 'x', 'aria-label': t('leave'), onclick: askLeave }, '✕'))),
      touch || tutorial ? null : h('p', { class: 'help' }, t(practice ? 'helpSolo' : 'helpKeys').split('|').map((x) => h('span', null, x))),
      h('div', { class: 'bottom' }, lenses, h('nav', { class: 'bar' },
        tutorial ? null : tool(t(mode === 'first' ? 'viewThird' : 'viewFirst'), 'V', switchView),
        tool(t('notebook'), 'N', openNotebook),
        practice ? null : tool(t('chat'), 'T', openChat),
        tool(t('hints'), 'H', openHints),
        practice ? null : tool(t('ping'), 'Q', ping),
        practice || !platform.voice ? null : h('button', { class: 'tool', onclick: onVoice }, voiceLabel, touch ? null : h('kbd', null, 'M')))),
    );
  }

  function markers() {
    for (const o of objects) {
      if (o.kind === 'doc') world.setMarker(o.id, colorOfSlot(ownerSlot(o.puzzle, o.frag)));
      else if (o.kind === 'echo') {
        world.setMarker(o.id, colorOfSlot(o.slot));
        world.setShown(o.id, !echoHeard && (o.slot === slot || (!practice && !player(roster[o.slot])?.online)));
      } else world.setMarker(o.id, state.solved?.[o.puzzle] ? '#38e08a' : '#ff5a4a');
    }
  }

  // ---- training ----
  const step = { n: tutorial ? 1 : 0, read: new Set(), lens: false, blocked: false };
  function coachStep() {
    if (!step.n) return;
    const { travelled, turned } = world.activity;
    const total = puzzles[0].fragments.length;
    if (step.n === 1 && travelled > 1.2 && (turned > 0.25 || travelled > 4)) step.n = 2;
    if (step.n === 2 && (step.read.size || step.blocked)) step.n = 3;
    if (step.n === 3 && step.read.size >= total) step.n = 4;
    const key = `${step.n}:${step.read.size}`;
    if (step.shown === key) return;
    const moved = !step.shown?.startsWith(`${step.n}:`);
    step.shown = key;
    coach.hidden = false;
    put(coach, h('span', { class: 'small' }, t('trainStep', { n: step.n })),
      h('p', null, t(step.n === 2 && !touch ? 'tut2keys' : `tut${step.n}`)),
      step.n === 1 ? h('p', { class: 'small' }, t(touch ? 'tut1touch' : 'tut1keys')) : null,
      step.n === 3 ? h('p', { class: 'small' }, t('tut3team', { n: step.read.size, total })) : null,
      step.n === 4 ? h('p', { class: 'small' }, t(touch ? 'tut4touch' : 'tut4keys')) : null,
      h('button', { class: 'link', onclick: ctx.onSkip }, t('skip'), touch ? null : h('kbd', null, 'K')));
    if (!moved) return;
    coach.classList.remove('pop');
    requestAnimationFrame(() => coach.classList.add('pop'));
  }

  // ---- touch joystick ----
  let stickId = null;
  const moveStick = (e) => {
    const r = stickBase.getBoundingClientRect();
    let x = (e.clientX - r.left - r.width / 2) / (r.width / 2);
    let y = (e.clientY - r.top - r.height / 2) / (r.height / 2);
    const len = Math.hypot(x, y);
    if (len > 1) { x /= len; y /= len; }
    world.stick.x = x;
    world.stick.y = y;
    stickKnob.style.transform = `translate(${x * 36}px, ${y * 36}px)`;
  };
  const endStick = () => {
    stickId = null;
    world.stick.x = world.stick.y = 0;
    stickKnob.style.transform = '';
  };
  stickBase.addEventListener('pointerdown', (e) => { stickId = e.pointerId; stickBase.setPointerCapture(e.pointerId); moveStick(e); });
  stickBase.addEventListener('pointermove', (e) => e.pointerId === stickId && moveStick(e));
  stickBase.addEventListener('pointerup', endStick);
  stickBase.addEventListener('pointercancel', endStick);

  const onKey = (e) => {
    if (e.code === 'Escape') return close();
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return undefined;
    if (panel) {
      if (panel.key?.(e)) e.preventDefault();
      else if (e.code === 'KeyE' && panel.lock === undefined && !e.repeat) { e.preventDefault(); close(); }
      return undefined;
    }
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return undefined;
    const actions = { KeyE: () => inspect(world.nearest()), KeyV: tutorial ? null : switchView, KeyN: openNotebook, KeyT: practice ? null : openChat, KeyH: openHints, KeyK: tutorial ? ctx.onSkip : null, KeyQ: practice ? null : ping, KeyM: practice || !platform.voice ? null : onVoice, Digit1: () => setLens(0), Digit2: () => setLens(1), Digit3: () => setLens(2) };
    if (actions[e.code]) { e.preventDefault(); actions[e.code](); }
    return undefined;
  };
  window.addEventListener('keydown', onKey);

  // ---- loop ----
  let sent = '';
  let promptKey = '';
  let lastBeat = 0;
  const loop = setInterval(() => {
    const left = secondsLeft(state, room.now());
    timer.hidden = left === Infinity;
    if (left !== Infinity) {
      timer.textContent = clock(left);
      timer.classList.toggle('urgent', left < 120);
      if (left < 60 && left > 0 && Math.ceil(left) !== lastBeat) { lastBeat = Math.ceil(left); audio.play('heart'); }
      if (left <= 0 && state.meta.status === 'playing' && actingHost() === uid) room.update({ 'meta/status': 'lost', 'meta/endedAt': room.now() });
    }
    const { looking } = world;
    aim.hidden = looking !== 'on';
    lookHint.hidden = looking !== 'off';
    const id = panel ? null : world.nearest();
    const key = id || '';
    if (key !== promptKey) {
      promptKey = key;
      prompt.hidden = !id;
      if (id) {
        const { kind } = objects.find((o) => o.id === id);
        put(prompt, t(kind === 'lock' ? 'operate' : kind === 'echo' ? 'listen' : 'interact'), touch ? null : h('kbd', null, 'E'));
      }
    }
    coachStep();
    const { x, z } = world.pose;
    const pos = [Math.round(x * 20) / 20, Math.round(z * 20) / 20, Math.round(world.heading * 20) / 20];
    if (!practice && pos.join() !== sent) {
      sent = pos.join();
      room.update({ [`players/${uid}/pos`]: pos });
    }
  }, 120);
  const nudged = new Set();
  const slowLoop = setInterval(() => {
    panel?.refresh?.();
    const i = solvedCount();
    if (tutorial || panel || nudged.has(i) || state.hints?.[i] || i >= puzzles.length) return;
    if (room.now() - (state.solved?.[i - 1]?.at || state.meta.startedAt) < NUDGE_AFTER * 1000) return;
    nudged.add(i);
    toast(t(touch ? 'nudgeTouch' : 'nudge'));
  }, 1000);

  let hudKey = '';
  let doorsOpen = -1;
  function update(next) {
    state = next;
    const solved = solvedCount();
    if (solved !== doorsOpen) {
      world.setDoors(solved, doorsOpen === -1);
      if (doorsOpen >= 0 && solved > doorsOpen) {
        audio.play('unlock');
        if (solved < puzzles.length) audio.play('door', theme.kit);
        world.shake(0.8);
        toast(t('opened'), 'good');
      }
      doorsOpen = solved;
    }
    const wrongs = values(state.wrong).length;
    if (wrongs > wrongSeen) {
      audio.play('wrong');
      world.shake(1);
      toast(t(tutorial ? 'wrongFree' : 'wrong'), 'bad');
    }
    wrongSeen = wrongs;
    if (echo && state.echo && !echoHeard) {
      echoHeard = true;
      audio.play('echo');
      toast(`${t('echoFound')}. ${t('echoSaved')}`);
      ctx.onAwards(recordMemo(levelId));
    }
    markers();
    world.setOthers(practice ? [] : roster.filter((id) => id !== uid && player(id)?.online).map((id) => ({ id, name: nameOf(id), color: colorOf(id), pos: player(id).pos })));
    for (const [key, p] of Object.entries(state.pings || {})) {
      if (seenPings.has(key)) continue;
      seenPings.add(key);
      world.ping(Number(p.x), Number(p.z), colorOf(p.by));
      audio.play('ping');
      if (p.by !== uid) toast(t('pinged', { name: nameOf(p.by) }));
    }
    for (const [key, m] of Object.entries(state.chat || {})) {
      if (seenChat.has(key)) continue;
      seenChat.add(key);
      if (m.by !== uid && m.at >= startedSeen - 5000) {
        audio.play('message');
        toast(`${nameOf(m.by)}: ${chatText(m)}`);
      }
    }
    if (panel?.lock !== undefined && state.solved?.[panel.lock]) close();
    panel?.refresh?.();
    // positions change constantly; only rebuild the HUD when something it shows changed
    const key = JSON.stringify([solved, roster.map((id) => [player(id)?.online, player(id)?.voice, player(id)?.muted, player(id)?.name]), voice?.on, voice?.muted]);
    if (key !== hudKey) { hudKey = key; drawHud(); }
  }
  update(state);

  return {
    world,
    puzzles,
    update,
    tune: () => world.tune(getSettings()),
    setPaused: (on) => { if (!panel) world.setEnabled(!on); },
    redraw: () => { hudKey = ''; update(state); },
    dispose() {
      clearInterval(loop);
      clearInterval(slowLoop);
      window.removeEventListener('keydown', onKey);
      world.dispose();
      platform.pause();
    },
  };
}
