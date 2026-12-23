// Drawings used by both the documents and the locks, so that what you describe is what you operate.
import { s } from './dom.js';

export const INK = { red: '#e5483f', blue: '#3c7be0', yellow: '#e9b628', green: '#3fa563', white: '#fbfbf5', purple: '#9455c9' };
const LINE = '#1b1e3c';

// ---- space ----
const WORLDS = { red: ['#e2604a', '#a8322c'], blue: ['#4b9be8', '#2456a8'], yellow: ['#f1c84b', '#b8862a'] };

/** id is "colour-pattern", for example "red-ring". */
export function planet(id) {
  const [color, mark] = id.split('-');
  const [light, dark] = WORLDS[color];
  const ring = { fill: 'none', stroke: '#e6dcc0', 'stroke-width': 5 };
  return s('svg', { viewBox: '0 0 80 64', class: 'planet', 'aria-hidden': 'true' },
    mark === 'ring' && s('path', { d: 'M6 40A36 11 -14 0 1 74 24', ...ring }),
    s('circle', { cx: 40, cy: 32, r: 23, fill: light }),
    s('path', { d: 'M40 55A23 23 0 0 0 54 14A28 28 0 0 1 40 55Z', fill: dark, opacity: 0.55 }),
    mark === 'bands' && [['M20 22Q40 28 60 22', 5], ['M17 33Q40 39 63 33', 7], ['M21 45Q40 50 59 45', 4]].map(([d, w]) => s('path', { d, stroke: dark, 'stroke-width': w, fill: 'none' })),
    mark === 'spots' && [[31, 24, 5.5], [48, 30, 7], [35, 42, 6.5], [50, 45, 3.5], [40, 15, 3]].map(([cx, cy, r]) => s('circle', { cx, cy, r, fill: dark })),
    mark === 'ring' && s('path', { d: 'M6 40A36 11 -14 0 0 74 24', ...ring }));
}

/** The night sky as a grid of stars. `sky` has { c, r, bright, name }; `route` are the stars picked so far. */
export function skyMap({ cols, rows, sky, route = [], onpick }) {
  const cell = 56;
  const at = (x) => [30 + x.c * cell + 28, 24 + x.r * cell + 28];
  const grid = [];
  for (let c = 0; c < cols; c++) grid.push(s('text', { x: 30 + c * cell + 28, y: 16, class: 'skynum', 'text-anchor': 'middle' }, String(c + 1)));
  for (let r = 0; r < rows; r++) grid.push(s('text', { x: 14, y: 24 + r * cell + 33, class: 'skynum', 'text-anchor': 'middle' }, String(r + 1)));
  for (let c = 0; c <= cols; c++) grid.push(s('path', { d: `M${30 + c * cell} 24v${rows * cell}`, class: 'skygrid' }));
  for (let r = 0; r <= rows; r++) grid.push(s('path', { d: `M30 ${24 + r * cell}h${cols * cell}`, class: 'skygrid' }));
  return s('svg', { viewBox: `0 0 ${cols * cell + 38} ${rows * cell + 32}`, class: 'sky' },
    s('rect', { x: 30, y: 24, width: cols * cell, height: rows * cell, class: 'skyback' }), grid,
    route.length > 1 && s('path', { d: `M${route.map((x) => at(x).join(' ')).join('L')}`, class: 'skyroute' }),
    sky.map((x) => {
      const [cx, cy] = at(x);
      const k = route.indexOf(x);
      const size = 7 + x.bright * 2;
      return s('g', { class: `star ${k >= 0 ? 'on' : ''}`, 'data-star': x.id, onclick: onpick && (() => onpick(x)) },
        onpick && s('rect', { x: cx - 28, y: cy - 28, width: 56, height: 56, fill: 'transparent' }),
        s('path', { d: `M${cx} ${cy - size}L${cx + size * 0.28} ${cy - size * 0.28}L${cx + size} ${cy}L${cx + size * 0.28} ${cy + size * 0.28}L${cx} ${cy + size}L${cx - size * 0.28} ${cy + size * 0.28}L${cx - size} ${cy}L${cx - size * 0.28} ${cy - size * 0.28}Z` }),
        k >= 0 && [s('circle', { cx: cx + 15, cy: cy - 15, r: 10, class: 'skytag' }), s('text', { x: cx + 15, y: cy - 10, 'text-anchor': 'middle', class: 'skytagnum' }, String(k + 1))],
        x.name && s('text', { x: cx, y: cy + 25, 'text-anchor': 'middle', class: 'starname' }, x.name));
    }));
}

/** Docking camera: the port is `v` squares away from the centre line, sideways (x) or up and down (y). */
export function camera({ axis, v }) {
  const c = 26;
  const mid = 143;
  const lines = [];
  for (let k = -5; k <= 5; k++) lines.push(s('path', { d: axis === 'x' ? `M${mid + k * c} 14V272` : `M14 ${mid + k * c}H272`, class: k ? 'thin' : 'axis' }), k !== 0 && s('text', axis === 'x' ? { x: mid + k * c, y: 268, 'text-anchor': 'middle', class: 'tick' } : { x: 20, y: mid + k * c + 4, class: 'tick' }, String(Math.abs(k))));
  const [x, y] = axis === 'x' ? [mid + v * c, mid] : [mid, mid - v * c];
  return s('svg', { viewBox: '0 0 286 286', class: 'cam' }, s('rect', { x: 1, y: 1, width: 284, height: 284, rx: 10, class: 'camback' }), lines, port(x, y, 22, null));
}

/** The docking port, with its red mark at the given hour (the cameras are too far away to see the mark). */
export function port(cx, cy, r, hour) {
  const a = (hour * Math.PI) / 6;
  return s('g', null,
    s('circle', { cx, cy, r, fill: '#c9d3dc', stroke: LINE, 'stroke-width': r / 9 }),
    s('circle', { cx, cy, r: r * 0.62, fill: '#33415c', stroke: LINE, 'stroke-width': r / 14 }),
    [0, 1, 2, 3].map((k) => s('path', { d: `M${cx} ${cy - r * 0.62}V${cy - r * 0.86}`, stroke: '#6d7a90', 'stroke-width': r / 7, transform: `rotate(${k * 90 + 45} ${cx} ${cy})` })),
    hour !== null && s('path', { d: `M${cx + Math.sin(a) * r * 0.5} ${cy - Math.cos(a) * r * 0.5}L${cx + Math.sin(a) * r * 1.18} ${cy - Math.cos(a) * r * 1.18}`, stroke: '#ff3b2f', 'stroke-width': r / 4, 'stroke-linecap': 'round' }));
}

/** A round dial with the twelve hours around the port. */
export function portDial(hour) {
  const marks = [];
  for (let i = 1; i <= 12; i++) {
    const a = (i * Math.PI) / 6;
    marks.push(s('text', { x: 110 + Math.sin(a) * 94, y: 116 - Math.cos(a) * 94, 'text-anchor': 'middle', class: 'hour' }, String(i)));
  }
  return s('svg', { viewBox: '0 0 220 220', class: 'portdial' }, marks, port(110, 110, 62, hour));
}

// ---- detective ----
export const HEADINGS = [0, 90, 180, 270];

/** Street plan: crossings are A1–E5. `marks` are shops, `start` the arrow, `rows` the part that is on this sheet. */
export function cityMap({ size, marks = [], start, rows = [0, size - 1], picked, onpick }) {
  const c = 62;
  const at = (k) => 48 + k * c;
  const end = at(size - 1);
  const on = (r) => r >= rows[0] && r <= rows[1];
  const out = [];
  for (let r = 0; r < size - 1; r++) for (let k = 0; k < size - 1; k++) if (on(r) || on(r + 1)) out.push(s('rect', { x: at(k) + 11, y: at(r) + 11, width: c - 22, height: c - 22, rx: 3, class: `block b${(r * 3 + k * 5) % 4}` }));
  for (let k = 0; k < size; k++) out.push(s('text', { x: at(k), y: 20, 'text-anchor': 'middle', class: 'hour' }, String(k + 1)), s('text', { x: 14, y: at(k) + 6, 'text-anchor': 'middle', class: on(k) ? 'hour' : 'hour gone' }, 'ABCDE'[k]));
  const top = at(rows[0]);
  const bottom = at(rows[1]);
  return s('svg', { viewBox: `0 0 ${end + 48} ${end + 40}`, class: 'city' },
    s('rect', { x: 28, y: top - 20, width: end - 8, height: bottom - top + 40, rx: 4, class: 'ground' }), out,
    marks.map((m) => s('g', { class: 'shop' }, s('circle', { cx: at(m.c), cy: at(m.r), r: 6 }), s('text', { x: at(m.c), y: at(m.r) - 11, 'text-anchor': 'middle' }, m.label))),
    start && s('path', { d: 'M0 -17L12 12L0 5L-12 12Z', class: 'thief', transform: `translate(${at(start.c)} ${at(start.r)}) rotate(${HEADINGS[start.dir]})` }),
    onpick && Array.from({ length: size * size }, (_, i) => {
      const r = Math.floor(i / size);
      const k = i % size;
      const chosen = picked && picked.r === r && picked.c === k;
      return s('g', { class: `crossing ${chosen ? 'on' : ''}`, 'data-cell': `${r},${k}`, onclick: () => onpick({ r, c: k }) }, s('circle', { cx: at(k), cy: at(r), r: 28, fill: 'transparent' }), s('circle', { cx: at(k), cy: at(r), r: chosen ? 15 : 9, class: 'dot' }));
    }),
    onpick ? null : s('g', { class: 'compass', transform: `translate(${end + 34} ${top})` }, s('path', { d: 'M0 -14L6 4H-6Z' }), s('text', { y: 20, 'text-anchor': 'middle' }, 'N')));
}

// ---- mine ----
const shade = (hex, f) => `rgb(${[1, 3, 5].map((i) => Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * f)))).join(',')})`;

/** A lump of rock in any colour. */
export function rock(color, props = {}) {
  return s('svg', { viewBox: '0 0 60 50', class: 'rock', 'aria-hidden': 'true', ...props }, rockShape(color));
}
const rockShape = (color) => [
  s('path', { d: 'M6 34L14 12L32 4L50 14L56 34L42 47H16Z', fill: color }),
  s('path', { d: 'M14 12L32 4L30 20Z', fill: shade(color, 1.25) }),
  s('path', { d: 'M32 4L50 14L30 20Z', fill: shade(color, 1.1) }),
  s('path', { d: 'M50 14L56 34L38 32L30 20Z', fill: shade(color, 0.86) }),
  s('path', { d: 'M56 34L42 47L38 32Z', fill: shade(color, 0.68) }),
  s('path', { d: 'M38 32L42 47H16L20 33Z', fill: shade(color, 0.76) }),
  s('path', { d: 'M6 34L14 12L30 20L20 33Z', fill: shade(color, 0.98) }),
  s('path', { d: 'M6 34L14 12L32 4L50 14L56 34L42 47H16Z', fill: 'none', stroke: LINE, 'stroke-width': 1.6 }),
];

export const ORE = { coal: '#33343c', iron: '#8b8f99', copper: '#c9743e', silver: '#dfe4ea', gold: '#f0bd2e' };

const lump = (id, x, y, size) => s('g', { transform: `translate(${x} ${y}) scale(${size / 60})` }, rockShape(ORE[id]));

/** A balance in equilibrium: one lump on the left, lumps and a weight on the right. */
export function balance({ left, right, kg }) {
  const items = [...right.flatMap((r) => Array(r.count).fill(r.ore)), ...(kg ? ['kg'] : [])];
  const w = 34;
  const from = 236 - (items.length * w) / 2;
  return s('svg', { viewBox: '0 0 330 132', class: 'balance' },
    s('path', { d: 'M165 22V112M130 118H200', class: 'beam' }), s('path', { d: 'M86 34H244', class: 'beam' }), s('circle', { cx: 165, cy: 34, r: 7, class: 'pin' }),
    [86, 244].map((x) => [s('path', { d: `M${x} 34L${x - 40} 88M${x} 34L${x + 40} 88`, class: 'string' }), s('path', { d: `M${x - 62} 88H${x + 62}Q${x + 50} 104 ${x} 104T${x - 62} 88Z`, class: 'pan' })]),
    lump(left, 64, 50, 46),
    items.map((id, i) => (id === 'kg'
      ? s('g', null, s('path', { d: `M${from + i * w + 13} 58h12v7h7l4 23h-34l4 -23h7Z`, class: 'weight' }), s('text', { x: from + i * w + 19, y: 84, 'text-anchor': 'middle', class: 'kg' }, String(kg)))
      : lump(id, from + i * w, 58, 36))));
}

export function wagon(load) {
  const items = load.flatMap((x) => Array(x.count).fill(x.ore));
  return s('svg', { viewBox: '0 0 250 120', class: 'wagon' },
    items.map((id, i) => lump(id, 34 + (i % 3) * 58 + (i > 2 ? 24 : 0), i > 2 ? 4 : 28, 60)),
    s('path', { d: 'M18 58H232L214 100H36Z', class: 'tub' }), s('path', { d: 'M14 54H236V63H14Z', class: 'rim' }),
    [70, 180].map((x) => [s('circle', { cx: x, cy: 104, r: 13, class: 'wheel' }), s('circle', { cx: x, cy: 104, r: 4, class: 'hub' })]));
}

const EARTH = { soil: '#7a5a3a', sand: '#d9b878', shale: '#7c8a94', lime: '#d8d4c2', coal: '#2b2b30', basalt: '#4a4f5a', granite: '#b98d86' };
/** One rock layer with the marks geologists use for it. */
export function layer(id, x, y, w, h) {
  const marks = [];
  const add = (d, color, width = 1.6) => marks.push(s('path', { d, stroke: color, 'stroke-width': width, fill: 'none', 'stroke-linecap': 'round' }));
  for (let r = 0; r * 12 + 7 < h; r++) {
    const top = y + 7 + r * 12;
    for (let k = 0; k * 16 + 8 < w - 4; k++) {
      const left = x + 8 + k * 16 + (r % 2 ? 6 : 0);
      if (left > x + w - 7) continue;
      if (id === 'soil') add(`M${left} ${top}l3 -3`, '#4e3822', 2.4);
      if (id === 'sand') add(`M${left} ${top}h.1M${left + 7} ${top + 4}h.1`, '#8d6c34', 2.6);
      if (id === 'shale') add(`M${left - 3} ${top}h10`, '#48535c');
      if (id === 'lime') add(`M${left - 6} ${top + 5}h16v-11`, '#8f8a72', 1.3);
      if (id === 'coal') add(`M${left} ${top}l4 2`, '#6b6b78', 1.4);
      if (id === 'basalt') add(`M${left} ${top - 5}v11`, '#23262e', 2);
      if (id === 'granite') add(`M${left - 3} ${top}h6M${left} ${top - 3}v6`, '#6d4a45');
    }
  }
  return s('g', null, s('rect', { x, y, width: w, height: h, fill: EARTH[id] }), marks, s('rect', { x, y, width: w, height: h, fill: 'none', stroke: LINE, 'stroke-width': 2 }));
}
export const swatch = (id) => s('svg', { viewBox: '0 0 72 34', class: 'swatch', 'aria-hidden': 'true' }, layer(id, 1, 1, 70, 32));

const CUT = {
  ruby: ['#e2304a', 'M18 6H42L54 20V34L42 48H18L6 34V20Z', 'M20 16H40L46 24V31L40 39H20L14 31V24Z'],
  sapphire: ['#2f62d8', 'M30 4C48 4 55 15 55 27S48 50 30 50S5 39 5 27S12 4 30 4Z', 'M30 15C41 15 45 21 45 27S41 39 30 39S15 33 15 27S19 15 30 15Z'],
  emerald: ['#1fa567', 'M12 5H48L54 12V42L48 49H12L6 42V12Z', 'M19 14H41L45 18V36L41 40H19L15 36V18Z'],
  topaz: ['#f0b323', 'M30 3C38 14 52 24 52 35C52 45 42 51 30 51S8 45 8 35C8 24 22 14 30 3Z', 'M30 19C35 25 42 30 42 36C42 41 37 43 30 43S18 41 18 36C18 30 25 25 30 19Z'],
  amethyst: ['#8c4bd0', 'M30 3L54 16V38L30 51L6 38V16Z', 'M30 14L44 21.5V32.500L30 40L16 32.500V21.5Z'],
  diamond: ['#cfeaf5', 'M14 9H46L57 22L30 50L3 22Z', 'M20 9L16 22L30 50L44 22L40 9M3 22H57'],
};
export function gem(id) {
  const [color, outer, inner] = CUT[id];
  return s('svg', { viewBox: '0 0 60 54', class: 'gem', 'aria-hidden': 'true' },
    s('path', { d: outer, fill: color }), s('path', { d: inner, fill: id === 'diamond' ? 'none' : 'rgba(255,255,255,.28)', stroke: id === 'diamond' ? '#7fb3c8' : 'rgba(255,255,255,.5)', 'stroke-width': 1.6 }),
    s('path', { d: outer, fill: 'none', stroke: LINE, 'stroke-width': 2, 'stroke-linejoin': 'round' }));
}

/** The levers' track: the cart leaves on the left and takes a branch at each junction. */
export function track(state) {
  const x = (i) => 46 + i * 76;
  return s('svg', { viewBox: '0 0 370 130', class: 'track' },
    s('path', { d: 'M8 65H352', class: 'bed' }),
    state.map((v, i) => s('g', null,
      s('path', { d: `M${x(i)} 65C${x(i) + 22} 65 ${x(i) + 24} 22 ${x(i) + 50} 22`, class: v === 'L' ? 'rail on' : 'rail' }),
      s('path', { d: `M${x(i)} 65C${x(i) + 22} 65 ${x(i) + 24} 108 ${x(i) + 50} 108`, class: v === 'R' ? 'rail on' : 'rail' }),
      s('circle', { cx: x(i), cy: 65, r: 12, class: 'node' }), s('text', { x: x(i), y: 71, 'text-anchor': 'middle', class: 'nodenum' }, String(i + 1)))));
}

/** A row of bells, one per ring. */
export const bells = (count) => s('svg', { viewBox: `0 0 ${count * 26} 28`, class: 'bells', style: `width:${count * 26}px`, 'aria-hidden': 'true' },
  Array.from({ length: count }, (_, i) => s('path', { d: `M${i * 26 + 13} 3C${i * 26 + 21} 4 ${i * 26 + 20} 15 ${i * 26 + 24} 20H${i * 26 + 2}C${i * 26 + 6} 15 ${i * 26 + 5} 4 ${i * 26 + 13} 3ZM${i * 26 + 10} 22h6l-3 4Z`, class: 'bell' })));
