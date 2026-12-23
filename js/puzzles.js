// Seeded puzzle generators. Same seed + player count gives the same puzzle on every client.
// Each generator returns { title, lock, input, answer, fragments[], hints[], solution } with bilingual text.
//   fragments  exactly one document per player, so everybody holds something the others need
//   hints      how to start, the first step worked out, everything but the last step
//   solution   the answer in words (left out when it is simply the code)
// A fragment has a plain-text body (used by tests and screen readers) and optional `art`, drawn by docs.js.
// If a lock accepts more than one answer it also has check(answer).
import { makeRng, same, L, deal, single, notes, COLORS, GLYPHS } from './puzzle-kit.js';
import { ARCHIVE } from './puzzles-archive.js';
import { STATION } from './puzzles-station.js';
import { DETECTIVE } from './puzzles-detective.js';
import { MINE } from './puzzles-mine.js';

export { makeRng, COLORS };
export { FACE } from './puzzles-detective.js';

// ---- puzzles without a home in the free stories; the Steam stories use them ----
function colors(rng, n, { length = 5 }) {
  const chosen = rng.sample(COLORS, Math.max(length, Math.min(6, n - 1)));
  const order = rng.shuffle(chosen).slice(0, length);
  const v = [rng.int(10)];
  for (let i = 1; i < chosen.length; i++) v.push(rng.int(10));
  const facts = chosen.map((c, i) => {
    if (!i) return { row: { c: c.id, v: v[0] }, l: L(`${c.e} ${c.zh} = ${v[0]}`, `${c.e} ${c.en} = ${v[0]}`) };
    const p = chosen[i - 1];
    const d = v[i] - v[i - 1];
    const by = `${d < 0 ? '−' : '+'} ${Math.abs(d)}`;
    return { row: { c: c.id, ref: p.id, d }, l: L(`${c.e} ${c.zh} = ${p.e} ${p.zh} ${by}`, `${c.e} ${c.en} = ${p.e} ${p.en} ${by}`) };
  });
  const value = (c) => v[chosen.indexOf(c)];
  const { fragments } = deal(rng, [
    single(L('指示灯记录', 'Lamp log'), L('转轮从左到右的颜色', 'Dial colours, left to right'), [L(order.map((c) => c.e + c.zh).join(' → '), order.map((c) => `${c.e} ${c.en}`).join(' → '))], { k: 'lamps', items: order.map((c) => c.id) }),
    { title: L('维修笔记', 'Repair note'), head: L('每个颜色的数值', 'The value of each colour'), rows: rng.shuffle(facts), make: (rows) => ({ lines: rows.map((f) => f.l), art: { k: 'colorfacts', rows: rows.map((f) => f.row) } }) },
  ], n);
  return {
    title: L('彩色指示锁', 'Colour Lock'),
    lock: L(`锁上有 ${length} 个转轮，每个 0–9。`, `${length} dials, each 0–9.`),
    input: { kind: 'digits', length },
    answer: order.map(value).join(''),
    fragments,
    hints: [
      L('先找直接写明数字的颜色，再一个接一个推出其他颜色，最后照「指示灯记录」的顺序输入。', 'Find the colour with a plain number, derive the others one by one, then enter them in the order of the "Lamp log".'),
      L(`${chosen[0].zh} = ${v[0]}，所以${chosen[1].zh} = ${v[1]}。`, `${chosen[0].en} = ${v[0]}, so ${chosen[1].en} = ${v[1]}.`),
      L(`前面的数字是 ${order.slice(0, -1).map(value).join(' ')}，最后一个是${order.at(-1).zh}。`, `The digits so far are ${order.slice(0, -1).map(value).join(' ')}; the last colour is ${order.at(-1).en}.`),
    ],
  };
}

function math(rng, n) {
  const [a, b, c, d] = rng.sample(GLYPHS, 4);
  const val = [a, b, c, d].map(() => 2 + rng.int(7));
  const [va, vb, vc, vd] = val;
  const forms = [{ s: `${a} + ${b}`, v: va + vb }, { s: `${c} × ${d}`, v: vc * vd }, { s: `${b} × ${c} − ${a}`, v: vb * vc - va }, { s: `${d} + ${d} + ${a}`, v: vd * 2 + va }];
  const digit = (x) => ((x % 10) + 10) % 10;
  const { fragments } = deal(rng, [
    {
      title: L('校准公式', 'Calibration formula'),
      head: L('结果超过一位数时，只取个位。', 'If a result has two digits, keep only the last one.'),
      rows: forms.map((f, i) => ({ f, i })),
      max: 2,
      weight: 0.1,
      make: (rows) => ({ lines: rows.map(({ f, i }) => L(`第 ${i + 1} 位 = ${f.s}`, `Digit ${i + 1} = ${f.s}`)), art: { k: 'formula', rows: rows.map(({ f, i }) => ({ n: i + 1, s: f.s })) } }),
    },
    { title: L('元件标签', 'Part label'), head: L('符号代表的数字', 'What each symbol stands for'), rows: rng.shuffle([a, b, c, d].map((g, i) => [g, String(val[i])])), make: (rows) => ({ lines: rows.map((r) => same(`${r[0]} = ${r[1]}`)), art: { k: 'table', rows } }) },
  ], n);
  return {
    title: L('校准面板', 'Calibration Panel'),
    lock: L('面板要求 4 位校准码。', 'The panel wants a 4-digit calibration code.'),
    input: { kind: 'digits', length: 4 },
    answer: forms.map((f) => digit(f.v)).join(''),
    fragments,
    hints: [
      L('先收齐四个符号的数值，再代进公式。先乘后加减，两位数只留个位。', 'Collect the value of all four symbols, then fill in the formula. Multiply before adding, and keep only the last digit.'),
      L(`${a} = ${va}，${b} = ${vb}，所以第 1 位是 ${va} + ${vb} = ${va + vb}，取个位 ${digit(va + vb)}。`, `${a} = ${va} and ${b} = ${vb}, so digit 1 is ${va} + ${vb} = ${va + vb}: keep ${digit(va + vb)}.`),
      L(`前三位是 ${forms.slice(0, 3).map((f) => digit(f.v)).join(' ')}。第 4 位是 ${vd} + ${vd} + ${va} 的个位。`, `The first three digits are ${forms.slice(0, 3).map((f) => digit(f.v)).join(' ')}. The fourth is the last digit of ${vd} + ${vd} + ${va}.`),
    ],
  };
}

/** The puzzles that belong to each theme. No puzzle is shared between two themes. */
export const FAMILIES = { archive: ARCHIVE, station: STATION, detective: DETECTIVE, mine: MINE };
export const GENERATORS = { ...ARCHIVE, ...STATION, ...DETECTIVE, ...MINE, colors, math };

export function generate(type, seed, players, params = {}) {
  const p = GENERATORS[type](makeRng(seed), Math.max(2, Math.min(6, players)), params);
  return { type, ...p, solution: p.solution || same(p.answer) };
}
