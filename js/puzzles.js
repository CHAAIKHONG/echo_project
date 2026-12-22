// Seeded puzzle generators. Same seed + player count gives the same puzzle on every client.
// Each generator returns { title, lock, input, answer, fragments[], hints[] } with bilingual text.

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
const frag = (title, lines, head) => ({ title, body: join(lines, head) });

/** Split a list into at most k non-empty chunks. */
function chunk(list, k) {
  const count = Math.max(1, Math.min(k, list.length));
  const out = Array.from({ length: count }, () => []);
  list.forEach((x, i) => out[i % count].push(x));
  return out;
}

const COLORS = [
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
      frag(L('磨损的铭牌', 'Worn plate'), [L(code.join('  '), code.join('  '))], L('开锁顺序（从左到右）：', 'Unlock sequence (left to right):')),
      ...chunk(table, Math.max(2, n - 1)).map((part, i) => frag(
        L(`对照表残页 ${i + 1}`, `Key page ${i + 1}`),
        part.map((p) => L(`${p.g}  =  ${p.d}`, `${p.g}  =  ${p.d}`)),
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
    if (i === 0) return L(`${c.e} ${c.zh} = ${values[0]}`, `${c.e} ${c.en} = ${values[0]}`);
    const prev = chosen[i - 1];
    const d = values[i] - values[i - 1];
    const sign = d < 0 ? '−' : '+';
    return L(
      `${c.e} ${c.zh} = ${prev.e} ${prev.zh} ${sign} ${Math.abs(d)}`,
      `${c.e} ${c.en} = ${prev.e} ${prev.en} ${sign} ${Math.abs(d)}`,
    );
  });
  return {
    title: L('彩色指示锁', 'Colour Lock'),
    lock: L(`锁上有 ${length} 个没有标记的转轮，每个 0–9。`, `${length} unmarked dials, each 0–9.`),
    input: { kind: 'digits', length },
    answer: order.map((c) => values[chosen.indexOf(c)]).join(''),
    fragments: [
      frag(L('指示灯记录', 'Lamp log'), [L(order.map((c) => c.e + c.zh).join(' → '), order.map((c) => c.e + ' ' + c.en).join(' → '))], L('转轮从左到右的颜色：', 'Dial colours, left to right:')),
      ...chunk(rng.shuffle(facts), Math.max(2, n - 1)).map((part, i) => frag(L(`维修笔记 ${i + 1}`, `Repair note ${i + 1}`), part)),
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
    { t: L('加密电文', 'Encrypted message'), l: L(`密文：${enc}\n（每个字母被往后移了同样的格数）`, `Cipher: ${enc}\n(every letter was moved forward by the same amount)`) },
    { t: L('撕下的半页 A', 'Torn half A'), l: L(`移动格数 = 甲 − 乙\n甲 = ${shift + b}`, `Shift = X − Y\nX = ${shift + b}`) },
    { t: L('撕下的半页 B', 'Torn half B'), l: L(`乙 = ${b}`, `Y = ${b}`) },
    { t: L('字母表', 'Alphabet strip'), l: L('A B C D E F G H I J K L M\nN O P Q R S T U V W X Y Z\n解密时把字母往前移回去，A 前面是 Z。', 'A B C D E F G H I J K L M\nN O P Q R S T U V W X Y Z\nTo decode, move letters back. Before A comes Z.') },
  ];
  return {
    title: L('密语终端', 'Cipher Terminal'),
    lock: L(`终端要求输入 ${word.length} 个英文字母。`, `The terminal wants a ${word.length}-letter word.`),
    input: { kind: 'letters', length: word.length },
    answer: word,
    fragments: atoms.map((a) => ({ title: a.t, body: a.l })),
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
    fragments: chunk(atoms, Math.max(2, n)).map((part, i) => frag(L(`线路图 ${i + 1}`, `Wiring sheet ${i + 1}`), part)),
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
      frag(L('信号记录纸', 'Signal tape'), [L(msg, msg)], L('收到的信号（/ 分隔每个字母）：', 'Received signal (/ separates letters):')),
      ...chunk(table, Math.max(2, n - 1)).map((part, i) => frag(L(`电码表残页 ${i + 1}`, `Code sheet ${i + 1}`), part.map((c) => L(`${c}   ${MORSE[c]}`, `${c}   ${MORSE[c]}`)))),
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
    return { r, l: L(text, text) };
  });
  return {
    title: L('坐标储物柜', 'Grid Locker'),
    lock: L(`柜门上有 ${word.length} 个字母转轮。`, `The locker has ${word.length} letter wheels.`),
    input: { kind: 'letters', length: word.length },
    answer: word,
    fragments: [
      frag(L('便签', 'Sticky note'), [L(spots.map(name).join('  →  '), spots.map(name).join('  →  '))], L('按顺序看这些格子（字母是行，数字是列）：', 'Read these cells in order (letter = row, number = column):')),
      ...chunk(rows, Math.max(2, n - 1)).map((part, i) => frag(L(`字母板碎片 ${i + 1}`, `Letter board piece ${i + 1}`), part.sort((a, b) => a.r - b.r).map((p) => p.l), L('　   1  2  3  4  5', '      1  2  3  4  5'))),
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
  const values = set.map((g, i) => L(`${g} = ${val[i]}`, `${g} = ${val[i]}`));
  return {
    title: L('校准面板', 'Calibration Panel'),
    lock: L('面板要求 4 位校准码。', 'The panel wants a 4-digit calibration code.'),
    input: { kind: 'digits', length: 4 },
    answer: forms.map((f) => digit(f.v)).join(''),
    fragments: [
      frag(L('校准公式', 'Calibration formula'), forms.map((f, i) => L(`第 ${i + 1} 位 = ${f.s}`, `Digit ${i + 1} = ${f.s}`)), L('结果超过一位数时，只取个位。', 'If a result has two digits, keep only the last one.')),
      ...chunk(values, Math.max(2, n - 1)).map((part, i) => frag(L(`元件标签 ${i + 1}`, `Part label ${i + 1}`), part)),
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
    input: { kind: 'choice', options: [0, 1, 2, 3, 4].map((i) => ({ id: String(i + 1), zh: `剪第 ${i + 1} 根`, en: `Cut wire ${i + 1}` })) },
    answer: String(answer + 1),
    fragments: [
      frag(L('接线盒内部', 'Inside the junction box'), panel),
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
  const rec = records.map((r) => L(
    `${r.p.zh}：${traits.map((t, i) => `${t.zh} ${t.values[r.v[i]].zh}`).join('，')}`,
    `${r.p.en}: ${traits.map((t, i) => `${t.en} ${t.values[r.v[i]].en}`).join(', ')}`,
  ));
  const recParts = Math.max(1, Math.ceil(n / 2));
  const clueParts = Math.max(1, n - recParts);
  return {
    title,
    lock,
    input: { kind: 'choice', options: people },
    answer: guilty.p.id,
    solver: { records, clues },
    fragments: [
      ...chunk(rec, recParts).map((part, i) => frag(L(`人员档案 ${i + 1}`, `Personnel file ${i + 1}`), part)),
      ...chunk(clues, clueParts).map((part, i) => frag(L(`现场证据 ${i + 1}`, `Evidence ${i + 1}`), part.map((c) => c.l))),
    ],
    hints: [
      L('有人拿着档案，有人拿着证据。', 'Some of you hold files, others hold evidence.'),
      L('每条证据可以排除掉一些人。', 'Every piece of evidence eliminates someone.'),
      L('逐条排除，最后只会剩一个人。', 'Eliminate one by one. Exactly one person remains.'),
    ],
  };
}

export const GENERATORS = { glyph, colors, cipher, order, switches, morse, grid, math, wires, culprit };

export function generate(type, seed, players, params = {}) {
  return GENERATORS[type](makeRng(seed), Math.max(2, Math.min(6, players)), params);
}
