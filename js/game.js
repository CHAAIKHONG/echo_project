// In-match screen: HUD, documents, locks, notebook, chat, hints and world wiring.
import { createWorld } from './world.js';
import { buildPuzzles, getLevel, MATCH_SECONDS, WRONG_PENALTY_SECONDS, HINT_DELAY_SECONDS } from './levels.js';
import { T, t, toggleLang, QUICK } from './i18n.js';
import { h, toast, PLAYER_COLORS } from './dom.js';

const PRACTICE_SLOTS = 3;
const values = (o) => Object.values(o || {});

export function secondsLeft(state, now) {
  const end = state.meta.endedAt || now;
  return MATCH_SECONDS - (end - state.meta.startedAt) / 1000 - values(state.wrong).length * WRONG_PENALTY_SECONDS;
}
export const clock = (s) => {
  const v = Math.max(0, Math.ceil(s));
  return `${Math.floor(v / 60)}:${String(v % 60).padStart(2, '0')}`;
};

export function createGame(root, ctx) {
  const { room, uid, practice, voice, actingHost, onVoice } = ctx;
  let state = ctx.state;
  const { levelId, seed } = state.meta;
  const level = getLevel(levelId);
  const roster = Array.from(state.meta.roster);
  const slots = practice ? PRACTICE_SLOTS : Math.max(2, roster.length);
  const puzzles = buildPuzzles(levelId, seed, slots);
  let slot = Math.max(0, roster.indexOf(uid));
  let mode = localStorage.getItem('echo-view') || '3d';
  let panel = null; // { el, refresh }
  let cooldownUntil = 0;
  const startedSeen = room.now();
  const seenChat = new Set(Object.keys(state.chat || {}));
  const seenPings = new Set(Object.keys(state.pings || {}));

  const solvedCount = () => {
    let n = 0;
    while (state.solved?.[n]) n++;
    return n;
  };
  const player = (id) => state.players?.[id];
  const nameOf = (id) => player(id)?.name || '?';
  const colorOfSlot = (i) => PLAYER_COLORS[i % PLAYER_COLORS.length];
  const colorOf = (id) => colorOfSlot(Math.max(0, roster.indexOf(id)));

  /** Which slot can read document j of puzzle i. Falls to a teammate if the owner is offline. */
  function ownerSlot(i, j) {
    const base = (i + j) % slots;
    if (practice) return base;
    for (let k = 0; k < slots; k++) {
      const s = (base + k) % slots;
      if (player(roster[s])?.online) return s;
    }
    return base;
  }

  const objects = puzzles.flatMap((p, i) => [
    { id: `lock-${i}`, kind: 'lock', room: i, puzzle: i, label: '🔒' },
    ...p.fragments.map((_, j) => ({ id: `doc-${i}-${j}`, kind: 'doc', room: i, puzzle: i, frag: j, spot: j, label: String(j + 1) })),
  ]);

  const stage = h('div', { class: 'stage' });
  const hud = h('div', { class: 'hud' });
  const timer = h('div', { class: 'timer' });
  const prompt = h('button', { class: 'prompt', onclick: () => inspect(world.nearest()) });
  const stickKnob = h('i');
  const stickBase = h('div', { class: 'stick' }, stickKnob);
  const overlay = h('div', { class: 'overlay hidden' });
  root.replaceChildren(h('div', { class: 'game' }, stage, hud, timer, prompt, stickBase, overlay));

  let world;
  try {
    world = createWorld(stage, { theme: level.line.theme, rooms: puzzles.length, objects, onTap: (id) => inspect(id) });
  } catch (error) {
    console.error(error);
    root.replaceChildren(h('p', { class: 'notice' }, t('noWebgl')));
    return { update() {}, dispose() {} };
  }
  world.pose.x = (slot % 3 - 1) * 1.2;
  world.pose.z = 3 - Math.floor(slot / 3);
  world.setMode(mode);
  world.setSelf(nameOf(uid), colorOfSlot(slot));

  // ---- panels ----
  function close() {
    panel?.el.remove();
    panel = null;
    overlay.classList.add('hidden');
    world.setEnabled(true);
  }
  function open(title, body, refresh) {
    panel?.el.remove();
    const el = h('div', { class: 'panel' },
      h('header', null, h('h2', null, title), h('button', { class: 'ghost', onclick: close }, t('close'))),
      body);
    overlay.append(el);
    overlay.classList.remove('hidden');
    world.setEnabled(false);
    panel = { el, refresh };
    refresh?.();
  }

  function inspect(id) {
    const o = objects.find((x) => x.id === id);
    if (!o) return;
    if (o.kind === 'doc') return openDocument(o);
    openLock(o.puzzle);
  }

  function openDocument(o) {
    const fragment = puzzles[o.puzzle].fragments[o.frag];
    const owner = ownerSlot(o.puzzle, o.frag);
    if (owner === slot) return open(T(fragment.title), h('pre', { class: 'doc' }, T(fragment.body)));
    const name = practice ? t('perspective', { n: owner + 1 }) : nameOf(roster[owner]);
    open(t('clue'), h('div', null,
      h('div', { class: 'cipherblock', style: `color:${colorOfSlot(owner)}` }, '⟟⍜⌖ ⏃⌇⟒ ⋏⍜⏁\n⍙⊑⏃⏁ ⊬⍜⎍ ⌇⟒⟒'),
      h('p', null, t('lockedClue', { name }))));
  }

  function openLock(i) {
    const puzzle = puzzles[i];
    const body = h('div', { class: 'lock' }, h('p', null, T(puzzle.lock)));
    if (state.solved?.[i]) return open(T(puzzle.title), h('p', null, t('solvedAlready')));
    const { kind, length, items, options } = puzzle.input;
    let read;
    if (kind === 'digits' || kind === 'letters') {
      const input = h('input', {
        class: 'code', maxlength: length, autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false',
        inputmode: kind === 'digits' ? 'numeric' : 'text', placeholder: '•'.repeat(length),
        onkeydown: (e) => e.key === 'Enter' && submit(),
      });
      read = () => input.value.trim().toUpperCase();
      body.append(input);
      setTimeout(() => input.focus(), 30);
    } else if (kind === 'switches') {
      const on = [0, 0, 0, 0, 0];
      body.append(h('div', { class: 'row' }, on.map((_, k) => h('button', {
        class: 'switch', 'aria-pressed': 'false',
        onclick: (e) => {
          on[k] ^= 1;
          e.currentTarget.setAttribute('aria-pressed', String(Boolean(on[k])));
        },
      }, 'ABCDE'[k]))));
      read = () => on.join('');
    } else if (kind === 'order') {
      const picked = [];
      const list = h('ol', { class: 'picked' });
      const pool = h('div', { class: 'row wrap' });
      const draw = () => {
        list.replaceChildren(...picked.map((x) => h('li', null, T(x))));
        pool.replaceChildren(...items.filter((x) => !picked.includes(x)).map((x) => h('button', { onclick: () => { picked.push(x); draw(); } }, T(x))));
      };
      draw();
      body.append(h('p', { class: 'muted' }, t('tapOrder')), pool, list,
        h('button', { class: 'ghost', onclick: () => { picked.length = 0; draw(); } }, t('reset')));
      read = () => picked.map((x) => x.id).join(',');
    } else {
      let choice = '';
      const row = h('div', { class: 'row wrap' }, options.map((o) => h('button', {
        'aria-pressed': 'false',
        onclick: (e) => {
          choice = o.id;
          [...row.children].forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
        },
      }, T(o))));
      body.append(row);
      read = () => choice;
    }

    function submit() {
      const answer = read();
      const incomplete = !answer
        || ((kind === 'digits' || kind === 'letters') && answer.length !== length)
        || (kind === 'order' && answer.split(',').length !== items.length);
      if (incomplete || state.solved?.[i] || state.meta.status !== 'playing') return;
      if (room.now() < cooldownUntil) return toast(t('wait'));
      if (answer === puzzle.answer) {
        close();
        toast(t('opened'));
        const map = { [`solved/${i}`]: { by: uid, at: room.now() } };
        if (i === puzzles.length - 1) Object.assign(map, { 'meta/status': 'won', 'meta/endedAt': room.now() });
        room.update(map);
      } else {
        cooldownUntil = room.now() + 5000;
        toast(t('wrong'));
        room.push('wrong', { by: uid, puzzle: i, at: room.now() });
      }
    }
    body.append(h('button', { class: 'primary', onclick: submit }, t('submit')));
    open(T(puzzle.title), body);
    panel.lock = i;
  }

  function openNotebook() {
    const list = h('ul', { class: 'list' });
    const input = h('input', { maxlength: 200, placeholder: t('notePh') });
    const add = (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      input.value = '';
      room.push('notes', { by: uid, text, at: room.now() });
    };
    open(t('notebook'), h('div', null, list, h('form', { class: 'row', onsubmit: add }, input, h('button', { class: 'primary' }, t('add')))), () => {
      const notes = Object.entries(state.notes || {});
      list.replaceChildren(...(notes.length ? notes.map(([key, n]) => h('li', null,
        h('b', { style: `color:${colorOf(n.by)}` }, nameOf(n.by)), ' ', String(n.text),
        h('button', { class: 'ghost small', 'aria-label': 'delete', onclick: () => room.update({ [`notes/${key}`]: null }) }, '✕'),
      )) : [h('li', { class: 'muted' }, t('emptyNotes'))]));
    });
  }

  const chatText = (m) => (m.quick && QUICK[m.quick] ? t(m.quick) : String(m.text || ''));

  function openChat() {
    const list = h('ul', { class: 'list chatlog' });
    const input = h('input', { maxlength: 200, placeholder: t('typeMsg') });
    const sendText = (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      input.value = '';
      room.push('chat', { by: uid, text, at: room.now() });
    };
    const quick = h('div', { class: 'row wrap' }, Object.keys(QUICK).map((key) => h('button', {
      class: 'small', onclick: () => room.push('chat', { by: uid, quick: key, at: room.now() }),
    }, t(key))));
    open(t('chat'), h('div', null, list, quick, h('form', { class: 'row', onsubmit: sendText }, input, h('button', { class: 'primary' }, t('send')))), () => {
      list.replaceChildren(...values(state.chat).slice(-50).map((m) => h('li', null,
        h('b', { style: `color:${colorOf(m.by)}` }, nameOf(m.by)), ' ', chatText(m))));
      list.scrollTop = list.scrollHeight;
    });
  }

  function openHints() {
    const i = Math.min(solvedCount(), puzzles.length - 1);
    const box = h('div');
    let drawn = '';
    open(`${t('hints')} · ${T(puzzles[i].title)}`, box, () => {
      const since = state.solved?.[i - 1]?.at || state.meta.startedAt;
      const elapsed = (room.now() - since) / 1000;
      const wrongs = values(state.wrong).filter((w) => w.puzzle === i).length;
      const rows = [];
      for (let k = 0; k < 3; k++) {
        if (state.hints?.[i]?.[k]) { rows.push(['shown', k]); continue; }
        const delay = HINT_DELAY_SECONDS * (k + 1);
        rows.push(elapsed >= delay || wrongs > k ? ['ready', k] : ['wait', k, Math.ceil(delay - elapsed)]);
        break;
      }
      const key = JSON.stringify(rows);
      if (key === drawn) return;
      drawn = key;
      box.replaceChildren(...rows.map(([kind, k, s]) => {
        if (kind === 'shown') return h('p', { class: 'hint' }, T(puzzles[i].hints[k]));
        if (kind === 'wait') return h('p', { class: 'muted' }, t('hintWait', { s }));
        return h('button', { class: 'primary', onclick: () => room.update({ [`hints/${i}/${k}`]: true }) }, t('askHint', { n: k + 1 }));
      }));
    });
  }

  function ping() {
    const { x, z, yaw } = world.pose;
    const ahead = mode === '3d' ? 1.5 : 0;
    room.push('pings', { by: uid, x: x - Math.sin(yaw) * ahead, z: z - Math.cos(yaw) * ahead, at: room.now() });
  }

  function switchView() {
    mode = mode === '3d' ? '2d' : '3d';
    localStorage.setItem('echo-view', mode);
    world.setMode(mode);
    drawHud();
  }

  // ---- HUD ----
  function drawHud() {
    const n = Math.min(solvedCount() + 1, puzzles.length);
    const team = practice
      ? h('button', { class: 'small', onclick: () => { slot = (slot + 1) % slots; drawHud(); markers(); } },
        h('span', { class: 'dot', style: `background:${colorOfSlot(slot)}` }), t('perspective', { n: slot + 1 }))
      : h('ul', { class: 'team' }, roster.map((id, i) => h('li', { class: player(id)?.online ? '' : 'off' },
        h('span', { class: 'dot', style: `background:${colorOfSlot(i)}` }),
        nameOf(id), id === uid ? ` (${t('you')})` : '',
        player(id)?.voice && player(id)?.online ? (player(id).muted ? ' 🔇' : ' 🎤') : '',
        player(id)?.online ? '' : ` · ${t('offline')}`)));
    const voiceButton = practice ? null : h('button', { onclick: onVoice },
      !voice.on ? t('voiceOn') : voice.muted ? t('unmute') : t('mute'));
    hud.replaceChildren(
      h('div', { class: 'top' },
        h('div', { class: 'card' }, h('strong', null, T(level.name)), h('span', null, t('objective', { n, total: puzzles.length })), h('span', { class: 'muted help' }, t('help'))),
        h('div', { class: 'card' }, team)),
      h('nav', { class: 'bar' },
        h('button', { onclick: switchView }, mode === '3d' ? t('view2d') : t('view3d')),
        h('button', { onclick: openNotebook }, t('notebook')),
        h('button', { onclick: openChat }, t('chat')),
        h('button', { onclick: openHints }, t('hints')),
        h('button', { onclick: ping }, t('ping')),
        voiceButton,
        h('button', { onclick: () => { toggleLang(); close(); drawHud(); } }, '中/EN'),
        h('button', { class: 'ghost', onclick: ctx.onLeave }, t('leave'))),
    );
  }

  function markers() {
    for (const o of objects) {
      if (o.kind === 'doc') world.setMarker(o.id, colorOfSlot(ownerSlot(o.puzzle, o.frag)));
      else world.setMarker(o.id, state.solved?.[o.puzzle] ? '#69db7c' : '#ff4d4d');
    }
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
    stickKnob.style.transform = `translate(${x * 32}px, ${y * 32}px)`;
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
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName) || e.repeat || panel) return;
    const actions = { KeyE: () => inspect(world.nearest()), KeyV: switchView, KeyN: openNotebook, KeyT: openChat, KeyH: openHints, KeyQ: ping };
    if (actions[e.code]) { e.preventDefault(); actions[e.code](); }
  };
  window.addEventListener('keydown', onKey);

  // ---- loop ----
  let sent = '';
  const loop = setInterval(() => {
    const left = secondsLeft(state, room.now());
    timer.textContent = clock(left);
    timer.classList.toggle('urgent', left < 120);
    if (left <= 0 && state.meta.status === 'playing' && actingHost() === uid) {
      room.update({ 'meta/status': 'lost', 'meta/endedAt': room.now() });
    }
    const id = panel ? null : world.nearest();
    prompt.hidden = !id;
    if (id) prompt.textContent = `${t('interact')}  [E]`;
    const { x, z, yaw } = world.pose;
    const pos = [Math.round(x * 20) / 20, Math.round(z * 20) / 20, Math.round(yaw * 20) / 20];
    if (!practice && pos.join() !== sent) {
      sent = pos.join();
      room.update({ [`players/${uid}/pos`]: pos });
    }
  }, 120);
  const hintLoop = setInterval(() => panel?.refresh?.(), 1000);

  let hudKey = '';
  function update(next) {
    state = next;
    world.setDoors(solvedCount());
    markers();
    world.setOthers(practice ? [] : roster.filter((id) => id !== uid && player(id)?.online).map((id) => ({
      id, name: nameOf(id), color: colorOf(id), pos: player(id).pos,
    })));
    for (const [key, p] of Object.entries(state.pings || {})) {
      if (seenPings.has(key)) continue;
      seenPings.add(key);
      world.ping(Number(p.x), Number(p.z), colorOf(p.by));
      if (p.by !== uid) toast(t('pinged', { name: nameOf(p.by) }));
    }
    for (const [key, m] of Object.entries(state.chat || {})) {
      if (seenChat.has(key)) continue;
      seenChat.add(key);
      if (m.by !== uid && m.at >= startedSeen - 5000) toast(`${nameOf(m.by)}: ${chatText(m)}`);
    }
    if (panel?.lock !== undefined && state.solved?.[panel.lock]) close();
    panel?.refresh?.();
    // positions change constantly; only rebuild the HUD when something it shows changed
    const key = JSON.stringify([solvedCount(), roster.map((id) => [player(id)?.online, player(id)?.voice, player(id)?.muted, player(id)?.name]), voice?.on, voice?.muted]);
    if (key !== hudKey) { hudKey = key; drawHud(); }
  }
  update(state);

  return {
    update,
    redraw: () => { hudKey = ''; update(state); },
    dispose() {
      clearInterval(loop);
      clearInterval(hintLoop);
      window.removeEventListener('keydown', onKey);
      world.dispose();
    },
  };
}
