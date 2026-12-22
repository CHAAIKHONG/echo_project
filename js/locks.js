// The devices you operate. Each returns { el, read(), full(), key(event) }.
import { h, s } from './dom.js';
import { T, t } from './i18n.js';
import { dial, scope } from './docs.js';
import { audio } from './audio.js';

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

function order({ items }) {
  const picked = [];
  const slots = h('ol', { class: 'slots' });
  const pool = h('div', { class: 'row wrap' });
  const draw = () => {
    slots.replaceChildren(...items.map((_, i) => h('li', null, picked[i]
      ? h('button', { type: 'button', onclick: () => { tick(); picked.splice(i, 1); draw(); } }, T(picked[i])) : h('span', null, ' '))));
    pool.replaceChildren(...items.filter((x) => !picked.includes(x)).map((x) => h('button', { type: 'button', onclick: () => { tick(); picked.push(x); draw(); } }, T(x))));
  };
  draw();
  return { el: h('div', null, h('p', { class: 'small' }, t('tapOrder')), slots, pool), read: () => picked.map((x) => x.id).join(','), full: () => picked.length === items.length };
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

function wave() {
  const state = [{ h: 1, p: 1 }, { h: 1, p: 1 }];
  const clamp = (v, max) => Math.max(1, Math.min(max, v));
  const el = h('div', { class: 'tuner' }, state.map((w, i) => {
    const screen = h('div');
    const draw = () => screen.replaceChildren(scope(w.h, w.p));
    draw();
    return h('div', null, h('h3', null, t('channel', { n: 'AB'[i] })), screen,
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

const KINDS = { digits: keypad, letters: keypad, switches, order, choice, wave, clock, punch, maze };
export const lockView = (input) => KINDS[input.kind](input);
