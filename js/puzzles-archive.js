// Archive puzzles: symbols, punch cards, ciphers, tapes, microfilm, bookshelves and visitor registers.
import { L, I, same, deal, notes, single, names, pickClues, permutations, COLORS, GLYPHS } from './puzzle-kit.js';

const upTo = (list, k) => list.slice(0, k).join(' ');

function glyph(rng, n, { length = 4 }) {
  const set = rng.sample(GLYPHS, length + 4);
  const digits = rng.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], set.length);
  const code = rng.sample(set, length);
  const table = rng.shuffle(set.map((g, i) => ({ g, d: digits[i] })));
  const value = (g) => table.find((r) => r.g === g);
  const answer = code.map((g) => value(g).d);
  const { fragments, at } = deal(rng, [
    single(L('磨损的铭牌', 'Worn plate'), L('开锁顺序，从左到右', 'Unlock sequence, left to right'), [same(code.join('  '))], { k: 'plate', items: code }),
    {
      title: L('符号对照表', 'Symbol key'),
      head: L('符号代表的数字', 'What each symbol stands for'),
      rows: table,
      make: (rows) => ({ lines: rows.map((r) => same(`${r.g}  =  ${r.d}`)), art: { k: 'table', rows: rows.map((r) => [r.g, String(r.d)]) } }),
    },
  ], n);
  const [first, last] = [value(code[0]), value(code.at(-1))];
  return {
    title: L('符号密码锁', 'Glyph Lock'),
    lock: L(`输入 ${length} 位数字。每个符号代表一个数字。`, `Enter ${length} digits. Every symbol stands for one digit.`),
    input: { kind: 'digits', length },
    answer: answer.join(''),
    fragments,
    hints: [
      L('「磨损的铭牌」给出符号的顺序，对照表给出每个符号是几。从左到右，把符号一个一个换成数字。对照表里有几个用不到。', 'The "Worn plate" gives the order of the symbols and the key gives their digits. Go left to right and swap each symbol for its digit. Some entries in the key are not used.'),
      L(`第 1 个符号是 ${first.g}。${at(first).zh}写着 ${first.g} = ${first.d}，所以第 1 位是 ${first.d}。`, `The first symbol is ${first.g}. ${at(first).en} says ${first.g} = ${first.d}, so the first digit is ${first.d}.`),
      L(`前 ${length - 1} 位是 ${upTo(answer, length - 1)}。最后一个符号是 ${last.g}，去${at(last).zh}找它。`, `The first ${length - 1} digits are ${upTo(answer, length - 1)}. The last symbol is ${last.g}: look for it in ${at(last).en}.`),
    ],
  };
}

const RULES = [
  { f: (x, y) => x && y, zh: '两张卡都有洞的格子才亮。', en: 'Light a cell only if both cards have a hole there.' },
  { f: (x, y) => x !== y, zh: '刚好只有一张卡有洞的格子才亮。两张都有洞就不亮。', en: 'Light a cell only if exactly one card has a hole there. Two holes: no light.' },
  { f: (x, y) => x && !y, zh: 'A 卡有洞、B 卡没有洞的格子才亮。', en: 'Light a cell only if card A has a hole and card B does not.' },
];

function punch(rng, n) {
  const cells = [...Array(16).keys()];
  let a;
  let b;
  let rule;
  let lit;
  do {
    a = new Set(rng.sample(cells, 6 + rng.int(3)));
    b = new Set(rng.sample(cells, 6 + rng.int(3)));
    rule = rng.pick(RULES);
    lit = cells.filter((i) => rule.f(a.has(i), b.has(i)));
  } while (lit.length < 3 || lit.length > 8);
  const name = (i) => 'ABCD'[Math.floor(i / 4)] + ((i % 4) + 1);
  const inRow = (set, r) => cells.filter((i) => Math.floor(i / 4) === r && set.has(i));
  const said = (list, lang) => list.map(name).join(' ') || (lang === 'zh' ? '没有' : 'none');
  const card = (id, set) => ({
    title: L(`打孔卡 ${id}`, `Punch card ${id}`),
    head: L('有洞的格子是黑点', 'A black dot is a hole'),
    rows: [0, 1, 2, 3].map((r) => ({ id, r, holes: inRow(set, r) })),
    make: (rows) => {
      const list = [...rows].sort((x, y) => x.r - y.r);
      return { lines: list.map((x) => L(`第 ${'ABCD'[x.r]} 行：${said(x.holes, 'zh')}`, `Row ${'ABCD'[x.r]}: ${said(x.holes, 'en')}`)), art: { k: 'punch', rows: list.map((x) => x.r), holes: list.flatMap((x) => x.holes) } };
    },
  });
  const { fragments } = deal(rng, [card('A', a), card('B', b), single(L('读取规则', 'Reader rule'), null, [L(rule.zh, rule.en)])], n);
  const litSet = new Set(lit);
  const start = [0, 1, 2, 3].find((r) => inRow(litSet, r).length) ?? 0;
  const end = [3, 2, 1, 0].find((r) => r !== start);
  const others = [0, 1, 2, 3].filter((r) => r !== end).flatMap((r) => inRow(litSet, r));
  const R = 'ABCD'[start];
  return {
    title: L('打孔卡读取机', 'Punch Card Reader'),
    lock: L('在 4×4 面板上点亮正确的格子。', 'Light the right cells on the 4×4 panel.'),
    input: { kind: 'punch' },
    answer: cells.map((i) => (litSet.has(i) ? '1' : '0')).join(''),
    solution: L(`点亮 ${lit.map(name).join('、')}`, `Light ${lit.map(name).join(', ')}`),
    fragments,
    hints: [
      L(`规则是：${rule.zh}拿 A 卡和 B 卡的人一行一行地对，用 A1、B3 这样的坐标说。`, `The rule is: ${rule.en} Whoever holds cards A and B: compare them row by row, using coordinates such as A1 or B3.`),
      L(`先对第 ${R} 行：A 卡的洞是 ${said(inRow(a, start), 'zh')}，B 卡的洞是 ${said(inRow(b, start), 'zh')}。照规则，这一行亮 ${said(inRow(litSet, start), 'zh')}。`, `Start with row ${R}: card A has ${said(inRow(a, start), 'en')}, card B has ${said(inRow(b, start), 'en')}. By the rule, light ${said(inRow(litSet, start), 'en')} in this row.`),
      L(`其他三行一共亮 ${said(others, 'zh')}。只剩第 ${'ABCD'[end]} 行要对。`, `The other three rows light ${said(others, 'en')}. Only row ${'ABCD'[end]} is left to compare.`),
    ],
  };
}

const WORDS = ['ECHO', 'ORBIT', 'ALIBI', 'VAULT', 'SIGNAL', 'WITNESS', 'MEMORY', 'ESCAPE', 'PRISM', 'LANTERN', 'MIRROR', 'COMET'];
const shiftWord = (w, s) => [...w].map((ch) => String.fromCharCode(((ch.charCodeAt(0) - 65 + s + 26) % 26) + 65)).join('');

function cipher(rng, n, { words = WORDS }) {
  const word = rng.pick(words);
  const shift = 1 + rng.int(6);
  const y = 2 + rng.int(7);
  const x = shift + y;
  const enc = shiftWord(word, shift);
  const half = Math.ceil(enc.length / 2);
  const facts = [
    { l: L('移动格数 = 甲 − 乙', 'Shift = X − Y') },
    { l: L(`甲 = ${x}`, `X = ${x}`) },
    { l: L(`乙 = ${y}`, `Y = ${y}`) },
  ];
  const { fragments } = deal(rng, [
    {
      title: L('加密电文', 'Encrypted message'),
      head: L('每个字母都往后移了同样的格数', 'Every letter was moved forward by the same number of steps'),
      rows: [{ from: 0, text: enc.slice(0, half) }, { from: half, text: enc.slice(half) }],
      make: (rows) => {
        const text = rows.map((r) => r.text).join('');
        const part = rows.length > 1 ? null : rows[0].from ? L('这是后半段', 'This is the second half') : L('这是前半段', 'This is the first half');
        return { lines: [part ? L(`${part.zh}：${text}`, `${part.en}: ${text}`) : same(text)], art: { k: 'tiles', text, note: part } };
      },
    },
    { title: L('撕碎的便条', 'Torn note'), head: null, rows: facts, make: (rows) => ({ lines: rows.map((r) => r.l), art: { k: 'big', rows: rows.map((r) => r.l) } }) },
    single(L('字母表', 'Alphabet strip'), null, [L('A B C D E F G H I J K L M N O P Q R S T U V W X Y Z\n解密时往前退。A 的前面是 Z。', 'A B C D E F G H I J K L M N O P Q R S T U V W X Y Z\nTo decode, step back. Before A comes Z.')], { k: 'alphabet', note: L('解密时把字母往前退。A 的前面是 Z。', 'To decode, step letters back. Before A comes Z.') }),
  ], n);
  return {
    title: L('密语终端', 'Cipher Terminal'),
    lock: L(`输入解开的 ${word.length} 个英文字母。`, `Enter the decoded ${word.length}-letter word.`),
    input: { kind: 'letters', length: word.length },
    answer: word,
    fragments,
    hints: [
      L('先算移动格数：甲 − 乙，两个数字在「撕碎的便条」里。再把密文的每个字母沿字母表往前退那么多格。', 'First work out the shift: X − Y, both on the "Torn note". Then step every letter of the message back through the alphabet by that many.'),
      L(`甲 = ${x}，乙 = ${y}，所以移动 ${x} − ${y} = ${shift} 格。第 1 个字母 ${enc[0]} 往前退 ${shift} 格是 ${word[0]}。`, `X = ${x} and Y = ${y}, so the shift is ${x} − ${y} = ${shift}. The first letter ${enc[0]} stepped back ${shift} is ${word[0]}.`),
      L(`前面的字母是 ${upTo([...word], word.length - 1)}。最后一个密文字母是 ${enc.at(-1)}，再往前退 ${shift} 格。`, `The letters so far are ${upTo([...word], word.length - 1)}. The last cipher letter is ${enc.at(-1)}: step it back ${shift}.`),
    ],
  };
}

function order(rng, n, { items, title, lock, head = null }) {
  const truth = rng.shuffle(items);
  const pos = (p, x) => p.indexOf(x);
  const end = items.length - 1;
  const pool = [];
  for (const a of items) {
    const i = pos(truth, a);
    for (const b of items) {
      const j = pos(truth, b);
      if (a === b) continue;
      if (i < j) pool.push({ test: (p) => pos(p, a) < pos(p, b), l: L(`「${a.zh}」在「${b.zh}」之前。`, `"${a.en}" comes before "${b.en}".`) });
      if (i + 1 === j) pool.push({ test: (p) => pos(p, a) + 1 === pos(p, b), l: L(`「${a.zh}」紧接着就是「${b.zh}」。`, `"${b.en}" comes right after "${a.en}".`) });
      if (Math.abs(i - j) > 1 && a.id < b.id) pool.push({ test: (p) => Math.abs(pos(p, a) - pos(p, b)) > 1, l: L(`「${a.zh}」和「${b.zh}」不相邻。`, `"${a.en}" and "${b.en}" are not next to each other.`) });
    }
    if (i !== 0) pool.push({ test: (p) => pos(p, a) !== 0, l: L(`「${a.zh}」不是第一个。`, `"${a.en}" is not first.`) });
    if (i !== end) pool.push({ test: (p) => pos(p, a) !== end, l: L(`「${a.zh}」不是最后一个。`, `"${a.en}" is not last.`) });
  }
  const all = permutations(items);
  const clues = pickClues(rng, all, pool, Math.max(3, n));
  const { fragments } = deal(rng, [notes(L('标签碎片', 'Label scrap'), clues, head)], n);
  const known = truth.slice(0, end - 1);
  return {
    title,
    lock,
    input: { kind: 'order', items: rng.shuffle(items) },
    answer: truth.map((x) => x.id).join(','),
    solution: L(truth.map((x) => x.zh).join(' → '), truth.map((x) => x.en).join(' → ')),
    solver: { all, clues },
    fragments,
    hints: [
      L(`一共有 ${clues.length} 条线索，全部念出来写进笔记。先找第一个：凡是“在别人之后”或“不是第一个”的都不可能。`, `There are ${clues.length} clues. Read them all into the notes. Find the first one: anything that comes after something else, or is "not first", is out.`),
      L(`第一个是「${truth[0].zh}」，最后一个是「${truth[end].zh}」。`, `The first is "${truth[0].en}" and the last is "${truth[end].en}".`),
      L(`从头开始是：${known.map((x) => x.zh).join(' → ')}。剩下两个，用还没用过的线索决定先后。`, `From the start: ${known.map((x) => x.en).join(' → ')}. Two are left: use the clues you have not used yet.`),
    ],
  };
}

function grid(rng, n, { words = ['EXIT', 'DOOR', 'MOON', 'CLUE', 'NOVA', 'GATE', 'ROOM', 'TRUTH'] }) {
  const word = rng.pick(words);
  const cells = Array.from({ length: 25 }, () => String.fromCharCode(65 + rng.int(26)));
  const spots = rng.sample([...Array(25).keys()], word.length);
  [...word].forEach((c, i) => { cells[spots[i]] = c; });
  const name = (i) => 'ABCDE'[Math.floor(i / 5)] + ((i % 5) + 1);
  const rows = [0, 1, 2, 3, 4].map((r) => ({ r, cells: cells.slice(r * 5, r * 5 + 5) }));
  const { fragments, at } = deal(rng, [
    single(L('借阅单', 'Request slip'), L('按顺序读这些格子。字母是行，数字是列。', 'Read these cells in order. The letter is the row, the number is the column.'), [same(spots.map(name).join('  →  '))], { k: 'tiles', list: spots.map(name) }),
    {
      title: L('微缩胶片', 'Microfilm'),
      head: null,
      rows,
      make: (part) => {
        const list = [...part].sort((a, b) => a.r - b.r);
        return { lines: [same('     1  2  3  4  5'), ...list.map((x) => same(`${'ABCDE'[x.r]} │ ${x.cells.join('  ')}`))], art: { k: 'board', rows: list.map((x) => ({ r: 'ABCDE'[x.r], cells: x.cells })) } };
      },
    },
  ], n);
  const where = (i) => at(rows[Math.floor(i / 5)]);
  const first = spots[0];
  const last = spots.at(-1);
  return {
    title: L('微缩胶片柜', 'Microfilm Cabinet'),
    lock: L(`输入胶片上找到的 ${word.length} 个字母。`, `Enter the ${word.length} letters you find on the film.`),
    input: { kind: 'letters', length: word.length },
    answer: word,
    fragments,
    hints: [
      L('「借阅单」写着要看哪几格，胶片上有字母。B3 就是 B 行第 3 列。一格一格报给拿着那一行的人。', 'The "Request slip" says which cells to read; the letters are on the film. B3 means row B, column 3. Call each cell to whoever holds that row.'),
      L(`第 1 格是 ${name(first)}：在${where(first).zh}里找 ${name(first)[0]} 行、第 ${name(first)[1]} 列，字母是 ${word[0]}。`, `The first cell is ${name(first)}: in ${where(first).en}, row ${name(first)[0]}, column ${name(first)[1]}. The letter is ${word[0]}.`),
      L(`前面的字母是 ${upTo([...word], word.length - 1)}。最后一格是 ${name(last)}，在${where(last).zh}里。`, `The letters so far are ${upTo([...word], word.length - 1)}. The last cell is ${name(last)}, in ${where(last).en}.`),
    ],
  };
}

// ---- shelf: one side sees the books, the other knows the way ----
const LEVEL = [L('上层', 'top shelf'), L('中层', 'middle shelf'), L('下层', 'bottom shelf')];
const nth = (i) => ['first', 'second', 'third', 'fourth', 'fifth', 'sixth'][i];

function shelf(rng, n) {
  const width = 6;
  const start = { r: rng.int(3), c: rng.int(width) };
  const unique = rng.pick(COLORS);
  const rest = COLORS.filter((c) => c !== unique);
  const codes = rng.sample([...Array(900).keys()], 3 * width).map((x) => String(x + 100));
  const books = [0, 1, 2].map((r) => ({ r, books: Array.from({ length: width }, (_, c) => ({ color: (r === start.r && c === start.c ? unique : rng.pick(rest)).id, code: codes[r * width + c], tall: rng.int(4) })) }));
  const color = (id) => COLORS.find((c) => c.id === id);
  let path;
  do {
    path = [start];
    for (let k = 0; k < 3; k++) {
      const { r, c } = path.at(-1);
      path.push(k % 2 ? { r: rng.pick([0, 1, 2].filter((x) => x !== r)), c } : { r, c: rng.pick([...Array(width).keys()].filter((x) => x !== c && Math.abs(x - c) < 4)) });
    }
  } while (new Set(path.map((p) => `${p.r},${p.c}`)).size < 4);
  const move = (a, b) => {
    if (a.r !== b.r) return L(`${b.r < a.r ? '往上' : '往下'} ${Math.abs(a.r - b.r)} 层，拿同一列的那本`, `Go ${b.r < a.r ? 'up' : 'down'} ${Math.abs(a.r - b.r)} ${Math.abs(a.r - b.r) > 1 ? 'shelves' : 'shelf'}, same column`);
    return L(`往${b.c < a.c ? '左' : '右'}数 ${Math.abs(a.c - b.c)} 本`, `Count ${Math.abs(a.c - b.c)} to the ${b.c < a.c ? 'left' : 'right'}`);
  };
  const steps = [
    L(`从整个书架上唯一的${unique.zh}色书开始`, `Start at the only ${unique.en.toLowerCase()} book on the whole case`),
    ...path.slice(1).map((p, i) => move(path[i], p)),
  ].map((l, i) => ({ l: L(`第 ${i + 1} 步：${l.zh}。`, `Step ${i + 1}: ${l.en}.`) }));
  const { fragments } = deal(rng, [
    {
      title: L('书架照片', 'Shelf photo'),
      head: null,
      rows: books,
      weight: 0.9,
      make: (part) => {
        const list = [...part].sort((a, b) => a.r - b.r);
        return { lines: list.map((x) => L(`${LEVEL[x.r].zh}，从左到右：${x.books.map((b) => `${color(b.color).zh} ${b.code}`).join('、')}`, `${LEVEL[x.r].en}, left to right: ${x.books.map((b) => `${color(b.color).en.toLowerCase()} ${b.code}`).join(', ')}`)), art: { k: 'shelf', shelves: list } };
      },
    },
    notes(L('管理员的字条', 'Librarian\'s note'), steps, L('照步骤找到那一本书', 'Follow the steps to the right book')),
  ], n);
  const book = (p) => books[p.r].books[p.c];
  const say = (p) => L(`${LEVEL[p.r].zh}左起第 ${p.c + 1} 本（${color(book(p).color).zh}色，${book(p).code}）`, `the ${nth(p.c)} book from the left on the ${LEVEL[p.r].en} (${color(book(p).color).en.toLowerCase()}, ${book(p).code})`);
  return {
    title: L('书架后的暗门', 'The Door Behind the Shelf'),
    lock: L('输入那本书书脊上的 3 位编号。', 'Enter the 3-digit number on the spine of the right book.'),
    input: { kind: 'digits', length: 3 },
    answer: book(path[3]).code,
    fragments,
    hints: [
      L('有照片的人看着书架，有字条的人一步一步念。每一步都从上一步的那本书继续。', 'Whoever has the photo looks at the shelf while the others read out the steps. Each step goes on from the book before.'),
      L(`第 1 步：唯一的${unique.zh}色书是${say(path[0]).zh}。第 2 步走到${say(path[1]).zh}。`, `Step 1: the only ${unique.en.toLowerCase()} book is ${say(path[0]).en}. Step 2 takes you to ${say(path[1]).en}.`),
      L(`第 3 步走到${say(path[2]).zh}。只差最后一步：${move(path[2], path[3]).zh}。`, `Step 3 takes you to ${say(path[2]).en}. One step left: ${move(path[2], path[3]).en.toLowerCase()}.`),
    ],
  };
}

// ---- register: who was there every time it happened? ----
const STAFF = [I('lin', '林助理', 'Lin'), I('wu', '吴管理员', 'Wu'), I('he', '何技师', 'He'), I('su', '苏抄写员', 'Su'), I('luo', '罗保安', 'Luo'), I('bai', '白实习生', 'Bai'), I('tang', '唐修复师', 'Tang'), I('fang', '方夜班员', 'Fang')];

function register(rng, n, { people = STAFF, title, lock }) {
  const staff = rng.sample(people, 7);
  const [guilty, ...others] = staff;
  const days = rng.sample([...Array(27).keys()].map((x) => x + 1), 5).sort((a, b) => a - b);
  const hot = new Set(rng.sample(days, 3));
  // each innocent gives themselves away on at least one day; every page is needed for someone
  const slip = rng.shuffle([...days, rng.pick(days)]);
  const came = new Map([[guilty, new Set(hot)], ...others.map((p, i) => [p, new Set(days.filter((d) => (d === slip[i] ? !hot.has(d) : rng.next() < 0.25 ? !hot.has(d) : hot.has(d))))])]);
  const pages = days.map((d) => ({ d, who: rng.shuffle(staff.filter((p) => came.get(p).has(d))) }));
  const hotDays = days.filter((d) => hot.has(d));
  const coldDays = days.filter((d) => !hot.has(d));
  const dz = (list) => list.map((d) => `${d} 日`).join('、');
  const de = (list) => list.map((d) => `the ${d}${d % 10 === 1 && d !== 11 ? 'st' : d % 10 === 2 && d !== 12 ? 'nd' : d % 10 === 3 && d !== 13 ? 'rd' : 'th'}`).join(', ');
  const fits = (list) => staff.filter((p) => list.every((d) => came.get(p).has(d) === hot.has(d)));
  const { fragments } = deal(rng, [
    {
      title: L('访客登记簿', 'Visitor register'),
      head: L('当天来过的人', 'Who was in on that day'),
      rows: pages,
      make: (rows) => {
        const list = [...rows].sort((a, b) => a.d - b.d);
        return { lines: list.map((r) => L(`${r.d} 日：${names(r.who).zh || '没有人'}`, `The ${de([r.d]).slice(4)}: ${names(r.who).en || 'nobody'}`)), art: { k: 'cards', look: 'register', rows: list.map((r) => ({ top: L(`${r.d} 日`, `Day ${r.d}`), items: r.who })) } };
      },
    },
    single(L('管理员的备忘', 'Archivist\'s memo'), null, [
      L(`磁带在这几天被人动过：${dz(hotDays)}。`, `The tapes were moved on ${de(hotDays)}.`),
      L(`这几天没有人动过：${dz(coldDays)}。`, `Nobody touched them on ${de(coldDays)}.`),
      L('只要那个人在，磁带就会被动。', 'Whenever that person was in, the tapes moved.'),
    ]),
  ], n);
  const two = fits(hotDays.slice(0, 2));
  const three = fits(hotDays);
  return {
    title: title || L('访客登记簿', 'The Visitor Register'),
    lock: lock || L('是谁一直在动那些磁带？', 'Who keeps moving the tapes?'),
    input: { kind: 'choice', options: rng.shuffle(staff) },
    answer: guilty.id,
    solution: L(guilty.zh, guilty.en),
    fragments,
    hints: [
      L(`要找的人：磁带被动的日子（${dz(hotDays)}）他都在，没被动的日子（${dz(coldDays)}）他都不在。一天一天对名单。`, `You want the person who was in on every day the tapes moved (${de(hotDays)}) and out on every other day (${de(coldDays)}). Go through the lists day by day.`),
      L(`${dz(hotDays.slice(0, 2))}两天都来过的只有：${names(two).zh}。其他人可以划掉。`, `Only these were in on both ${de(hotDays.slice(0, 2))}: ${names(two).en}. Cross out everyone else.`),
      three.length > 1
        ? L(`三个日子都来过的是：${names(three).zh}。再看 ${dz(coldDays)}：那两天来过的人不是他。`, `In on all three days: ${names(three).en}. Now check ${de(coldDays)}: anyone who was in then is innocent.`)
        : L(`剩下 ${names(two).zh}。最后看 ${dz(hotDays.slice(2))}：这一天也在的就是他。`, `Left: ${names(two).en}. Now check ${de(hotDays.slice(2))}: whoever was also in on that day is the one.`),
    ],
  };
}

export const ARCHIVE = { glyph, punch, cipher, order, grid, shelf, register };
