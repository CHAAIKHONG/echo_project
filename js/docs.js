// Draws documents: every fragment's `art` becomes something you would actually describe out loud.
import { h, s } from './dom.js';
import { T, t } from './i18n.js';
import { COLORS, FACE } from './puzzles.js';
import { audio } from './audio.js';
import { INK, planet, skyMap, camera, portDial, cityMap, rock, balance, wagon, layer, swatch, bells } from './pictures.js';

const colorName = (id) => T(COLORS.find((c) => c.id === id));
const bulb = (id) => h('span', { class: 'bulb' }, h('i', { style: `background:${INK[id]}` }), h('b', null, colorName(id)));

export function tracePath(height, peaks, w = 300, unit = 26, mid = 130) {
  let d = `M0 ${mid}`;
  const steps = 160;
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * w;
    const y = mid - Math.sin((i / steps) * Math.PI * 2 * peaks) * height * unit;
    d += `L${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

export function scope(height, peaks, label) {
  const lines = [];
  for (let k = -4; k <= 4; k++) lines.push(s('path', { d: `M0 ${130 + k * 26}H300`, class: k ? 'thin' : 'axis' }), k ? s('text', { x: 4, y: 130 - k * 26 - 3, class: 'tick' }, String(Math.abs(k))) : null);
  for (let x = 0; x <= 300; x += 30) lines.push(s('path', { d: `M${x} 14V246`, class: 'thin' }));
  return s('svg', { viewBox: '0 0 300 260', class: 'scope', role: 'img', 'aria-label': label || '' }, lines, s('path', { d: tracePath(height, peaks), class: 'trace' }));
}

export function dial(minutes) {
  const marks = [];
  for (let i = 0; i < 60; i++) {
    const a = (i * Math.PI) / 30;
    const r = i % 5 ? 86 : 78;
    marks.push(s('path', { d: `M${100 + Math.sin(a) * r} ${100 - Math.cos(a) * r}L${100 + Math.sin(a) * 90} ${100 - Math.cos(a) * 90}`, class: i % 5 ? 'thin' : 'axis' }));
  }
  for (let i = 1; i <= 12; i++) {
    const a = (i * Math.PI) / 6;
    marks.push(s('text', { x: 100 + Math.sin(a) * 65, y: 106 - Math.cos(a) * 65, 'text-anchor': 'middle', class: 'hour' }, String(i)));
  }
  const hand = (deg, len, cls) => s('path', { d: `M100 ${100 + len * 0.18}V${100 - len}`, class: cls, transform: `rotate(${deg} 100 100)` });
  return s('svg', { viewBox: '0 0 200 200', class: 'clock' }, s('circle', { cx: 100, cy: 100, r: 95, class: 'face' }), marks,
    hand(minutes / 2, 44, 'hand short'), hand((minutes % 60) * 6, 70, 'hand long'), s('circle', { cx: 100, cy: 100, r: 5, class: 'pin' }));
}

function face({ id, v }) {
  const [hat, eyes, beard, neck] = v;
  const n = Number(id);
  const skin = ['#e8b894', '#c98d64', '#f0c9a8', '#a56a45', '#dba57e', '#8c5a3c'][n % 6];
  const hair = ['#3b2a22', '#6b4a2c', '#23232b', '#8d8a86', '#523026', '#2b2b2b'][(n * 5) % 6];
  const coat = ['#394073', '#5b6b52', '#70405a', '#49606e', '#7a5a3a', '#4a4a55'][(n * 7) % 6];
  const parts = [
    s('rect', { width: 120, height: 140, fill: '#bccbb9' }),
    [30, 55, 80, 105].map((y) => s('path', { d: `M0 ${y}H120`, stroke: '#a3b5a0' })),
    s('path', { d: 'M12 140C14 108 38 102 60 102S106 108 108 140Z', fill: coat }),
    s('rect', { x: 50, y: 86, width: 20, height: 22, fill: skin }),
    s('ellipse', { cx: 60, cy: 66, rx: 25, ry: 31, fill: skin }),
    s('path', { d: 'M35 62C32 34 46 28 60 28S88 34 85 62C82 46 74 42 60 42S38 46 35 62Z', fill: hair }),
    beard === 2 && s('path', { d: 'M35 68C36 104 50 108 60 108S84 104 85 68C80 80 74 80 60 80S40 80 35 68Z', fill: hair }),
    s('path', { d: beard === 2 ? 'M52 88H68' : 'M51 85Q60 90 69 85', stroke: '#7d3b34', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }),
    beard === 1 && s('path', { d: 'M60 77C54 73 46 76 42 82C50 84 56 83 60 80C64 83 70 84 78 82C74 76 66 73 60 77Z', fill: hair }),
    s('path', { d: 'M60 62V74', stroke: 'rgba(0,0,0,.25)', 'stroke-width': 3, 'stroke-linecap': 'round' }),
    s('circle', { cx: 50, cy: 62, r: 2.6, fill: '#1f2247' }),
    s('circle', { cx: 70, cy: 62, r: 2.6, fill: '#1f2247' }),
    eyes === 1 && [50, 70].map((x) => s('circle', { cx: x, cy: 62, r: 8.5, fill: 'rgba(255,255,255,.35)', stroke: '#1f2247', 'stroke-width': 2.6 })),
    eyes === 2 && [41, 62].map((x) => s('rect', { x, y: 55, width: 17, height: 13, fill: 'rgba(255,255,255,.35)', stroke: '#1f2247', 'stroke-width': 2.8 })),
    eyes > 0 && s('path', { d: 'M58 61H62', stroke: '#1f2247', 'stroke-width': 2.6 }),
    hat === 1 && [s('path', { d: 'M24 42Q60 32 96 42Q60 50 24 42Z', fill: '#2a2438' }), s('path', { d: 'M38 40C38 14 46 12 60 14S82 14 82 40Q60 34 38 40Z', fill: '#2a2438' }), s('path', { d: 'M38 38Q60 32 82 38V32Q60 26 38 32Z', fill: '#b98a45' })],
    hat === 2 && [s('path', { d: 'M33 46C32 18 46 12 60 12S88 18 87 46Z', fill: '#b8433c' }), s('rect', { x: 31, y: 40, width: 58, height: 10, rx: 4, fill: '#e2e6d4' }), s('circle', { cx: 60, cy: 11, r: 6, fill: '#e2e6d4' })],
    neck === 0 && s('path', { d: 'M54 106H66L63 114L68 136L60 140L52 136L57 114Z', fill: '#a8322c' }),
    neck === 1 && s('path', { d: 'M60 113L44 105V121ZM60 113L76 105V121Z', fill: '#1f2247', stroke: '#e2e6d4', 'stroke-width': 1.5 }),
    neck === 2 && [s('path', { d: 'M34 100Q60 116 86 100V113Q60 128 34 113Z', fill: '#d99a2b' }), s('path', { d: 'M70 114L82 111L86 140H72Z', fill: '#c48720' })],
  ];
  const label = FACE.map((f, k) => T({ zh: f.values[v[k]][0], en: f.values[v[k]][1] })).join(', ');
  return h('figure', { class: 'mug' }, s('svg', { viewBox: '0 0 120 140', role: 'img', 'aria-label': label }, parts), h('figcaption', null, id));
}

function mazeSheet({ size, kind, walls, rows }) {
  const c = 50;
  const cells = [];
  for (let r = 0; r < size; r++) {
    for (let k = 0; k < size; k++) {
      const covered = r >= rows[0] && r <= rows[1];
      cells.push(s('rect', { x: 26 + k * c, y: 26 + r * c, width: c, height: c, class: covered ? 'cell' : 'cell torn' }));
    }
    cells.push(s('text', { x: 13, y: 26 + r * c + 31, 'text-anchor': 'middle', class: 'hour' }, 'ABCDE'[r]), s('text', { x: 26 + r * c + 25, y: 19, 'text-anchor': 'middle', class: 'hour' }, String(r + 1)));
  }
  const bars = walls.map(([r, k]) => s('path', { d: kind === 'v' ? `M${26 + (k + 1) * c} ${26 + r * c}v${c}` : `M${26 + k * c} ${26 + (r + 1) * c}h${c}`, class: 'wall' }));
  return s('svg', { viewBox: `0 0 ${size * c + 36} ${size * c + 36}`, class: 'maze' }, cells, bars);
}

const dots = (code) => h('span', { class: 'morse' }, [...code].map((c) => h('i', { class: c === '·' ? 'dot-s' : 'dash' })));
const lines = (list) => h('ul', { class: 'notes' }, list.map((l) => h('li', null, T(l))));

function shelfRow({ r, books }) {
  const w = 52;
  return s('svg', { viewBox: `0 0 ${books.length * w + 26} 150`, class: 'books' },
    s('rect', { x: 0, y: 0, width: books.length * w + 26, height: 150, class: 'case' }),
    books.map((b, i) => {
      const top = 14 + b.tall * 5;
      const x = 13 + i * w;
      const pale = b.color === 'white' || b.color === 'yellow';
      return s('g', null, s('rect', { x: x + 2, y: top, width: w - 5, height: 132 - top, rx: 3, fill: INK[b.color] }),
        s('path', { d: `M${x + 2} ${top + 13}h${w - 5}M${x + 2} ${top + 19}h${w - 5}`, class: pale ? 'band ink' : 'band' }),
        s('rect', { x: x + 6, y: 84, width: w - 13, height: 24, class: 'label' }), s('text', { x: x + w / 2 - 0.5, y: 102, 'text-anchor': 'middle', class: 'spine' }, b.code));
    }),
    s('rect', { x: 0, y: 132, width: books.length * w + 26, height: 18, class: 'plank' }), s('text', { x: 13, y: 146, class: 'plankname' }, t(['shelfTop', 'shelfMid', 'shelfLow'][r])));
}

const CHALK = { white: '#f7f7f2', black: '#222228', rust: '#a2482f', gold: '#e2b21f', lead: '#7f8894', green: '#8fd0a4', dark: '#39483a', blue: '#7db4ea' };
const streak = (id) => s('svg', { viewBox: '0 0 90 34', class: 'streak', 'aria-hidden': 'true' }, s('rect', { x: 1, y: 1, width: 88, height: 32, rx: 4, fill: '#e9ebf2', stroke: '#1b1e3c', 'stroke-width': 1.5 }), s('path', { d: 'M12 22C28 10 52 26 78 12', stroke: CHALK[id], 'stroke-width': 8, 'stroke-linecap': 'round', fill: 'none' }));
const magnet = (on) => s('svg', { viewBox: '0 0 40 36', class: 'magnet', 'aria-hidden': 'true' }, s('path', { d: 'M8 5V18A12 12 0 0 0 32 18V5', stroke: '#d5402f', 'stroke-width': 8, fill: 'none' }), s('path', { d: 'M8 3v6M32 3v6', stroke: '#e9ebf2', 'stroke-width': 8 }), on ? null : s('path', { d: 'M4 34L36 2', stroke: '#1b1e3c', 'stroke-width': 4 }));

const TEST = {
  streak: ({ v, l }) => [streak(v), h('span', null, T(l))],
  hard: ({ l }) => [h('span', null, T(l))],
  shine: ({ l }) => [h('span', null, T(l))],
  magnet: ({ v, l }) => [magnet(v), h('span', null, T(l))],
};
const token = (x) => (typeof x === 'string' ? h('em', null, x) : h('b', { class: 'gas' }, x.gas));
const part = ({ title, head, lines: text, art }) => h('section', null, h('h3', null, T(title)), head && art?.k !== 'board' ? h('p', { class: 'small' }, T(head)) : null, art ? ART[art.k](art) : lines(text));

const ART = {
  plate: ({ items }) => h('div', { class: 'plate' }, items.map((g) => h('span', null, g))),
  table: ({ rows }) => h('div', { class: 'pairs' }, rows.map(([a, b]) => h('div', null, h('span', { class: 'sym' }, a), h('b', null, b)))),
  lamps: ({ items }) => h('div', { class: 'lamps' }, items.map(bulb)),
  colorfacts: ({ rows }) => h('div', { class: 'facts' }, rows.map((r) => h('div', null, bulb(r.c), h('em', null, '='), r.ref ? [bulb(r.ref), h('em', null, `${r.d < 0 ? '−' : '+'} ${Math.abs(r.d)}`)] : h('em', null, String(r.v))))),
  tiles: ({ text, list, note }) => h('div', null, h('div', { class: 'tiles' }, (list || [...text]).map((c) => h('span', null, c))), note ? h('p', { class: 'small' }, T(note)) : null),
  big: ({ rows }) => h('div', { class: 'bigtext' }, rows.map((r) => h('p', null, T(r)))),
  alphabet: ({ note }) => h('div', null, h('div', { class: 'tiles tight' }, [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((c) => h('span', null, c))), h('p', { class: 'small' }, T(note))),
  switchmap: ({ target, rows }) => h('div', null,
    target && h('div', { class: 'goal' }, h('p', null, t('lampGoal')), h('div', { class: 'lampline' }, [1, 2, 3, 4, 5].map((n) => h('i', { class: target.includes(n) ? 'on' : '' }, String(n)))), h('p', { class: 'small' }, t('lampStart'))),
    rows.map((r) => h('div', { class: 'swrow' }, h('b', null, r.sw), h('span', null, t('flips')), h('div', { class: 'lampline' }, [1, 2, 3, 4, 5].map((n) => h('i', { class: r.lamps.includes(n) ? 'hit' : '' }, r.lamps.includes(n) ? String(n) : '')))))),
  morse: ({ code }) => h('div', null, h('div', { class: 'tape' }, code.map(dots)), h('button', { onclick: () => audio.play('morse', code) }, t('playSignal'))),
  codes: ({ rows }) => h('div', { class: 'pairs codes' }, rows.map(([a, b]) => h('div', null, h('b', null, a), dots(b)))),
  board: ({ rows }) => h('table', { class: 'board' }, h('tr', null, h('th'), [1, 2, 3, 4, 5].map((n) => h('th', null, String(n)))), rows.map((r) => h('tr', null, h('th', null, r.r), r.cells.map((c) => h('td', null, c))))),
  formula: ({ rows }) => h('ol', { class: 'formula' }, rows.map((r) => h('li', { value: r.n, 'data-n': r.n }, r.s))),
  wires: ({ items }) => s('svg', { viewBox: '0 0 320 210', class: 'wiring' }, s('rect', { x: 2, y: 2, width: 316, height: 206, rx: 6, class: 'boxback' }), items.map((id, i) => {
    if (!id) return null; // this wire is on somebody else's sheet
    const y = 28 + i * 38;
    const d = `M44 ${y}C110 ${y + (i % 2 ? 22 : -18)} 190 ${y + (i % 2 ? -20 : 20)} 224 ${y}`;
    return [s('path', { d, stroke: '#0d0f22', 'stroke-width': 13, fill: 'none' }), s('path', { d, stroke: INK[id], 'stroke-width': 8, fill: 'none' }), s('text', { x: 24, y: y + 7, 'text-anchor': 'middle', class: 'wnum' }, String(i + 1)), s('text', { x: 238, y: y + 7, class: 'wname' }, colorName(id))];
  })),
  files: ({ people }) => h('div', { class: 'files' }, people.map((p) => h('div', null, h('b', null, T(p.name)), h('dl', null, p.facts.map(([k, v]) => [h('dt', null, T(k)), h('dd', null, T(v))]))))),
  faces: ({ faces }) => h('div', { class: 'mugs' }, faces.map(face)),
  maze: mazeSheet,
  wave: ({ h: height, p }) => scope(height, p),
  clock: ({ m }) => h('div', { class: 'photo' }, dial(m)),
  punch: ({ holes, rows }) => h('table', { class: 'board punch' }, h('tr', null, h('th'), [1, 2, 3, 4].map((n) => h('th', null, String(n)))), rows.map((r) => h('tr', null, h('th', null, 'ABCD'[r]), [0, 1, 2, 3].map((c) => h('td', { class: holes.includes(r * 4 + c) ? 'hole' : '' }))))),
  stack: ({ parts }) => h('div', { class: 'parts' }, parts.map(part)),
  // archive
  shelf: ({ shelves }) => h('div', { class: 'shelves' }, shelves.map(shelfRow)),
  cards: ({ rows, look }) => h('div', { class: `cards ${look}` }, rows.map((r) => h('div', null, h('b', null, T(r.top)), r.items.length ? h('ul', null, r.items.map((x) => h('li', null, T(x)))) : h('p', null, t('nobody'))))),
  // station
  planets: ({ rows }) => h('div', { class: 'planets' }, rows.map((r) => h('figure', null, planet(r.id), h('figcaption', null, T(r.name))))),
  stars: ({ cols, rows, sky }) => skyMap({ cols, rows, sky: sky.map((x) => ({ ...x, name: x.name && T(x.name) })) }),
  gas: ({ rows }) => h('div', { class: 'facts' }, rows.map((r) => h('div', null, r.map(token)))),
  camera,
  port: ({ hour }) => portDial(hour),
  // detective
  streets: (a) => cityMap({ ...a, marks: a.marks.map((m) => ({ ...m, label: T(m.name).replace(/^the /, '') })) }),
  // mine
  samples: ({ rows }) => h('div', { class: 'samples' }, rows.map((r) => h('div', null, h('b', null, t('sample', { n: r.id })), h('ul', null, r.tests.map((x) => h('li', null, TEST[x.k](x))))))),
  minerals: ({ rows }) => h('div', { class: 'minerals' }, rows.map((m) => h('div', null, rock(m.color), h('div', null, h('b', null, T(m)), h('p', null, t('hardness', { n: m.hard }), ' · ', T(m.shine)), h('p', { class: 'line' }, streak(m.streak.id), h('span', null, T(m.streak))), h('p', { class: 'line' }, magnet(m.magnet), h('span', null, T(m.pull))))))),
  scales: ({ rows }) => h('div', { class: 'scales' }, rows.map((r) => (r.wagon ? h('figure', null, h('figcaption', null, t('wagon', { n: r.wagon })), wagon(r.load)) : h('figure', null, balance(r), h('figcaption', { class: 'keys-ore' }, [r.left, ...r.right.map((x) => x.ore)].map((id) => h('span', { class: `ore-${id}` }, t(`ore_${id}`)))))))),
  strata: ({ layers }) => s('svg', { viewBox: `0 0 300 ${layers.length * 46 + 8}`, class: 'column' }, layers.map((l, i) => [layer(l.id, 10, 4 + i * 46, 130, 46), s('text', { x: 156, y: 33 + i * 46, class: 'wname' }, T(l))])),
  layers: ({ rows }) => h('div', { class: 'pairs layers' }, rows.map((r) => h('div', null, swatch(r.id), h('span', null, T(r)), h('b', null, t('metres', { n: r.m }))))),
  ticket: ({ rows }) => h('dl', { class: 'ticket' }, rows.map((r) => [h('dt', null, T(r.tag)), h('dd', null, T(r.v))])),
  bells: ({ rings }) => h('div', null, h('ol', { class: 'rings' }, rings.map((n) => h('li', null, bells(n)))), h('button', { onclick: () => audio.play('bells', rings) }, t('playSignal'))),
  bellcode: ({ rows }) => h('div', { class: 'facts' }, rows.map((r) => h('div', null, bells(r.r), h('em', null, '='), h('span', null, `${r.m > 0 ? '↓' : '↑'} ${T(r.say)}`)))),
};

export function documentView(fragment) {
  const art = fragment.art ? ART[fragment.art.k](fragment.art) : lines(fragment.lines);
  return h('div', { class: 'sheet', 'data-art': fragment.art?.k || 'lines' }, fragment.head && fragment.art?.k !== 'board' ? h('p', { class: 'sheethead' }, T(fragment.head)) : null, art, fragment.art ? h('p', { class: 'sr' }, T(fragment.body)) : null);
}

/** What a document looks like through the wrong lens: overprinted colours, like an old decoder card. */
export function scrambled(color) {
  const canvas = h('canvas', { width: 960, height: 420, class: 'scramble', 'aria-hidden': 'true' });
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#dbe5d5';
  ctx.fillRect(0, 0, 960, 420);
  ctx.globalCompositeOperation = 'multiply';
  const marks = '△□○◇☆✚☾ABCDEFGHKMNRSTXZ0123456789口日目田中回井五王';
  const layers = [['#ff8d80', 210], ['#7fdcea', 210], ['#ffd97a', 140], [color, 150]];
  for (const [ink, count] of layers) {
    ctx.fillStyle = ink;
    for (let i = 0; i < count; i++) {
      ctx.save();
      ctx.translate(Math.random() * 960, 30 + Math.floor(Math.random() * 7) * 60 + Math.random() * 12);
      ctx.rotate((Math.random() - 0.5) * 0.5);
      ctx.font = `700 ${34 + Math.random() * 26}px system-ui, sans-serif`;
      ctx.fillText(marks[Math.floor(Math.random() * marks.length)], -20, 14);
      ctx.restore();
    }
  }
  return canvas;
}
