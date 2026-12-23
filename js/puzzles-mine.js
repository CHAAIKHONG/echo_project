// Mine puzzles: minerals, weights, rock layers, ore carts, tunnels, bell signals and gemstones.
// The mineral properties (Mohs hardness, streak, lustre, magnetism) are the real ones.
import { L, I, same, deal, notes, single, pickClues, permutations } from './puzzle-kit.js';

const STREAK = {
  white: L('白色', 'white'), black: L('黑色', 'black'), rust: L('红褐色', 'red-brown'), gold: L('金黄色', 'golden yellow'),
  lead: L('铅灰色', 'lead grey'), green: L('浅绿色', 'light green'), dark: L('墨绿色', 'greenish black'), blue: L('浅蓝色', 'light blue'),
};
const SHINE = { metal: L('像金属', 'metallic'), glass: L('像玻璃', 'glassy'), dull: L('没有光泽', 'dull') };
export const MINERALS = [
  { ...I('quartz', '石英', 'Quartz'), hard: 7, streak: 'white', shine: 'glass', magnet: false, color: '#e6e4ee' },
  { ...I('pyrite', '黄铁矿', 'Pyrite'), hard: 6.5, streak: 'dark', shine: 'metal', magnet: false, color: '#d8b75a' },
  { ...I('magnetite', '磁铁矿', 'Magnetite'), hard: 6, streak: 'black', shine: 'metal', magnet: true, color: '#3b3d44' },
  { ...I('hematite', '赤铁矿', 'Hematite'), hard: 5.5, streak: 'rust', shine: 'metal', magnet: false, color: '#7d3b34' },
  { ...I('gold', '自然金', 'Native gold'), hard: 2.5, streak: 'gold', shine: 'metal', magnet: false, color: '#f2c230' },
  { ...I('galena', '方铅矿', 'Galena'), hard: 2.5, streak: 'lead', shine: 'metal', magnet: false, color: '#8f98a6' },
  { ...I('malachite', '孔雀石', 'Malachite'), hard: 4, streak: 'green', shine: 'dull', magnet: false, color: '#2f9c6a' },
  { ...I('azurite', '蓝铜矿', 'Azurite'), hard: 3.5, streak: 'blue', shine: 'glass', magnet: false, color: '#3461c4' },
  { ...I('fluorite', '萤石', 'Fluorite'), hard: 4, streak: 'white', shine: 'glass', magnet: false, color: '#9a6fd0' },
  { ...I('calcite', '方解石', 'Calcite'), hard: 3, streak: 'white', shine: 'glass', magnet: false, color: '#f0dcc0' },
  { ...I('talc', '滑石', 'Talc'), hard: 1, streak: 'white', shine: 'dull', magnet: false, color: '#cfd8cb' },
];
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const yes = L('吸得住磁铁', 'a magnet sticks');
const no = L('吸不住磁铁', 'a magnet does not stick');

function ore(rng, n) {
  const guide = rng.sample(MINERALS, 8);
  const samples = [];
  for (const m of rng.shuffle(guide)) {
    if (samples.length === 3) break;
    const low = Math.ceil(m.hard) - 1;
    const high = Math.floor(m.hard) + 1;
    const pool = [
      { k: 'streak', v: m.streak, test: (x) => x.streak === m.streak, l: L(`条痕是${STREAK[m.streak].zh}`, `the streak is ${STREAK[m.streak].en}`) },
      { k: 'hard', v: [low, high], test: (x) => x.hard > low && x.hard < high, l: L(`硬度在 ${low} 和 ${high} 之间`, `the hardness is between ${low} and ${high}`) },
      { k: 'shine', v: m.shine, test: (x) => x.shine === m.shine, l: L(m.shine === 'dull' ? '表面没有光泽' : `表面${SHINE[m.shine].zh}`, `the surface is ${SHINE[m.shine].en}`) },
      { k: 'magnet', v: m.magnet, test: (x) => x.magnet === m.magnet, l: m.magnet ? yes : no },
    ];
    const tests = pickClues(rng, guide, pool, 2);
    if (tests) samples.push({ id: 'ABC'[samples.length], m, tests });
  }
  if (samples.length < 3) return ore(rng, n);
  const { fragments, at } = deal(rng, [
    {
      title: L('化验结果', 'Lab results'),
      head: L('条痕：把矿石在白瓷板上划一下留下的颜色', 'Streak: the colour it leaves when rubbed on white porcelain'),
      rows: samples,
      make: (rows) => ({ lines: rows.map((r) => L(`样本 ${r.id}：${r.tests.map((c) => c.l.zh).join('，')}`, `Sample ${r.id}: ${r.tests.map((c) => c.l.en).join(', ')}`)), art: { k: 'samples', rows: rows.map((r) => ({ id: r.id, tests: r.tests.map(({ k, v, l }) => ({ k, v, l })) })) } }),
    },
    {
      title: L('矿物图鉴', 'Mineral guide'),
      head: L('硬度 1 最软，10 最硬', 'Hardness 1 is softest, 10 is hardest'),
      rows: guide,
      make: (rows) => ({
        lines: rows.map((m) => L(`${m.zh}：硬度 ${m.hard}，条痕${STREAK[m.streak].zh}，${SHINE[m.shine].zh}，${m.magnet ? yes.zh : no.zh}`, `${m.en}: hardness ${m.hard}, streak ${STREAK[m.streak].en}, ${SHINE[m.shine].en}, ${m.magnet ? yes.en : no.en}`)),
        art: { k: 'minerals', rows: rows.map((m) => ({ ...m, streak: { id: m.streak, ...STREAK[m.streak] }, shine: SHINE[m.shine], pull: m.magnet ? yes : no })) },
      }),
    },
  ], n);
  const [a, b, c] = samples;
  const tell = (s, zh) => (zh ? s.tests.map((x) => x.l.zh).join('，') : s.tests.map((x) => x.l.en).join(', '));
  return {
    title: L('矿石化验台', 'Assay Bench'),
    lock: L('样本 A、B、C 各是什么矿石？', 'Which minerals are samples A, B and C?'),
    input: { kind: 'pick', rows: samples.map((s) => L(`样本 ${s.id}`, `Sample ${s.id}`)), options: guide.map(({ id, zh, en, color }) => ({ id, zh, en, color })) },
    answer: samples.map((s) => s.m.id).join(','),
    solution: L(samples.map((s) => `${s.id} = ${s.m.zh}`).join('，'), samples.map((s) => `${s.id} = ${s.m.en}`).join(', ')),
    fragments,
    hints: [
      L('「化验结果」写着每个样本的特点，「矿物图鉴」写着每种矿石的特点。一个样本一个样本对，几样特点都要符合才算。', 'The "Lab results" describe each sample, the "Mineral guide" describes each mineral. Match them one sample at a time. Every property has to fit.'),
      L(`样本 A：${tell(a, true)}。图鉴里只有${a.m.zh}都符合（在${at(a.m).zh}）。`, `Sample A: ${tell(a)}. Only ${a.m.en} fits all of it (${at(a.m).en}).`),
      L(`A 是${a.m.zh}，B 是${b.m.zh}。样本 C：${tell(c, true)}。它在${at(c.m).zh}里。`, `A is ${a.m.en}, B is ${b.m.en}. Sample C: ${tell(c)}. It is in ${at(c.m).en}.`),
    ],
  };
}

// ---- scale: balances give one weight after the other ----
const ORES = [I('coal', '煤块', 'coal'), I('iron', '铁块', 'iron'), I('copper', '铜块', 'copper'), I('silver', '银块', 'silver'), I('gold', '金块', 'gold')];

function scale(rng, n) {
  const missing = rng.pick(ORES.slice(1, 4));
  const ores = ORES.filter((o) => o !== missing);
  let w;
  let bal;
  let wagons;
  let total;
  do {
    w = [1 + rng.int(3)];
    bal = [{ left: ores[0], right: [], kg: w[0] }];
    for (let i = 1; i < 4; i++) {
      const j = i - 1 - (i > 1 ? rng.int(2) : 0);
      const times = 1 + rng.int(2);
      const kg = rng.int(4);
      w.push(w[j] * times + kg);
      bal.push({ left: ores[i], right: [{ ore: ores[j], count: times }], kg });
    }
    const load = rng.shuffle(ores).map((o) => ({ ore: o, count: 1 + rng.int(3) }));
    wagons = [load.slice(0, 2), load.slice(2)];
    total = load.reduce((sum, x) => sum + x.count * w[ores.indexOf(x.ore)], 0);
  } while (w.some((x, i) => i && x <= w[i - 1]) || w[3] > 15 || total < 20 || total > 99);
  const side = (b, zh) => [...b.right.map((x) => (zh ? `${x.count} 个${x.ore.zh}` : `${x.count} ${x.ore.en}`)), b.kg ? (zh ? `${b.kg} 公斤砝码` : `${b.kg} kg`) : null].filter(Boolean).join(' + ');
  const load = (x, zh) => x.map((y) => (zh ? `${y.count} 个${y.ore.zh}` : `${y.count} ${y.ore.en}`)).join(' + ');
  const { fragments } = deal(rng, [{
    title: L('过磅记录', 'Weighing record'),
    head: null,
    rows: [...wagons.map((x, i) => ({ wagon: i + 1, x })), ...rng.shuffle(bal).map((b) => ({ b }))],
    make: (rows) => ({
      lines: rows.map((r) => (r.b ? L(`天平平衡：1 个${r.b.left.zh} = ${side(r.b, true)}`, `Balanced: 1 ${r.b.left.en} = ${side(r.b)}`) : L(`第 ${r.wagon} 节矿车：${load(r.x, true)}`, `Wagon ${r.wagon}: ${load(r.x)}`))),
      art: { k: 'scales', rows: rows.map((r) => (r.b ? { left: r.b.left.id, right: r.b.right.map((x) => ({ ore: x.ore.id, count: x.count })), kg: r.b.kg } : { wagon: r.wagon, load: r.x.map((y) => ({ ore: y.ore.id, count: y.count })) })) },
    }),
  }], n);
  const kg = (o) => w[ores.indexOf(o)];
  const sum = (x) => x.reduce((s, y) => s + y.count * kg(y.ore), 0);
  const all = L(ores.map((o, i) => `${o.zh} ${w[i]}`).join('、'), ores.map((o, i) => `${o.en} ${w[i]}`).join(', '));
  return {
    title: L('矿车地磅', 'Wagon Scale'),
    lock: L('两节矿车的矿石一共多少公斤？输入 2 位数。', 'How many kilograms of ore are in the two wagons together? Enter 2 digits.'),
    input: { kind: 'digits', length: 2 },
    answer: String(total),
    solution: L(`${total} 公斤`, `${total} kg`),
    fragments,
    hints: [
      L(`先从只放着砝码的那台天平开始，它直接告诉你${ores[0].zh}多重。再用它算出下一种，一种接一种。最后把两节矿车的矿石加起来。`, `Start with the balance that has only a weight on one side: it gives you the weight of ${ores[0].en}. Use it for the next ore, and so on. Then add up both wagons.`),
      L(`${ores[0].zh} = ${w[0]} 公斤。${ores[1].zh} = ${side(bal[1], true)} = ${w[1]} 公斤。`, `${cap(ores[0].en)} = ${w[0]} kg. ${cap(ores[1].en)} = ${side(bal[1])} = ${w[1]} kg.`),
      L(`每种的重量：${all.zh}。第 1 节矿车是 ${sum(wagons[0])} 公斤，第 2 节是 ${load(wagons[1], true)}。`, `The weights: ${all.en}. Wagon 1 is ${sum(wagons[0])} kg; wagon 2 holds ${load(wagons[1])}.`),
    ],
  };
}

// ---- strata: how deep is the seam? ----
export const ROCKS = [I('soil', '表土', 'topsoil'), I('sand', '砂岩', 'sandstone'), I('shale', '页岩', 'shale'), I('lime', '石灰岩', 'limestone'), I('coal', '煤层', 'coal'), I('basalt', '玄武岩', 'basalt'), I('granite', '花岗岩', 'granite')];
const TREASURE = [L('银矿脉', 'silver vein'), L('金矿脉', 'gold vein'), L('蓝铜矿', 'azurite pocket'), L('水晶洞', 'crystal cave')];

function strata(rng, n) {
  const column = [ROCKS[0], ...rng.sample(ROCKS.slice(1), 5)];
  const thick = column.map(() => 3 + rng.int(12));
  const target = 3 + rng.int(2);
  const into = 1 + rng.int(thick[target] - 1);
  const above = thick.slice(0, target).reduce((a, b) => a + b, 0);
  const goal = rng.pick(TREASURE);
  const table = rng.shuffle(column.map((rock, i) => ({ rock, m: thick[i] })));
  const { fragments } = deal(rng, [
    single(L('岩芯照片', 'Drill core photo'), L('地层从上到下，没有照比例画', 'Rock layers from top to bottom, not to scale'), [L(column.map((r) => r.zh).join(' → '), column.map((r) => r.en).join(' → '))], { k: 'strata', layers: column.map(({ id, zh, en }) => ({ id, zh, en })) }),
    { title: L('厚度表', 'Thickness table'), head: L('每一层有多厚（米）', 'How thick each layer is (metres)'), rows: table, make: (rows) => ({ lines: rows.map((r) => L(`${r.rock.zh}：${r.m} 米`, `${r.rock.en}: ${r.m} m`)), art: { k: 'layers', rows: rows.map((r) => ({ id: r.rock.id, zh: r.rock.zh, en: r.rock.en, m: r.m })) } }) },
    single(L('勘探员的笔记', 'Prospector\'s note'), null, [L(`${goal.zh}在${column[target].zh}里面：钻到这一层的顶部以后，再往下 ${into} 米。`, `The ${goal.en} is inside the ${column[target].en}: drill to the top of that layer, then ${into} m further.`)]),
  ], n);
  const list = column.slice(0, target);
  return {
    title: L('深井钻机', 'Core Drill'),
    lock: L(`把钻头降到${goal.zh}的深度。`, `Lower the drill to the depth of the ${goal.en}.`),
    input: { kind: 'drill', max: 99 },
    answer: String(above + into),
    solution: L(`${above + into} 米`, `${above + into} m`),
    fragments,
    hints: [
      L(`要找的是${column[target].zh}。先看「岩芯照片」，它上面有哪几层；再查「厚度表」，把那几层的厚度加起来，最后加上笔记里多钻的米数。下面的层不用管。`, `You are looking for the ${column[target].en}. The "Drill core photo" shows which layers lie above it; add up their thickness from the table, then add the extra metres from the note. Ignore the layers below.`),
      L(`${column[target].zh}上面有 ${target} 层：${list.map((r) => r.zh).join('、')}。前两层是 ${thick[0]} + ${thick[1]} = ${thick[0] + thick[1]} 米。`, `There are ${target} layers above the ${column[target].en}: ${list.map((r) => r.en).join(', ')}. The first two are ${thick[0]} + ${thick[1]} = ${thick[0] + thick[1]} m.`),
      L(`上面几层一共 ${thick.slice(0, target).join(' + ')} = ${above} 米。再加上笔记里的 ${into} 米。`, `The layers above add up to ${thick.slice(0, target).join(' + ')} = ${above} m. Add the ${into} m from the note.`),
    ],
  };
}

// ---- junction: where does this cart go? ----
function junction(rng, n) {
  const cargo = rng.pick(MINERALS.filter((m) => ['pyrite', 'magnetite', 'hematite', 'galena', 'gold'].includes(m.id)));
  const weight = 100 + 10 * rng.int(60);
  const size = 4 + rng.int(20);
  const wet = rng.next() < 0.5;
  const facts = [
    { l: L(`货物：${cargo.zh}`, `Cargo: ${cargo.en}`), tag: L('货物', 'Cargo'), v: L(cargo.zh, cargo.en), id: cargo.id },
    { l: L(`磁铁测试：${cargo.magnet ? yes.zh : no.zh}`, `Magnet test: ${cargo.magnet ? yes.en : no.en}`), tag: L('磁铁测试', 'Magnet test'), v: cargo.magnet ? yes : no },
    { l: L(`重量：${weight} 公斤`, `Weight: ${weight} kg`), tag: L('重量', 'Weight'), v: L(`${weight} 公斤`, `${weight} kg`) },
    { l: L(`最大的石块：${size} 厘米`, `Largest lump: ${size} cm`), tag: L('最大的石块', 'Largest lump'), v: L(`${size} 厘米`, `${size} cm`) },
    { l: L(`湿度：${wet ? '湿的' : '干的'}`, `Moisture: ${wet ? 'wet' : 'dry'}`), tag: L('湿度', 'Moisture'), v: wet ? L('湿的', 'wet') : L('干的', 'dry') },
  ];
  const near = (v, step) => v + (rng.next() < 0.5 ? -1 : 1) * step * (1 + rng.int(4)) + (step > 1 ? 5 : 0.5);
  const kg = near(weight, 10);
  const cm = Math.max(2.5, near(size, 1));
  const tests = rng.shuffle([
    { ok: cargo.magnet, l: L('吸得住磁铁', 'a magnet sticks to the ore'), why: facts[1] },
    { ok: weight > kg, l: L(`超过 ${kg} 公斤`, `the load is over ${kg} kg`), why: facts[2] },
    { ok: size > cm, l: L(`石块大过 ${cm} 厘米`, `the lumps are bigger than ${cm} cm`), why: facts[3] },
    { ok: wet, l: L('矿石是湿的', 'the ore is wet'), why: facts[4] },
  ]).map((x) => ({ ...x, left: rng.next() < 0.5 }));
  const odd = rng.int(4);
  const way = tests.map((x) => x.ok === x.left); // true: the cart has to go left
  const lever = way.map((x, i) => (i === odd ? !x : x));
  const zh = (x) => (x ? '左' : '右');
  const en = (x) => (x ? 'left' : 'right');
  const rules = [
    ...tests.map((x, i) => ({ l: L(`${i + 1} 号道岔：${x.l.zh}就走${zh(x.left)}边，不然走${zh(!x.left)}边。`, `Junction ${i + 1}: if ${x.l.en}, go ${en(x.left)}. If not, go ${en(!x.left)}.`) })),
    { l: L(`注意！${odd + 1} 号扳手装反了：想走左边，要扳右。`, `Careful! Lever ${odd + 1} is wired backwards: to go left, push it right.`) },
  ];
  const { fragments } = deal(rng, [
    { title: L('矿车货单', 'Cart ticket'), head: null, rows: facts, max: 3, weight: 0.6, make: (rows) => ({ lines: rows.map((f) => f.l), art: { k: 'ticket', rows: rows.map((f) => ({ tag: f.tag, v: f.v })) } }) },
    notes(L('道岔规则', 'Junction rules'), rules),
  ], n);
  const step = (i, l) => {
    const x = tests[i];
    if (l === 'zh') return `${i + 1} 号：货单写着“${x.why.v.zh}”，${x.ok ? '符合' : '不符合'}“${x.l.zh}”，所以走${zh(way[i])}边${i === odd ? `；可是扳手装反了，要扳${zh(lever[i])}` : ''}`;
    return `junction ${i + 1}: the ticket says "${x.why.v.en}", so "${x.l.en}" is ${x.ok ? 'true' : 'not true'}. Go ${en(way[i])}${i === odd ? `, but the lever is backwards: push it ${en(lever[i])}` : ''}`;
  };
  return {
    title: L('矿车道岔', 'Cart Junctions'),
    lock: L('把四个扳手扳到正确的方向，让矿车到达冶炼厂。', 'Set the four levers so that the cart reaches the smelter.'),
    input: { kind: 'track', length: 4 },
    answer: lever.map((x) => (x ? 'L' : 'R')).join(''),
    solution: L(lever.map((x, i) => `${i + 1} 号扳${zh(x)}`).join('，'), lever.map((x, i) => `lever ${i + 1} ${en(x)}`).join(', ')),
    fragments,
    hints: [
      L(`一个道岔一个道岔问：拿规则的人念条件，拿货单的人回答“是”或“不是”。最后别忘了 ${odd + 1} 号扳手是反的。`, `Take the junctions one at a time: read out the condition, and whoever has the cart ticket answers yes or no. And remember that lever ${odd + 1} is backwards.`),
      L(`${step(0, 'zh')}。`, `${cap(step(0, 'en'))}.`),
      L(`前三个：${[0, 1, 2].map((i) => step(i, 'zh')).join('。')}。只剩 4 号。`, `The first three: ${[0, 1, 2].map((i) => cap(step(i, 'en'))).join('. ')}. Only junction 4 is left.`),
    ],
  };
}

// ---- maze: one side sees the walls, the other enters the route ----
const STEP = { U: [-1, 0], D: [1, 0], L: [0, -1], R: [0, 1] };
const ARROW = { U: '↑', D: '↓', L: '←', R: '→' };

/** Digs a maze in which there is exactly one way between any two cells. */
function dig(rng, size) {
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
  return (from, to) => open.has(link(from, to));
}

/** Where a path ends, or null if it runs into a wall. */
function follow(open, path, from) {
  let at = from;
  for (const m of path) {
    if (!STEP[m]) return null;
    const to = [at[0] + STEP[m][0], at[1] + STEP[m][1]];
    if (!open(at, to)) return null;
    at = to;
  }
  return at;
}

/** The shortest way from one cell to every cell on the right edge. */
function routes(open, size, from) {
  const queue = [''];
  const visited = new Set([from.join()]);
  const found = [];
  while (queue.length) {
    const path = queue.shift();
    const at = follow(open, path, from);
    if (at[1] === size - 1) found.push({ start: from, exit: at, path });
    for (const m of 'UDLR') {
      const to = follow(open, path + m, from);
      if (to && !visited.has(to.join())) { visited.add(to.join()); queue.push(path + m); }
    }
  }
  return found;
}

function maze(rng, n, { title, lock }) {
  const size = 5;
  // the route has to go around things: neither a straight corridor nor an endless one
  const turns = (path) => [...path].filter((m, i) => i && m !== path[i - 1]).length;
  let open;
  let route;
  while (!route) {
    open = dig(rng, size);
    const all = rng.shuffle([0, 1, 2, 3, 4].flatMap((r) => routes(open, size, [r, 0])));
    route = all.find(({ path }) => path.length >= 8 && path.length <= 13 && turns(path) >= 4);
  }
  const { start, exit, path: answer } = route;
  const walk = (path) => follow(open, path, start);
  const cell = ([r, c]) => 'ABCDE'[r] + (c + 1);
  const blocked = (r, c, kind) => (kind === 'v' ? c < size - 1 && !open([r, c], [r, c + 1]) : r < size - 1 && !open([r, c], [r + 1, c]));
  const about = {
    v: { title: L('竖墙图', 'Upright walls'), head: L('这张图只画了竖的墙', 'This sheet only shows upright walls') },
    h: { title: L('横墙图', 'Level walls'), head: L('这张图只画了横的墙', 'This sheet only shows level walls') },
  };
  // each sheet covers a band of rows, so split by hand instead of dealing rows out like cards
  const bands = { 1: [[0, 4]], 2: [[0, 2], [3, 4]], 3: [[0, 1], [2, 3], [4, 4]] };
  const count = { v: Math.ceil(n / 2), h: Math.floor(n / 2) };
  const sheets = ['v', 'h'].flatMap((kind) => bands[count[kind]].map(([from, to], i) => {
    const g = about[kind];
    const walls = [];
    for (let r = from; r <= to; r++) for (let c = 0; c < size; c++) if (blocked(r, c, kind)) walls.push([r, c]);
    const said = L(walls.map((w) => `${cell(w)} ${kind === 'v' ? '右边' : '下边'}有墙`).join('，') || '没有墙', walls.map((w) => `wall ${kind === 'v' ? 'right of' : 'below'} ${cell(w)}`).join(', ') || 'no walls');
    const title = count[kind] > 1 ? L(`${g.title.zh} ${i + 1}`, `${g.title.en} ${i + 1}`) : g.title;
    return single(title, g.head, [said], { k: 'maze', size, kind, walls, rows: [from, to] });
  }));
  const { fragments } = deal(rng, sheets, n);
  const arrows = (path) => [...path].map((m) => ARROW[m]).join(' ');
  const third = Math.max(1, Math.floor(answer.length / 3));
  const late = Math.max(third + 1, answer.length - 2);
  return {
    title: title || L('漆黑矿道', 'The Dark Tunnel'),
    lock: lock || L('输入从起点到出口的路线。面板上看不到墙。', 'Enter the route from the start to the exit. The panel does not show the walls.'),
    input: { kind: 'maze', size, start, exit },
    answer,
    solution: same(arrows(answer)),
    check: (path) => path.length > 0 && walk(path)?.join() === exit.join(),
    fragments,
    hints: [
      L(`起点是 ${cell(start)}，出口是 ${cell(exit)}。竖墙挡住左右走，横墙挡住上下走。每走一步，先问拿那一排图的人：“${cell(start)} 的右边有墙吗？”`, `The start is ${cell(start)}, the exit is ${cell(exit)}. Upright walls block left and right, level walls block up and down. Before each step ask whoever has that row: "Is there a wall right of ${cell(start)}?"`),
      L(`前 ${third} 步是：${arrows(answer.slice(0, third))}，走到 ${cell(walk(answer.slice(0, third)))}。`, `The first ${third} ${third > 1 ? 'steps are' : 'step is'}: ${arrows(answer.slice(0, third))}, which takes you to ${cell(walk(answer.slice(0, third)))}.`),
      L(`从起点走：${arrows(answer.slice(0, late))}，到 ${cell(walk(answer.slice(0, late)))}。出口就在旁边了。`, `From the start: ${arrows(answer.slice(0, late))}, to ${cell(walk(answer.slice(0, late)))}. The exit is close by.`),
    ],
  };
}

// ---- lift: bell signals, as used in real mine shafts ----
function lift(rng, n) {
  const levels = 9;
  const moves = rng.sample([-3, -2, -1, 1, 2, 3], 5); // moves[k] is what k + 1 rings mean, + is down
  let start;
  let rings;
  let stops;
  do {
    start = 3 + rng.int(5);
    rings = Array.from({ length: 5 }, () => 1 + rng.int(5));
    stops = [];
    rings.reduce((at, r) => { const to = at + moves[r - 1]; stops.push(to); return to; }, start);
  } while (stops.some((x) => x < 1 || x > levels) || new Set(rings).size < 3 || rings.some((r, i) => i && moves[r - 1] === -moves[rings[i - 1] - 1]));
  const say = (m) => L(`${m > 0 ? '往下' : '往上'} ${Math.abs(m)} 层`, `${m > 0 ? 'down' : 'up'} ${Math.abs(m)} ${Math.abs(m) > 1 ? 'levels' : 'level'}`);
  const { fragments } = deal(rng, [
    { title: L('钟声记录', 'Bell log'), head: L('昨晚的五次信号，按顺序', 'Last night\'s five signals, in order'), rows: ['log'], make: () => ({ lines: [L(rings.map((r, i) => `第 ${i + 1} 次：响 ${r} 下`).join('，'), rings.map((r, i) => `signal ${i + 1}: ${r} ${r > 1 ? 'rings' : 'ring'}`).join(', '))], art: { k: 'bells', rings } }) },
    { title: L('井口信号牌', 'Shaft signal board'), head: L('响几下是什么意思', 'What the number of rings means'), rows: rng.shuffle(moves.map((m, i) => ({ r: i + 1, m }))), make: (rows) => ({ lines: rows.map((x) => L(`响 ${x.r} 下：${say(x.m).zh}`, `${x.r} ${x.r > 1 ? 'rings' : 'ring'}: ${say(x.m).en}`)), art: { k: 'bellcode', rows: rows.map((x) => ({ r: x.r, m: x.m, say: say(x.m) })) } }) },
    single(L('值班表', 'Shift sheet'), null, [L(`交班的时候，罐笼停在第 ${start} 层。第 1 层在最上面。`, `At the change of shift the cage stood at level ${start}. Level 1 is at the top.`)]),
  ], n);
  const ring = (r, zh) => (zh ? `响 ${r} 下` : `${r} ${r > 1 ? 'rings' : 'ring'}`);
  const last = rings[4];
  return {
    title: L('竖井罐笼', 'The Shaft Cage'),
    lock: L('罐笼听到五次钟声，每次停在第几层？按顺序点。', 'The cage heard five signals. At which level did it stop each time? Tap them in order.'),
    input: { kind: 'lift', levels, length: 5 },
    answer: stops.join(''),
    solution: same(stops.join(' → ')),
    fragments,
    hints: [
      L(`从第 ${start} 层开始。每次先数钟响几下，再查信号牌是往上还是往下几层。记住：第 1 层在最上面，往下走数字会变大。`, `Begin at level ${start}. For each signal count the rings, then look on the signal board how far to go up or down. Level 1 is at the top, so going down makes the number bigger.`),
      L(`第 1 次${ring(rings[0], true)}，是${say(moves[rings[0] - 1]).zh}：从 ${start} 到 ${stops[0]}。第 2 次${ring(rings[1], true)}：到 ${stops[1]}。`, `Signal 1 is ${ring(rings[0])}, which means ${say(moves[rings[0] - 1]).en}: from ${start} to ${stops[0]}. Signal 2 is ${ring(rings[1])}: to ${stops[1]}.`),
      L(`前四站是 ${stops.slice(0, 4).join('、')}。第 5 次${ring(last, true)}，意思是${say(moves[last - 1]).zh}。`, `The first four stops are ${stops.slice(0, 4).join(', ')}. Signal 5 is ${ring(last)}, which means ${say(moves[last - 1]).en}.`),
    ],
  };
}

// ---- gems: put six stones back in their tray ----
const GEMS = [I('ruby', '红宝石', 'ruby'), I('sapphire', '蓝宝石', 'sapphire'), I('emerald', '祖母绿', 'emerald'), I('topaz', '黄玉', 'topaz'), I('amethyst', '紫水晶', 'amethyst'), I('diamond', '钻石', 'diamond')];
const TRAYS = permutations([0, 1, 2, 3, 4, 5]); // TRAYS[k][cell] is the gem in that cell; cells run left to right, top row first

function gems(rng, n) {
  const truth = rng.pick(TRAYS);
  const pos = (t, g) => t.indexOf(g);
  const row = (p) => Math.floor(p / 3);
  const col = (p) => p % 3;
  const pool = [];
  const z = (g) => `「${GEMS[g].zh}」`;
  const e = (g) => `the ${GEMS[g].en}`;
  const add = (test, zh, en) => pool.push({ test, l: L(`${zh}。`, `${en[0].toUpperCase()}${en.slice(1)}.`) });
  for (let a = 0; a < 6; a++) {
    const p = pos(truth, a);
    if (rng.next() < 0.5) add((t) => row(pos(t, a)) === row(p), `${z(a)}在${row(p) ? '下' : '上'}排`, `${e(a)} is in the ${row(p) ? 'bottom' : 'top'} row`);
    if (col(p) === 1) add((t) => col(pos(t, a)) === 1, `${z(a)}在中间那一列`, `${e(a)} is in the middle column`);
    else add((t) => col(pos(t, a)) !== 1, `${z(a)}在角落`, `${e(a)} is in a corner`);
    for (let b = 0; b < 6; b++) {
      if (a === b) continue;
      const q = pos(truth, b);
      if (col(p) === col(q) && row(p) < row(q)) add((t) => col(pos(t, a)) === col(pos(t, b)) && row(pos(t, a)) < row(pos(t, b)), `${z(a)}在${z(b)}的正上方`, `${e(a)} is directly above ${e(b)}`);
      if (row(p) === row(q) && col(p) + 1 === col(q)) add((t) => row(pos(t, a)) === row(pos(t, b)) && col(pos(t, a)) + 1 === col(pos(t, b)), `${z(b)}紧挨在${z(a)}的右边`, `${e(b)} is right next to ${e(a)}, on its right`);
      if (a < b && row(p) !== row(q)) add((t) => row(pos(t, a)) !== row(pos(t, b)), `${z(a)}和${z(b)}不在同一排`, `${e(a)} and ${e(b)} are in different rows`);
    }
  }
  const clues = pickClues(rng, TRAYS, pool, Math.max(4, n));
  if (!clues) return gems(rng, n);
  const { fragments } = deal(rng, [notes(L('宝石匠的标签', 'Gem cutter\'s label'), clues, L('托盘有两排，每排三格', 'The tray has two rows of three'))], n);
  const cell = (p, zh) => (zh ? `${row(p) ? '下' : '上'}排${['左', '中', '右'][col(p)]}` : `${row(p) ? 'bottom' : 'top'} ${['left', 'middle', 'right'][col(p)]}`);
  const list = (ps, zh) => ps.map((p) => (zh ? `${cell(p, true)}是${GEMS[truth[p]].zh}` : `${cell(p)} is the ${GEMS[truth[p]].en}`)).join(zh ? '，' : ', ');
  return {
    title: L('宝石托盘', 'The Gem Tray'),
    lock: L('把六颗宝石放回正确的格子。先点格子，再点宝石。', 'Put the six gems back in the right cells. Tap a cell, then a gem.'),
    input: { kind: 'tray', gems: rng.shuffle(GEMS) },
    answer: truth.map((g) => GEMS[g].id).join(','),
    solution: L(list([0, 1, 2, 3, 4, 5], true), list([0, 1, 2, 3, 4, 5])),
    solver: { all: TRAYS, clues },
    fragments,
    hints: [
      L(`一共有 ${clues.length} 张标签。先找“正上方”和“紧挨着”的线索，把两颗宝石绑成一对，再看哪一对放得进去。角落有四格，中间那一列只有两格。`, `There are ${clues.length} labels. Start with "directly above" and "right next to": they tie two gems together. Then see where the pair fits. There are four corners but only two middle cells.`),
      L(`先放这两颗：${list([1, 5], true)}。`, `Place these two first: ${list([1, 5])}.`),
      L(`已经确定：${list([0, 1, 3, 5], true)}。剩下两颗用还没用过的线索决定。`, `Certain so far: ${list([0, 1, 3, 5])}. Use the clues you have not used yet for the last two.`),
    ],
  };
}

export const MINE = { ore, scale, strata, junction, maze, lift, gems };
