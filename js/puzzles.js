// Seeded puzzle generators. Same seed + player count gives the same puzzle on every client.
// Each generator returns { title, lock, input, answer, fragments[], hints[] } with bilingual text.
// A fragment has a plain-text body (used by tests and screen readers) and optional `art`, drawn by docs.js.
// If a lock accepts more than one answer it also has check(answer).

export function makeRng(seed) {
  let h = 2166136261;
  for (const c of String(seed)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  let a = h >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = (n) => Math.floor(next() * n);
  const shuffle = (list) => {
    const a2 = [...list];
    for (let i = a2.length - 1; i > 0; i--) {
      const j = int(i + 1);
      [a2[i], a2[j]] = [a2[j], a2[i]];
    }
    return a2;
  };
  return { next, int, shuffle, pick: (l) => l[int(l.length)], sample: (l, k) => shuffle(l).slice(0, k) };
}

const L = (zh, en) => ({ zh, en });
const join = (lines, head) => L(
  [head?.zh, ...lines.map((l) => l.zh)].filter(Boolean).join('\n'),
  [head?.en, ...lines.map((l) => l.en)].filter(Boolean).join('\n'),
);
const frag = (title, lines, head, art) => ({ title, head, lines, body: join(lines, head), art });

/** Split a list into at most k non-empty chunks. */
function chunk(list, k) {
  const count = Math.max(1, Math.min(k, list.length));
  const out = Array.from({ length: count }, () => []);
  list.forEach((x, i) => out[i % count].push(x));
  return out;
}

export const COLORS = [
  { id: 'red', e: '🔴', zh: '红', en: 'Red' },
  { id: 'blue', e: '🔵', zh: '蓝', en: 'Blue' },
  { id: 'yellow', e: '🟡', zh: '黄', en: 'Yellow' },
  { id: 'green', e: '🟢', zh: '绿', en: 'Green' },
  { id: 'white', e: '⚪', zh: '白', en: 'White' },
  { id: 'purple', e: '🟣', zh: '紫', en: 'Purple' },
];
const GLYPHS = ['▲', '■', '●', '◆', '★', '✚', '☾', '♠', '♣', '☀'];

function glyph(rng, n, { length = 4 }) {
  const set = rng.sample(GLYPHS, length + 4);
  const digits = rng.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], set.length);
  const code = rng.sample(set, length);
  const table = rng.shuffle(set.map((g, i) => ({ g, d: digits[i] })));
  return {
    title: L('符号密码锁', 'Glyph Lock'),
    lock: L(`锁上需要 ${length} 位数字。附近没有任何说明。`, `The lock takes ${length} digits. No instructions nearby.`),
    input: { kind: 'digits', length },
    answer: code.map((g) => digits[set.indexOf(g)]).join(''),
    fragments: [
      frag(L('磨损的铭牌', 'Worn plate'), [L(code.join('  '), code.join('  '))], L('开锁顺序，从左到右', 'Unlock sequence, left to right'), { k: 'plate', items: code }),
      ...chunk(table, Math.max(2, n - 1)).map((part, i) => frag(
        L(`对照表残页 ${i + 1}`, `Key page ${i + 1}`),
        part.map((p) => L(`${p.g}  =  ${p.d}`, `${p.g}  =  ${p.d}`)),
        L('符号代表的数字', 'What each symbol stands for'),
        { k: 'table', rows: part.map((p) => [p.g, String(p.d)]) },
      )),
    ],
    hints: [
      L('每个人手上的资料不一样，先把看到的东西全部念出来。', 'Everyone holds different material. Read all of it out loud first.'),
      L('一个人有符号的顺序，其他人有符号对应的数字。', 'Someone has a sequence of symbols; others know which digit each symbol means.'),
      L('照铭牌的顺序，一个符号换一个数字。对照表里有用不到的符号。', 'Follow the plate order, swapping each symbol for its digit. Some table entries are unused.'),
    ],
  };
}

function colors(rng, n, { length = 4 }) {
  const chosen = rng.sample(COLORS, length);
  const order = rng.shuffle(chosen);
  const values = [rng.int(10)];
  for (let i = 1; i < length; i++) values.push(rng.int(10));
  const facts = chosen.map((c, i) => {
    const d0 = i ? values[i] - values[i - 1] : values[0];
    const row = i ? { c: c.id, ref: chosen[i - 1].id, d: d0 } : { c: c.id, v: d0 };
    if (i === 0) return { row, l: L(`${c.e} ${c.zh} = ${values[0]}`, `${c.e} ${c.en} = ${values[0]}`) };
    const prev = chosen[i - 1];
    const d = values[i] - values[i - 1];
    const sign = d < 0 ? '−' : '+';
    return { row, l: L(
      `${c.e} ${c.zh} = ${prev.e} ${prev.zh} ${sign} ${Math.abs(d)}`,
      `${c.e} ${c.en} = ${prev.e} ${prev.en} ${sign} ${Math.abs(d)}`,
    ) };
  });
  return {
    title: L('彩色指示锁', 'Colour Lock'),
    lock: L(`锁上有 ${length} 个没有标记的转轮，每个 0–9。`, `${length} unmarked dials, each 0–9.`),
    input: { kind: 'digits', length },
    answer: order.map((c) => values[chosen.indexOf(c)]).join(''),
    fragments: [
      frag(L('指示灯记录', 'Lamp log'), [L(order.map((c) => c.e + c.zh).join(' → '), order.map((c) => c.e + ' ' + c.en).join(' → '))], L('转轮从左到右的颜色', 'Dial colours, left to right'), { k: 'lamps', items: order.map((c) => c.id) }),
      ...chunk(rng.shuffle(facts), Math.max(2, n - 1)).map((part, i) => frag(L(`维修笔记 ${i + 1}`, `Repair note ${i + 1}`), part.map((f) => f.l), L('每个颜色的数值', 'The value of each colour'), { k: 'colorfacts', rows: part.map((f) => f.row) })),
    ],
    hints: [
      L('颜色顺序和颜色数值在不同人手上。', 'The colour order and the colour values are held by different people.'),
      L('先找直接写明数字的颜色，再一个接一个推出其他颜色。', 'Start with the colour that has a plain number, then derive the others one by one.'),
      L('算出每个颜色后，按指示灯记录的顺序输入。', 'Once every colour has a value, enter them in the lamp-log order.'),
    ],
  };
}

const WORDS = ['ECHO', 'ORBIT', 'ALIBI', 'VAULT', 'SIGNAL', 'WITNESS', 'MEMORY', 'ESCAPE', 'PRISM', 'LANTERN', 'MIRROR', 'COMET'];
const shiftWord = (w, s) => [...w].map((ch) => String.fromCharCode(((ch.charCodeAt(0) - 65 + s + 26) % 26) + 65)).join('');

function cipher(rng, n, { words = WORDS }) {
  const word = rng.pick(words);
  const shift = 1 + rng.int(6);
  const b = 2 + rng.int(7);
  const enc = shiftWord(word, shift);
  const atoms = [
    { t: L('加密电文', 'Encrypted message'), l: L(`密文：${enc}\n（每个字母被往后移了同样的格数）`, `Cipher: ${enc}\n(every letter was moved forward by the same amount)`), art: { k: 'tiles', text: enc, note: L('每个字母被往后移了同样的格数', 'Every letter was moved forward by the same number of steps') } },
    { t: L('撕下的半页 A', 'Torn half A'), l: L(`移动格数 = 甲 − 乙\n甲 = ${shift + b}`, `Shift = X − Y\nX = ${shift + b}`), art: { k: 'big', rows: [L('移动格数 = 甲 − 乙', 'Shift = X − Y'), L(`甲 = ${shift + b}`, `X = ${shift + b}`)] } },
    { t: L('撕下的半页 B', 'Torn half B'), l: L(`乙 = ${b}`, `Y = ${b}`), art: { k: 'big', rows: [L(`乙 = ${b}`, `Y = ${b}`)] } },
    { t: L('字母表', 'Alphabet strip'), l: L('A B C D E F G H I J K L M\nN O P Q R S T U V W X Y Z\n解密时把字母往前移回去，A 前面是 Z。', 'A B C D E F G H I J K L M\nN O P Q R S T U V W X Y Z\nTo decode, move letters back. Before A comes Z.'), art: { k: 'alphabet', note: L('解密时把字母往前移回去。A 的前面是 Z。', 'To decode, step letters back. Before A comes Z.') } },
  ];
  return {
    title: L('密语终端', 'Cipher Terminal'),
    lock: L(`终端要求输入 ${word.length} 个英文字母。`, `The terminal wants a ${word.length}-letter word.`),
    input: { kind: 'letters', length: word.length },
    answer: word,
    fragments: atoms.map((a) => ({ title: a.t, body: a.l, lines: [a.l], art: a.art })),
    hints: [
      L('有一份是密文，另外几份告诉你怎么解。', 'One document is the message; the others explain how to decode it.'),
      L('先算出移动格数，需要两个人的数字。', 'Work out the shift first. It takes numbers from two different people.'),
      L('密文每个字母沿字母表往前退相同格数。', 'Step every cipher letter back through the alphabet by the shift.'),
    ],
  };
}

function permutations(list) {
  if (list.length <= 1) return [list];
  return list.flatMap((x, i) => permutations([...list.slice(0, i), ...list.slice(i + 1)]).map((p) => [x, ...p]));
}

function order(rng, n, { items, title, lock, head }) {
  const truth = rng.shuffle(items);
  const pos = (p, x) => p.indexOf(x);
  const pool = [];
  for (const a of items) {
    for (const b of items) {
      if (a === b) continue;
      const i = pos(truth, a);
      const j = pos(truth, b);
      if (i < j) pool.push({ w: 3, test: (p) => pos(p, a) < pos(p, b), l: L(`「${a.zh}」在「${b.zh}」之前。`, `"${a.en}" comes before "${b.en}".`) });
      if (i + 1 === j) pool.push({ w: 1, test: (p) => pos(p, a) + 1 === pos(p, b), l: L(`「${a.zh}」紧接着就是「${b.zh}」。`, `"${b.en}" comes right after "${a.en}".`) });
      if (Math.abs(i - j) > 1 && a.id < b.id) pool.push({ w: 3, test: (p) => Math.abs(pos(p, a) - pos(p, b)) > 1, l: L(`「${a.zh}」和「${b.zh}」不相邻。`, `"${a.en}" and "${b.en}" are not next to each other.`) });
    }
    if (pos(truth, a) !== 0) pool.push({ w: 2, test: (p) => pos(p, a) !== 0, l: L(`「${a.zh}」不是第一个。`, `"${a.en}" is not first.`) });
    if (pos(truth, a) !== items.length - 1) pool.push({ w: 2, test: (p) => pos(p, a) !== items.length - 1, l: L(`「${a.zh}」不是最后一个。`, `"${a.en}" is not last.`) });
  }
  const all = permutations(items);
  const fits = (clues) => all.filter((p) => clues.every((c) => c.test(p)));
  let clues = [];
  let left = all.length;
  for (const c of rng.shuffle(pool)) {
    const now = fits([...clues, c]).length;
    if (now < left) { clues.push(c); left = now; }
    if (left === 1) break;
  }
  for (const c of [...clues]) {
    const without = clues.filter((x) => x !== c);
    if (fits(without).length === 1) clues = without;
  }
  return {
    title,
    lock,
    input: { kind: 'order', items: rng.shuffle(items) },
    answer: truth.map((x) => x.id).join(','),
    solver: { all, clues },
    fragments: chunk(clues, Math.max(2, n)).map((part, i) => frag(L(`片段记录 ${i + 1}`, `Record ${i + 1}`), part.map((c) => c.l), head)),
    hints: [
      L('每条线索单独都不够，全部念出来记进笔记本。', 'No single clue is enough. Read them all into the notebook.'),
      L('先找“谁在谁之前”，排出大概顺序，再用“不相邻 / 紧接着”调整。', 'Build a rough order from the "before" clues, then refine with the adjacency ones.'),
      L('试着确定第一个是谁：排除所有“在别人之后”和“不是第一”的。', 'Find the first one: rule out anything that follows something else or is "not first".'),
    ],
  };
}

function switches(rng, n) {
  let masks;
  for (;;) {
    masks = Array.from({ length: 5 }, () => 1 + rng.int(31));
    const seen = new Set();
    for (let s = 0; s < 32; s++) seen.add(masks.reduce((acc, m, i) => (s & (1 << i) ? acc ^ m : acc), 0));
    if (seen.size === 32) break;
  }
  let presses;
  do { presses = 1 + rng.int(31); } while ([0, 1, 2, 3, 4].filter((i) => presses & (1 << i)).length < 2);
  const target = masks.reduce((acc, m, i) => (presses & (1 << i) ? acc ^ m : acc), 0);
  const lamps = (m) => [0, 1, 2, 3, 4].filter((i) => m & (1 << i)).map((i) => i + 1);
  const atoms = [
    L(`需要亮起的灯：${lamps(target).join('、')} 号（其余必须熄灭）\n现在所有灯都是灭的。`, `Lamps that must be lit: ${lamps(target).join(', ')} (all others off).\nEvery lamp is currently off.`),
    ...masks.map((m, i) => L(`开关 ${'ABCDE'[i]}：切换 ${lamps(m).join('、')} 号灯（亮变灭、灭变亮）`, `Switch ${'ABCDE'[i]}: flips lamp ${lamps(m).join(', ')} (on↔off)`)),
  ];
  return {
    title: L('电力开关板', 'Power Board'),
    lock: L('五个开关 A–E，控制五盏灯。把该拨下的开关拨下，然后送电。', 'Five switches A–E drive five lamps. Flip the right ones, then power up.'),
    input: { kind: 'switches', length: 5 },
    answer: [0, 1, 2, 3, 4].map((i) => (presses & (1 << i) ? '1' : '0')).join(''),
    fragments: chunk(atoms.map((l, i) => ({ l, i })), Math.max(2, n)).map((part, k) => frag(L(`线路图 ${k + 1}`, `Wiring sheet ${k + 1}`), part.map((p) => p.l), null, {
      k: 'switchmap',
      target: part.some((p) => p.i === 0) ? lamps(target) : null,
      rows: part.filter((p) => p.i > 0).map((p) => ({ sw: 'ABCDE'[p.i - 1], lamps: lamps(masks[p.i - 1]) })),
    })),
    hints: [
      L('把五个开关各控制哪些灯全部记下来。', 'Note down which lamps every switch controls.'),
      L('同一盏灯被切换偶数次等于没动，奇数次才会亮。', 'A lamp flipped an even number of times stays off; odd lights it.'),
      L('目标灯要被选中的开关切换奇数次，其他灯偶数次。从只影响少数灯的开关开始试。', 'Target lamps need an odd number of flips, the rest even. Start with switches that touch few lamps.'),
    ],
  };
}

const MORSE = { A: '·−', B: '−···', C: '−·−·', D: '−··', E: '·', F: '··−·', G: '−−·', H: '····', I: '··', K: '−·−', L: '·−··', M: '−−', N: '−·', O: '−−−', P: '·−−·', R: '·−·', S: '···', T: '−', U: '··−', V: '···−', W: '·−−', Y: '−·−−' };

function morse(rng, n, { words = ['HELP', 'DOCK', 'FILE', 'CORE', 'BELL', 'SAFE', 'LAMP', 'VENT'] }) {
  const word = rng.pick(words);
  const extra = rng.sample(Object.keys(MORSE).filter((c) => !word.includes(c)), 6);
  const table = rng.shuffle([...new Set([...word, ...extra])]);
  const msg = [...word].map((c) => MORSE[c]).join('   /   ');
  return {
    title: L('信号接收机', 'Signal Receiver'),
    lock: L(`接收机在反复播放一段信号，等待输入 ${word.length} 个字母的回复。`, `The receiver loops a signal and waits for a ${word.length}-letter reply.`),
    input: { kind: 'letters', length: word.length },
    answer: word,
    fragments: [
      frag(L('信号记录纸', 'Signal tape'), [L(msg, msg)], L('收到的信号，每一格是一个字母', 'Received signal, one box per letter'), { k: 'morse', code: [...word].map((c) => MORSE[c]) }),
      ...chunk(table, Math.max(2, n - 1)).map((part, i) => frag(L(`电码表残页 ${i + 1}`, `Code sheet ${i + 1}`), part.map((c) => L(`${c}   ${MORSE[c]}`, `${c}   ${MORSE[c]}`)), L('电码对应的字母', 'Which letter each code means'), { k: 'codes', rows: part.map((c) => [c, MORSE[c]]) })),
    ],
    hints: [
      L('一个人有信号，其他人有电码表。', 'One of you has the signal, the others have the code sheets.'),
      L('念信号时用“点”和“划”，一个字母一个字母念。', 'Read it as "dot" and "dash", one letter at a time.'),
      L('每组点划在某张电码表里只对应一个字母。', 'Each group matches exactly one letter on one of the sheets.'),
    ],
  };
}

function grid(rng, n, { words = ['EXIT', 'DOOR', 'MOON', 'CLUE', 'NOVA', 'GATE', 'ROOM', 'TRUTH'] }) {
  const word = rng.pick(words);
  const cells = Array.from({ length: 25 }, () => String.fromCharCode(65 + rng.int(26)));
  const spots = rng.sample([...Array(25).keys()], word.length);
  [...word].forEach((c, i) => { cells[spots[i]] = c; });
  const name = (i) => 'ABCDE'[Math.floor(i / 5)] + ((i % 5) + 1);
  const rows = [0, 1, 2, 3, 4].map((r) => {
    const text = 'ABCDE'[r] + ' │ ' + cells.slice(r * 5, r * 5 + 5).join('  ');
    return { r, l: L(text, text), cells: cells.slice(r * 5, r * 5 + 5) };
  });
  return {
    title: L('坐标储物柜', 'Grid Locker'),
    lock: L(`柜门上有 ${word.length} 个字母转轮。`, `The locker has ${word.length} letter wheels.`),
    input: { kind: 'letters', length: word.length },
    answer: word,
    fragments: [
      frag(L('便签', 'Sticky note'), [L(spots.map(name).join('  →  '), spots.map(name).join('  →  '))], L('按顺序读这些格子。字母是行，数字是列。', 'Read these cells in order. The letter is the row, the number is the column.'), { k: 'tiles', list: spots.map(name) }),
      ...chunk(rows, Math.max(2, n - 1)).map((part, i) => frag(L(`字母板碎片 ${i + 1}`, `Letter board piece ${i + 1}`), part.sort((a, b) => a.r - b.r).map((p) => p.l), L('　   1  2  3  4  5', '      1  2  3  4  5'), { k: 'board', rows: part.map((p) => ({ r: 'ABCDE'[p.r], cells: p.cells })) })),
    ],
    hints: [
      L('便签上的坐标要配合字母板使用。', 'The coordinates go with the letter board.'),
      L('字母板被分成几块，报坐标给拿着那一行的人。', 'The board is split up. Call each coordinate to whoever holds that row.'),
      L('每个坐标取一个字母，按便签顺序拼起来。', 'Take one letter per coordinate and spell them in note order.'),
    ],
  };
}

function math(rng, n) {
  const set = rng.sample(GLYPHS, 4);
  const val = set.map(() => 2 + rng.int(7));
  const [a, b, c, d] = set;
  const [va, vb, vc, vd] = val;
  const digit = (x) => ((x % 10) + 10) % 10;
  const forms = [
    { s: `${a} + ${b}`, v: va + vb },
    { s: `${c} × ${d}`, v: vc * vd },
    { s: `${b} × ${c} − ${a}`, v: vb * vc - va },
    { s: `${d} + ${d} + ${a}`, v: vd * 2 + va },
  ];
  const values = set.map((g, i) => ({ g, v: val[i], l: L(`${g} = ${val[i]}`, `${g} = ${val[i]}`) }));
  return {
    title: L('校准面板', 'Calibration Panel'),
    lock: L('面板要求 4 位校准码。', 'The panel wants a 4-digit calibration code.'),
    input: { kind: 'digits', length: 4 },
    answer: forms.map((f) => digit(f.v)).join(''),
    fragments: [
      frag(L('校准公式', 'Calibration formula'), forms.map((f, i) => L(`第 ${i + 1} 位 = ${f.s}`, `Digit ${i + 1} = ${f.s}`)), L('结果超过一位数时，只取个位。', 'If a result has two digits, keep only the last one.'), { k: 'formula', rows: forms.map((f) => f.s) }),
      ...chunk(values, Math.max(2, n - 1)).map((part, i) => frag(L(`元件标签 ${i + 1}`, `Part label ${i + 1}`), part.map((p) => p.l), L('符号代表的数字', 'What each symbol stands for'), { k: 'table', rows: part.map((p) => [p.g, String(p.v)]) })),
    ],
    hints: [
      L('公式里的符号代表数字，数值在别人手上。', 'The symbols in the formula stand for numbers that others hold.'),
      L('先收齐四个符号的数值再计算。', 'Collect all four symbol values before calculating.'),
      L('先乘后加减；两位数只保留个位。', 'Multiply before adding; keep only the last digit.'),
    ],
  };
}

function wires(rng, n) {
  const palette = COLORS.slice(0, 4);
  const cz = (c) => c.e + c.zh;
  const ce = (c) => c.en.toLowerCase();
  const idx = (w, c) => w.map((x, i) => (x === c ? i : -1)).filter((i) => i >= 0);
  const makeRule = (kind, c, k) => {
    if (kind === 0) return { test: (w) => (idx(w, c).length === 0 ? k : null), l: L(`如果没有${cz(c)}线，剪第 ${k + 1} 根。`, `If there is no ${ce(c)} wire, cut wire ${k + 1}.`) };
    if (kind === 1) return { test: (w) => (idx(w, c).length > 1 ? idx(w, c).at(-1) : null), l: L(`如果${cz(c)}线不止一根，剪最后一根${c.zh}线。`, `If there is more than one ${ce(c)} wire, cut the last ${ce(c)} one.`) };
    if (kind === 2) return { test: (w) => (w.at(-1) === c ? 0 : null), l: L(`如果最后一根是${cz(c)}线，剪第 1 根。`, `If the last wire is ${ce(c)}, cut wire 1.`) };
    return { test: (w) => (idx(w, c).length === 1 ? idx(w, c)[0] : null), l: L(`如果${cz(c)}线刚好一根，就剪它。`, `If there is exactly one ${ce(c)} wire, cut it.`) };
  };
  let wireList;
  let rules;
  let answer;
  for (;;) {
    wireList = Array.from({ length: 5 }, () => rng.pick(palette));
    const kinds = rng.shuffle([0, 1, 2, 3]);
    const cols = rng.shuffle(palette);
    rules = kinds.map((k, i) => makeRule(k, cols[i], 1 + rng.int(4)));
    const hit = rules.findIndex((r) => r.test(wireList) !== null);
    if (hit > 0) { answer = rules[hit].test(wireList); break; }
  }
  const numbered = rules.map((r, i) => ({ i, l: L(`规则 ${i + 1}：${r.l.zh}`, `Rule ${i + 1}: ${r.l.en}`) }));
  const panel = wireList.map((c, i) => L(`${i + 1} 号线：${cz(c)}`, `Wire ${i + 1}: ${c.e} ${c.en}`));
  return {
    title: L('警报线路', 'Alarm Wiring'),
    lock: L('打开盖板是 5 根线。剪错会触发警报扣时间。', 'Five wires behind the cover. Cutting the wrong one trips the alarm and costs time.'),
    input: { kind: 'choice', look: 'wires', options: [0, 1, 2, 3, 4].map((i) => ({ id: String(i + 1), zh: `剪第 ${i + 1} 根`, en: `Cut wire ${i + 1}` })) },
    answer: String(answer + 1),
    fragments: [
      frag(L('接线盒内部', 'Inside the junction box'), panel, L('从上到下五根线', 'Five wires, top to bottom'), { k: 'wires', items: wireList.map((c) => c.id) }),
      ...chunk(numbered, Math.max(2, n - 1)).map((part, i) => frag(L(`安全手册 ${i + 1}`, `Safety manual ${i + 1}`), part.map((p) => p.l), L('按规则编号从小到大检查，只执行第一条符合的。', 'Check rules in number order. Apply only the first that matches.'))),
    ],
    hints: [
      L('一个人看得到线，其他人拿着手册。', 'One of you sees the wires; the others hold the manual.'),
      L('从规则 1 开始依次检查，不要跳。', 'Start at rule 1 and go in order.'),
      L('先数清楚每种颜色有几根，再对照规则。', 'Count how many wires there are of each colour, then check the rules.'),
    ],
  };
}

function culprit(rng, n, { people, traits, title, lock }) {
  let records;
  let clues;
  let guilty;
  for (;;) {
    records = people.map((p) => ({ p, v: traits.map((t) => rng.int(t.values.length)) }));
    if (new Set(records.map((r) => r.v.join())).size !== records.length) continue;
    guilty = rng.pick(records);
    const pool = [];
    traits.forEach((t, ti) => t.values.forEach((val, vi) => {
      if (vi !== guilty.v[ti]) pool.push({ test: (r) => r.v[ti] !== vi, l: L(`目标的${t.zh}不是「${val.zh}」。`, `The culprit's ${t.en} is not "${val.en}".`) });
    }));
    const fits = (cs) => records.filter((r) => cs.every((c) => c.test(r)));
    clues = [];
    let left = records.length;
    for (const c of rng.shuffle(pool)) {
      const now = fits([...clues, c]).length;
      if (now < left) { clues.push(c); left = now; }
      if (left === 1) break;
    }
    for (const c of [...clues]) {
      const without = clues.filter((x) => x !== c);
      if (fits(without).length === 1) clues = without;
    }
    if (fits(clues).length === 1 && clues.length >= 2) break;
  }
  const rec = records.map((r) => ({ r, l: L(
    `${r.p.zh}：${traits.map((t, i) => `${t.zh} ${t.values[r.v[i]].zh}`).join('，')}`,
    `${r.p.en}: ${traits.map((t, i) => `${t.en} ${t.values[r.v[i]].en}`).join(', ')}`,
  ) }));
  const recParts = Math.max(1, Math.ceil(n / 2));
  const clueParts = Math.max(1, n - recParts);
  return {
    title,
    lock,
    input: { kind: 'choice', options: people },
    answer: guilty.p.id,
    solver: { records, clues },
    fragments: [
      ...chunk(rec, recParts).map((part, i) => frag(L(`人员档案 ${i + 1}`, `Personnel file ${i + 1}`), part.map((x) => x.l), null, { k: 'files', people: part.map(({ r }) => ({ name: r.p, facts: traits.map((t, ti) => [t, t.values[r.v[ti]]]) })) })),
      ...chunk(clues, clueParts).map((part, i) => frag(L(`现场证据 ${i + 1}`, `Evidence ${i + 1}`), part.map((c) => c.l))),
    ],
    hints: [
      L('有人拿着档案，有人拿着证据。', 'Some of you hold files, others hold evidence.'),
      L('每条证据可以排除掉一些人。', 'Every piece of evidence eliminates someone.'),
      L('逐条排除，最后只会剩一个人。', 'Eliminate one by one. Exactly one person remains.'),
    ],
  };
}

// ---- maze: one side sees the walls, the other enters the route ----
const STEP = { U: [-1, 0], D: [1, 0], L: [0, -1], R: [0, 1] };

function maze(rng, n) {
  const size = 5;
  const open = new Set(); // "r,c>r,c" pairs that are connected
  const link = (a, b) => `${a}>${b}`;
  const seen = new Set(['0,0']);
  const stack = [[0, 0]];
  while (stack.length) {
    const [r, c] = stack.at(-1);
    const options = Object.values(STEP).map(([dr, dc]) => [r + dr, c + dc]).filter(([y, x]) => y >= 0 && x >= 0 && y < size && x < size && !seen.has(`${y},${x}`));
    if (!options.length) { stack.pop(); continue; }
    const next = rng.pick(options);
    open.add(link([r, c], next)).add(link(next, [r, c]));
    seen.add(next.join());
    stack.push(next);
  }
  const start = [rng.int(size), 0];
  const exit = [rng.int(size), size - 1];
  const walk = (path) => {
    let at = start;
    for (const m of path) {
      if (!STEP[m]) return null;
      const to = [at[0] + STEP[m][0], at[1] + STEP[m][1]];
      if (!open.has(link(at, to))) return null;
      at = to;
    }
    return at;
  };
  // breadth-first search for the canonical answer
  const queue = [''];
  const visited = new Set([start.join()]);
  let answer = '';
  while (queue.length) {
    const path = queue.shift();
    const at = walk(path);
    if (at.join() === exit.join()) { answer = path; break; }
    for (const m of 'UDLR') {
      const to = walk(path + m);
      if (to && !visited.has(to.join())) { visited.add(to.join()); queue.push(path + m); }
    }
  }
  const upright = [];
  const flat = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (c < size - 1 && !open.has(link([r, c], [r, c + 1]))) upright.push([r, c]);
      if (r < size - 1 && !open.has(link([r, c], [r + 1, c]))) flat.push([r, c]);
    }
  }
  const parts = n >= 4 ? 2 : 1;
  const sheets = [];
  for (const [kind, walls, zh, en] of [['v', upright, '竖墙图', 'Upright walls'], ['h', flat, '横墙图', 'Level walls']]) {
    for (let p = 0; p < parts; p++) {
      const covers = ([r]) => parts === 1 || (p === 0 ? r < 3 : r >= 3);
      const mine = walls.filter(covers);
      const cell = ([r, c]) => 'ABCDE'[r] + (c + 1);
      const side = kind === 'v' ? L('右边', 'right of') : L('下边', 'below');
      sheets.push(frag(
        L(parts === 1 ? zh : `${zh} ${p + 1}`, parts === 1 ? en : `${en} ${p + 1}`),
        [L(mine.map((w) => `${cell(w)} ${side.zh}有墙`).join('，') || '没有墙', mine.map((w) => `wall ${side.en} ${cell(w)}`).join(', ') || 'no walls')],
        kind === 'v' ? L('这张图只画了竖的墙', 'This sheet only shows upright walls') : L('这张图只画了横的墙', 'This sheet only shows level walls'),
        { k: 'maze', size, kind, walls: mine, rows: parts === 1 ? [0, 4] : p === 0 ? [0, 2] : [3, 4] },
      ));
    }
  }
  return {
    title: L('黑暗通道', 'The Dark Passage'),
    lock: L('输入从起点到出口的路线。面板上看不到墙，撞墙就要重来。', 'Enter the route from start to exit. The panel does not show the walls, and hitting one resets it.'),
    input: { kind: 'maze', size, start, exit },
    answer,
    check: (path) => path.length > 0 && walk(path)?.join() === exit.join(),
    fragments: sheets,
    hints: [
      L('墙被分开画在不同的图上，要合起来看。', 'The walls are split between sheets. You need all of them together.'),
      L('一个人报行走路线，其他人每走一步就说有没有墙。', 'One person calls the route while the others say whether each step is blocked.'),
      L('从出口往回找通常更快，死路会少很多。', 'Working back from the exit is usually faster because there are fewer dead ends.'),
    ],
  };
}

// ---- wave: describe a trace so that someone else can tune to it ----
function wave(rng) {
  const extra = 1 + rng.int(2);
  const a = { h: 1 + rng.int(4), p: 1 + rng.int(4) };
  let b;
  do { b = { h: 1 + rng.int(4), p: 1 + rng.int(4) }; } while (a.h === b.h && a.p === b.p);
  const sheet = (name, w) => frag(
    L(`${name} 频道记录纸`, `Channel ${name} trace`),
    [L(`波峰高 ${w.h} 格，一共 ${w.p} 个波峰`, `Peaks are ${w.h} squares high, ${w.p} peaks in total`)],
    L('记录仪画下的波形', 'The trace drawn by the recorder'),
    { k: 'wave', h: w.h, p: w.p },
  );
  return {
    title: L('频率调谐器', 'Frequency Tuner'),
    lock: L('把 A、B 两个频道调到正确的波形。', 'Tune channels A and B to the right waveforms.'),
    input: { kind: 'wave' },
    answer: [a.h, a.p + extra, b.h, b.p + extra].join(''),
    fragments: [
      sheet('A', a),
      sheet('B', b),
      frag(L('记录仪说明', 'Recorder manual'), [L(`记录仪走纸太慢。真正的信号，每个频道都比纸上多 ${extra} 个波峰。高度是准的。`, `The recorder runs slow. On every channel the real signal has ${extra} more ${extra === 1 ? 'peak' : 'peaks'} than the paper shows. The height is accurate.`)]),
    ],
    hints: [
      L('描述波形时说两件事：波峰有几格高、一共几个波峰。', 'Describe a trace with two numbers: how many squares high, and how many peaks.'),
      L('有一份说明书提到纸上的记录不完全准确。', 'One document says the paper is not quite accurate.'),
      L('高度照抄，波峰数量要加上说明书写的数字。', 'Copy the height as it is. Add the number from the manual to the peak count.'),
    ],
  };
}

// ---- clock: a photo, a wrong clock and a statement give the real time ----
function clock(rng) {
  const names = rng.sample([L('大厅的钟', 'the hall clock'), L('书房的钟', 'the study clock'), L('厨房的钟', 'the kitchen clock'), L('楼梯间的钟', 'the stairwell clock')], 2);
  const five = (a, b) => 5 * (a + rng.int(b - a + 1));
  const shown = 5 * rng.int(144);
  const drift = names.map(() => five(2, 7) * (rng.next() < 0.5 ? -1 : 1)); // + means the clock runs fast
  const gap = five(2, 11) * (rng.next() < 0.5 ? -1 : 1);
  const answer = (((shown - drift[0] + gap) % 720) + 720) % 720;
  const read = (m) => `${Math.floor(m / 60) || 12}:${String(m % 60).padStart(2, '0')}`;
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  const driftLine = (i) => L(`${names[i].zh}${drift[i] > 0 ? '快' : '慢'} ${Math.abs(drift[i])} 分钟。`, `${cap(names[i].en)} is ${Math.abs(drift[i])} minutes ${drift[i] > 0 ? 'fast' : 'slow'}.`);
  return {
    title: L('停住的钟', 'The Stopped Clock'),
    lock: L('把指针拨到事件真正发生的时间。', 'Set the hands to the time it really happened.'),
    input: { kind: 'clock' },
    answer: String(answer),
    fragments: [
      frag(L('现场照片', 'Photo of the scene'), [L(`${names[0].zh}显示 ${read(shown)}`, `${cap(names[0].en)} shows ${read(shown)}`)], L(`照片里拍到${names[0].zh}`, `The photo shows ${names[0].en}`), { k: 'clock', m: shown }),
      frag(L('钟表匠的笔记', 'Clockmaker\'s notes'), rng.shuffle([driftLine(0), driftLine(1)])),
      frag(L('证人口供', 'Witness statement'), [L(`“照片是在事情发生${gap > 0 ? '之前' : '之后'} ${Math.abs(gap)} 分钟拍的。”`, `"The photo was taken ${Math.abs(gap)} minutes ${gap > 0 ? 'before' : 'after'} it happened."`)]),
    ],
    hints: [
      L('照片里的钟不一定准。', 'The clock in the photo may not be right.'),
      L('先修正钟的误差，得到拍照的真实时间，再加减口供里的分钟。', 'Correct the clock first to get the real time of the photo, then apply the minutes from the statement.'),
      L('钟快了就要减，慢了就要加。照片在事发之前拍，事发就更晚。', 'If the clock is fast, subtract; if slow, add. If the photo was taken before, the event is later.'),
    ],
  };
}

// ---- punch: overlay two cards by talking ----
function punch(rng) {
  const cells = [...Array(16).keys()];
  const rules = [
    { f: (x, y) => x && y, zh: '两张卡都有洞的位置才亮。', en: 'Light a cell only if both cards have a hole there.' },
    { f: (x, y) => x !== y, zh: '刚好只有一张卡有洞的位置才亮。', en: 'Light a cell only if exactly one card has a hole there.' },
    { f: (x, y) => x && !y, zh: 'A 卡有洞、B 卡没有洞的位置才亮。', en: 'Light a cell only if card A has a hole and card B does not.' },
  ];
  let a;
  let b;
  let rule;
  let lit;
  do {
    a = new Set(rng.sample(cells, 6 + rng.int(3)));
    b = new Set(rng.sample(cells, 6 + rng.int(3)));
    rule = rng.pick(rules);
    lit = cells.filter((i) => rule.f(a.has(i), b.has(i)));
  } while (lit.length < 3 || lit.length > 8);
  const name = (i) => 'ABCD'[Math.floor(i / 4)] + ((i % 4) + 1);
  const card = (id, holes) => frag(
    L(`打孔卡 ${id}`, `Punch card ${id}`),
    [L([...holes].sort((x, y) => x - y).map(name).join(' '), [...holes].sort((x, y) => x - y).map(name).join(' '))],
    L('有洞的位置', 'Where the holes are'),
    { k: 'punch', id, holes: [...holes] },
  );
  return {
    title: L('打孔卡读取机', 'Punch Card Reader'),
    lock: L('在 4×4 面板上点亮正确的格子。', 'Light the right cells on the 4×4 panel.'),
    input: { kind: 'punch' },
    answer: cells.map((i) => (lit.includes(i) ? '1' : '0')).join(''),
    fragments: [card('A', a), card('B', b), frag(L('读取规则', 'Reader rule'), [L(rule.zh, rule.en)])],
    hints: [
      L('两张卡的洞不一样，还有一条规则告诉你们怎么叠。', 'The two cards differ, and a rule tells you how to combine them.'),
      L('用 A1、B3 这样的坐标，一行一行地对。', 'Use coordinates like A1 or B3 and compare row by row.'),
      L('先把两张卡的洞都写进笔记本，再按规则挑出要亮的格子。', 'Write both sets of holes in the notebook, then apply the rule to choose the cells.'),
    ],
  };
}

// ---- lineup: portraits on one side, eyewitnesses on the other ----
export const FACE = [
  { id: 'hat', values: [['没戴帽子', 'was bareheaded'], ['戴着礼帽', 'wore a brimmed hat'], ['戴着毛线帽', 'wore a knitted cap']] },
  { id: 'eyes', values: [['没戴眼镜', 'had no glasses'], ['戴圆框眼镜', 'wore round glasses'], ['戴方框眼镜', 'wore square glasses']] },
  { id: 'beard', values: [['没有胡子', 'was clean-shaven'], ['留着小胡子', 'had a moustache'], ['满脸大胡子', 'had a full beard']] },
  { id: 'neck', values: [['系着领带', 'wore a tie'], ['打着领结', 'wore a bow tie'], ['围着围巾', 'wore a scarf']] },
];

function lineup(rng, n, { title, lock }) {
  let faces;
  let guilty;
  let clues;
  for (;;) {
    faces = Array.from({ length: 6 }, (_, i) => ({ id: String(i + 1), v: FACE.map((f) => rng.int(f.values.length)) }));
    if (new Set(faces.map((f) => f.v.join())).size !== 6) continue;
    guilty = rng.pick(faces);
    const fits = (cs) => faces.filter((f) => cs.every((c) => c.test(f)));
    clues = [];
    let left = 6;
    for (const i of rng.shuffle([0, 1, 2, 3])) {
      const val = guilty.v[i];
      const [zh, en] = FACE[i].values[val];
      const clue = { test: (f) => f.v[i] === val, l: L(`“那个人${zh}。”`, `"The person ${en}."`) };
      const now = fits([...clues, clue]).length;
      if (now < left) { clues.push(clue); left = now; }
      if (left === 1) break;
    }
    if (left === 1 && clues.length >= 2) break;
  }
  const parts = n >= 4 ? 3 : 2;
  return {
    title: title || L('认人墙', 'The Line-up'),
    lock: lock || L('口供指的是几号？', 'Which number do the witnesses describe?'),
    input: { kind: 'choice', look: 'numbers', options: faces.map((f) => ({ id: f.id, zh: `${f.id} 号`, en: `Number ${f.id}` })) },
    answer: guilty.id,
    solver: { records: faces.map((f) => ({ ...f, p: f })), clues },
    fragments: [
      ...chunk(faces, parts).map((part, i) => frag(
        L(`照片板 ${i + 1}`, `Photo board ${i + 1}`),
        part.map((f) => L(`${f.id} 号：${f.v.map((v, k) => FACE[k].values[v][0]).join('，')}`, `Number ${f.id}: ${f.v.map((v, k) => FACE[k].values[v][1]).join(', ')}`)),
        null,
        { k: 'faces', faces: part },
      )),
      ...chunk(clues, 2).map((part, i) => frag(L(`目击者 ${i + 1}`, `Eyewitness ${i + 1}`), part.map((c) => c.l))),
    ],
    hints: [
      L('有人看得到照片，有人听到了口供。', 'Some of you have the photos, others have the statements.'),
      L('一条一条念口供，把不符合的号码划掉。', 'Read the statements one at a time and cross out numbers that do not match.'),
      L('留意四样东西：帽子、眼镜、胡子、脖子。', 'Four things matter: hat, glasses, beard and what is around the neck.'),
    ],
  };
}

export const GENERATORS = { glyph, colors, cipher, order, switches, morse, grid, math, wires, culprit, maze, wave, clock, punch, lineup };

export function generate(type, seed, players, params = {}) {
  return GENERATORS[type](makeRng(seed), Math.max(2, Math.min(6, players)), params);
}
