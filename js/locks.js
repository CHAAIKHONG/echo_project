// The devices you operate. Each returns { el, read(), full(), key(event) }.
import { h, s } from './dom.js';
import { T, t } from './i18n.js';
import { dial, scope } from './docs.js';
import { audio } from './audio.js';
import { planet, skyMap, cityMap, port, rock, gem, layer, track as rails } from './pictures.js';

const tick = () => audio.play('dial');

function keypad({ kind, length }) {
  const cells = Array(length).fill('');
  let at = 0;
  const row = h('div', { class: 'cells' });
  const draw = () => row.replaceChildren(...cells.map((c, i) => h('button', { class: 'cell', type: 'button', 'aria-current': i === at ? 'true' : null, onclick: () => { at = i; draw(); } }, c || ' ')));
  const put = (c) => { tick(); cells[at] = c; at = Math.min(length - 1, at + 1); draw(); };
  const back = () => { tick(); if (cells[at]) cells[at] = ''; else { at = Math.max(0, at - 1); cells[at] = ''; } draw(); };
  const keys = kind === 'digits' ? [...'1234567890'] : [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
  draw();
  const test = kind === 'digits' ? /^[0-9]$/ : /^[a-z]$/i;
  return {
    el: h('div', null, row, h('div', { class: `keys ${kind}` }, keys.map((k) => h('button', { type: 'button', onclick: () => put(k) }, k)), h('button', { type: 'button', class: 'del', 'aria-label': t('erase'), onclick: back }, '⌫'))),
    read: () => cells.join(''),
    full: () => cells.every(Boolean),
    key(e) {
      if (test.test(e.key) && !e.ctrlKey && !e.metaKey) put(e.key.toUpperCase());
      else if (e.key === 'Backspace') back();
      else if (e.key === 'ArrowLeft') { at = Math.max(0, at - 1); draw(); } else if (e.key === 'ArrowRight') { at = Math.min(length - 1, at + 1); draw(); } else return false;
      return true;
    },
  };
}

function switches() {
  const on = [0, 0, 0, 0, 0];
  return {
    el: h('div', { class: 'switches' }, on.map((_, k) => h('button', {
      type: 'button', class: 'switch', 'aria-pressed': 'false',
      onclick: (e) => { tick(); on[k] ^= 1; e.currentTarget.setAttribute('aria-pressed', String(Boolean(on[k]))); },
    }, h('i'), h('b', null, 'ABCDE'[k])))),
    read: () => on.join(''),
    full: () => on.some(Boolean),
  };
}

function order({ items, look }) {
  const face = (x) => (look === 'planets' ? [planet(x.id), h('span', null, T(x))] : T(x));
  const picked = [];
  const slots = h('ol', { class: 'slots' });
  const pool = h('div', { class: 'row wrap' });
  const draw = () => {
    slots.replaceChildren(...items.map((_, i) => h('li', null, picked[i]
      ? h('button', { type: 'button', onclick: () => { tick(); picked.splice(i, 1); draw(); } }, face(picked[i])) : h('span', null, ' '))));
    pool.replaceChildren(...items.filter((x) => !picked.includes(x)).map((x) => h('button', { type: 'button', onclick: () => { tick(); picked.push(x); draw(); } }, face(x))));
  };
  draw();
  return { el: h('div', { class: look || null }, slots, pool), read: () => picked.map((x) => x.id).join(','), full: () => picked.length === items.length };
}

function choice({ options, look }) {
  let chosen = '';
  const row = h('div', { class: `choices ${look || ''}` }, options.map((o, i) => h('button', {
    type: 'button', 'aria-pressed': 'false',
    onclick: (e) => {
      tick();
      chosen = o.id;
      [...row.children].forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
    },
  }, look === 'wires' ? [h('span', { class: 'wire', style: `--bend:${i % 2 ? 1 : -1}` }), h('b', null, T(o))] : look === 'numbers' ? h('b', null, o.id) : T(o))));
  return { el: row, read: () => chosen, full: () => Boolean(chosen) };
}

function stepper(label, get, change) {
  return h('div', { class: 'stepper' }, h('span', null, label),
    h('button', { type: 'button', 'aria-label': `${label} −`, onclick: () => { tick(); change(-1); } }, '−'),
    h('button', { type: 'button', 'aria-label': `${label} +`, onclick: () => { tick(); change(1); } }, '+'));
}

function wave({ channels = 2 }) {
  const state = Array.from({ length: channels }, () => ({ h: 1, p: 1 }));
  const clamp = (v, max) => Math.max(1, Math.min(max, v));
  const el = h('div', { class: 'tuner' }, state.map((w, i) => {
    const screen = h('div');
    const draw = () => screen.replaceChildren(scope(w.h, w.p));
    draw();
    return h('div', null, h('h3', null, t('channel', { n: 'ABC'[i] })), screen,
      stepper(t('peakHeight'), () => w.h, (d) => { w.h = clamp(w.h + d, 4); draw(); }),
      stepper(t('peakCount'), () => w.p, (d) => { w.p = clamp(w.p + d, 6); draw(); }));
  }));
  return { el, read: () => state.map((w) => `${w.h}${w.p}`).join(''), full: () => true };
}

function clock() {
  let m = 0;
  const face = h('div', { class: 'clockset' });
  const draw = () => face.replaceChildren(dial(m), h('output', null, `${Math.floor(m / 60) || 12}:${String(m % 60).padStart(2, '0')}`));
  const turn = (d) => { m = (m + d + 720) % 720; draw(); };
  draw();
  return { el: h('div', null, face, stepper(t('hourHand'), null, (d) => turn(d * 60)), stepper(t('minuteHand'), null, (d) => turn(d * 5))), read: () => String(m), full: () => true };
}

function punch() {
  const on = Array(16).fill(0);
  const cell = (i) => h('td', null, h('button', {
    type: 'button', 'aria-pressed': 'false', 'aria-label': 'ABCD'[Math.floor(i / 4)] + ((i % 4) + 1),
    onclick: (e) => { tick(); on[i] ^= 1; e.currentTarget.setAttribute('aria-pressed', String(Boolean(on[i]))); },
  }));
  return {
    el: h('table', { class: 'board punch input' }, h('tr', null, h('th'), [1, 2, 3, 4].map((n) => h('th', null, String(n)))), [0, 1, 2, 3].map((r) => h('tr', null, h('th', null, 'ABCD'[r]), [0, 1, 2, 3].map((c) => cell(r * 4 + c))))),
    read: () => on.join(''),
    full: () => on.some(Boolean),
  };
}

function maze({ size, start, exit }) {
  let path = '';
  const c = 50;
  const step = { U: [-1, 0], D: [1, 0], L: [0, -1], R: [0, 1] };
  const trail = () => {
    const out = [start];
    for (const m of path) out.push([out.at(-1)[0] + step[m][0], out.at(-1)[1] + step[m][1]]);
    return out;
  };
  const centre = ([r, k]) => `${26 + k * c + 25} ${26 + r * c + 25}`;
  const view = h('div');
  function draw() {
    const cells = [];
    for (let r = 0; r < size; r++) {
      for (let k = 0; k < size; k++) cells.push(s('rect', { x: 26 + k * c, y: 26 + r * c, width: c, height: c, class: 'cell' }));
      cells.push(s('text', { x: 13, y: 26 + r * c + 31, 'text-anchor': 'middle', class: 'hour' }, 'ABCDE'[r]), s('text', { x: 26 + r * c + 25, y: 19, 'text-anchor': 'middle', class: 'hour' }, String(r + 1)));
    }
    const at = trail();
    const [er, ek] = exit;
    view.replaceChildren(s('svg', { viewBox: `0 0 ${size * c + 36} ${size * c + 36}`, class: 'maze input' }, cells,
      s('rect', { x: 26 + ek * c + 7, y: 26 + er * c + 7, width: c - 14, height: c - 14, class: 'exit' }),
      s('text', { x: 26 + ek * c + 25, y: 26 + er * c + 31, 'text-anchor': 'middle', class: 'exitlabel' }, 'EXIT'),
      s('path', { d: `M${at.map(centre).join('L')}`, class: 'trail' }),
      s('circle', { cx: centre(start).split(' ')[0], cy: centre(start).split(' ')[1], r: 6, class: 'pin' }),
      s('circle', { cx: centre(at.at(-1)).split(' ')[0], cy: centre(at.at(-1)).split(' ')[1], r: 12, class: 'token' })));
  }
  const move = (m) => {
    const [r, k] = trail().at(-1);
    const to = [r + step[m][0], k + step[m][1]];
    if (to[0] < 0 || to[1] < 0 || to[0] >= size || to[1] >= size || path.length >= 40) return;
    tick();
    // stepping straight back undoes the last move
    path = { U: 'D', D: 'U', L: 'R', R: 'L' }[path.at(-1)] === m ? path.slice(0, -1) : path + m;
    draw();
  };
  draw();
  const pad = (m, sign, label) => h('button', { type: 'button', class: `go-${m}`, 'aria-label': label, onclick: () => move(m) }, sign);
  return {
    el: h('div', null, view, h('div', { class: 'pad' }, pad('U', '▲', 'up'), pad('L', '◀', 'left'), pad('R', '▶', 'right'), pad('D', '▼', 'down'))),
    read: () => path,
    full: () => trail().at(-1).join() === exit.join(),
    key(e) {
      const m = { ArrowUp: 'U', ArrowDown: 'D', ArrowLeft: 'L', ArrowRight: 'R', w: 'U', s: 'D', a: 'L', d: 'R' }[e.key];
      if (!m) return false;
      move(m);
      return true;
    },
  };
}

// ---- space ----
function stars({ cols, rows, sky, length }) {
  let route = [];
  const view = h('div');
  const note = h('p', { class: 'small' });
  function draw() {
    view.replaceChildren(skyMap({ cols, rows, sky, route, onpick: pick }));
    note.textContent = t('picked', { n: route.length, total: length });
  }
  function pick(x) {
    const k = route.indexOf(x);
    if (k < 0 && route.length === length) return;
    tick();
    route = k < 0 ? [...route, x] : route.slice(0, k); // tapping a chosen star goes back to just before it
    draw();
  }
  draw();
  return { el: h('div', null, view, note), read: () => route.map((x) => x.id).join(','), full: () => route.length === length };
}

function valves({ items, max }) {
  const v = items.map(() => 0);
  const el = h('div', { class: 'valves' }, items.map((g, i) => {
    const level = h('i');
    const out = h('output', null, '0');
    const turn = (d) => { v[i] = Math.max(0, Math.min(max, v[i] + d)); level.style.height = `${(v[i] / max) * 100}%`; out.textContent = String(v[i]); };
    return h('div', null, h('b', null, g.id), h('small', null, T(g)), h('div', { class: 'tank' }, level, out), stepper(T(g), null, turn));
  }));
  return { el, read: () => v.join(''), full: () => true };
}

function dock({ max }) {
  let x = 0;
  let y = 0;
  let hour = 12;
  const view = h('div', { class: 'dockview' });
  const out = h('output');
  const clamp = (v) => Math.max(-max, Math.min(max, v));
  function draw() {
    const c = 24;
    const mid = 143;
    const grid = [];
    for (let k = -max; k <= max; k++) grid.push(s('path', { d: `M${mid + k * c} 18V268M18 ${mid + k * c}H268`, class: k ? 'thin' : 'axis' }));
    view.replaceChildren(s('svg', { viewBox: '0 0 286 286', class: 'cam' }, s('rect', { x: 1, y: 1, width: 284, height: 284, rx: 10, class: 'camback' }), grid, port(mid + x * c, mid - y * c, 24, hour)));
    const side = x ? t(x > 0 ? 'toRight' : 'toLeft', { n: Math.abs(x) }) : t('centred');
    const height = y ? t(y > 0 ? 'toTop' : 'toBottom', { n: Math.abs(y) }) : t('level');
    out.textContent = `${side} · ${height} · ${t('oclock', { n: hour })}`;
  }
  draw();
  const move = (dx, dy, dh = 0) => { tick(); x = clamp(x + dx); y = clamp(y + dy); hour = ((hour + dh + 11) % 12) + 1; draw(); };
  const pad = (cls, sign, label, go) => h('button', { type: 'button', class: cls, 'aria-label': label, onclick: go }, sign);
  return {
    el: h('div', { class: 'docker' }, view, out, h('div', { class: 'row' },
      h('div', { class: 'pad' }, pad('go-U', '▲', 'up', () => move(0, 1)), pad('go-L', '◀', 'left', () => move(-1, 0)), pad('go-R', '▶', 'right', () => move(1, 0)), pad('go-D', '▼', 'down', () => move(0, -1))),
      h('div', { class: 'spin' }, pad('spin-l', '⟲', t('turnLeft'), () => move(0, 0, -1)), pad('spin-r', '⟳', t('turnRight'), () => move(0, 0, 1))))),
    read: () => `${x},${y},${hour}`,
    full: () => true,
    key(e) {
      const m = { ArrowUp: [0, 1], ArrowDown: [0, -1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], q: [0, 0, -1], e: [0, 0, 1] }[e.key];
      if (!m) return false;
      move(...m);
      return true;
    },
  };
}

// ---- detective ----
function map({ size }) {
  let picked = null;
  const view = h('div');
  const draw = () => view.replaceChildren(cityMap({ size, picked, onpick: (p) => { tick(); picked = p; draw(); } }));
  draw();
  return { el: view, read: () => (picked ? `${picked.r},${picked.c}` : ''), full: () => Boolean(picked) };
}

// ---- mine ----
function pick({ rows, options }) {
  const v = rows.map(() => -1);
  const el = h('div', { class: 'trays' }, rows.map((row, i) => {
    const view = h('div', { class: 'specimen' });
    const draw = () => {
      const o = options[v[i]];
      view.replaceChildren(o ? rock(o.color) : h('i', null, '?'), h('b', null, o ? T(o) : t('chooseOre')));
    };
    const turn = (d) => { tick(); v[i] = v[i] < 0 ? (d > 0 ? 0 : options.length - 1) : (v[i] + d + options.length) % options.length; draw(); };
    draw();
    return h('div', null, h('h3', null, T(row)), h('div', { class: 'row' }, h('button', { type: 'button', 'aria-label': t('previous'), onclick: () => turn(-1) }, '◀'), view, h('button', { type: 'button', 'aria-label': t('following'), onclick: () => turn(1) }, '▶')));
  }));
  return { el, read: () => v.map((k) => options[k]?.id).join(','), full: () => v.every((k) => k >= 0) };
}

function drill({ max }) {
  let depth = 0;
  const view = h('div', { class: 'shaft' });
  const draw = () => {
    const y = 24 + (depth / max) * 214;
    const marks = [];
    for (let m = 0; m <= max; m += 10) marks.push(s('path', { d: `M112 ${24 + (m / max) * 214}h10`, class: 'axis' }), s('text', { x: 128, y: 28 + (m / max) * 214, class: 'tick' }, `${m} m`));
    view.replaceChildren(s('svg', { viewBox: '0 0 240 262', class: 'drill' }, s('rect', { x: 8, y: 24, width: 104, height: 230, class: 'earth' }), layer('soil', 8, 24, 104, 18), s('rect', { x: 48, y: 24, width: 24, height: y - 24, class: 'hole' }), s('path', { d: `M60 2V${y - 4}`, class: 'rod' }), s('path', { d: `M50 ${y - 8}H70L60 ${y + 12}Z`, class: 'bit' }), marks),
      h('output', null, t('metres', { n: depth })));
  };
  const turn = (d) => { tick(); depth = Math.max(0, Math.min(max, depth + d)); draw(); };
  draw();
  const by = (d) => h('button', { type: 'button', onclick: () => turn(d) }, d > 0 ? `+${d}` : `−${-d}`);
  return {
    el: h('div', null, view, h('div', { class: 'row centre' }, by(-10), by(-1), by(1), by(10))),
    read: () => String(depth),
    full: () => depth > 0,
    key(e) {
      const d = { ArrowDown: 1, ArrowUp: -1, PageDown: 10, PageUp: -10 }[e.key];
      if (!d) return false;
      turn(d);
      return true;
    },
  };
}

function track({ length }) {
  const v = Array(length).fill('');
  const view = h('div');
  const draw = () => view.replaceChildren(rails(v));
  draw();
  return {
    el: h('div', null, view, h('div', { class: 'levers' }, v.map((_, i) => {
      const set = (side) => (e) => { tick(); v[i] = side; [...e.currentTarget.parentNode.querySelectorAll('button')].forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget))); draw(); };
      return h('div', null, h('b', null, String(i + 1)), h('button', { type: 'button', 'aria-pressed': 'false', onclick: set('L') }, t('left')), h('button', { type: 'button', 'aria-pressed': 'false', onclick: set('R') }, t('right')));
    }))),
    read: () => v.join(''),
    full: () => v.every(Boolean),
  };
}

function lift({ levels, length }) {
  let stops = [];
  const row = h('div', { class: 'cells' });
  const shaft = h('div', { class: 'levels' });
  const draw = () => {
    row.replaceChildren(...Array.from({ length }, (_, i) => h('span', { class: 'cell' }, stops[i] ? String(stops[i]) : ' ')));
    shaft.replaceChildren(...Array.from({ length: levels }, (_, i) => h('button', { type: 'button', class: stops.at(-1) === i + 1 ? 'here' : '', onclick: () => add(i + 1) }, t('floor', { n: i + 1 }))));
  };
  const add = (n) => { if (stops.length < length) { audio.play('bells', [1]); stops = [...stops, n]; draw(); } };
  const back = () => { tick(); stops = stops.slice(0, -1); draw(); };
  draw();
  return {
    el: h('div', null, row, h('div', { class: 'liftbox' }, shaft, h('button', { type: 'button', class: 'del', onclick: back }, t('undo')))),
    read: () => stops.join(''),
    full: () => stops.length === length,
    key(e) {
      if (/^[1-9]$/.test(e.key) && Number(e.key) <= levels) add(Number(e.key)); else if (e.key === 'Backspace') back(); else return false;
      return true;
    },
  };
}

function tray({ gems }) {
  const cells = Array(6).fill(null);
  let at = 0;
  const board = h('div', { class: 'tray' });
  const stock = h('div', { class: 'stock' });
  const draw = () => {
    board.replaceChildren(...cells.map((g, i) => h('button', { type: 'button', 'aria-current': i === at ? 'true' : null, 'aria-label': g ? T(g) : t('emptyCell'), onclick: () => { tick(); if (i === at) cells[i] = null; at = i; draw(); } }, g ? [gem(g.id), h('small', null, T(g))] : null)));
    stock.replaceChildren(...gems.map((g) => h('button', { type: 'button', class: cells.includes(g) ? 'used' : '', onclick: () => place(g) }, gem(g.id), h('small', null, T(g)))));
  };
  function place(g) {
    tick();
    const from = cells.indexOf(g);
    if (from >= 0) cells[from] = null;
    cells[at] = g;
    const next = [1, 2, 3, 4, 5].map((k) => (at + k) % 6).find((k) => !cells[k]);
    if (next !== undefined) at = next;
    draw();
  }
  draw();
  return { el: h('div', null, board, stock), read: () => cells.map((g) => g?.id).join(','), full: () => cells.every(Boolean) };
}

const KINDS = { digits: keypad, letters: keypad, switches, order, choice, wave, clock, punch, maze, stars, valves, dock, map, pick, drill, track, lift, tray };
export const lockView = (input) => KINDS[input.kind](input);
