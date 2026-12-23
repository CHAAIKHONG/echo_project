// Space station puzzles: signals, power, orbits, star charts, breathing air and docking.
import { L, same, deal, notes } from './puzzle-kit.js';

// ---- wave: describe a trace so that someone else can tune to it ----
function wave(rng, n) {
  const count = n > 4 ? 3 : 2;
  const traces = [];
  while (traces.length < count) {
    const w = { h: 1 + rng.int(4), p: 1 + rng.int(4) };
    if (!traces.some((x) => x.h === w.h && x.p === w.p)) traces.push({ ...w, id: 'ABC'[traces.length], more: 1 + rng.int(2) });
  }
  const sheets = traces.map((w) => ({
    title: L(`频道 ${w.id} 记录纸`, `Channel ${w.id} trace`),
    head: L('记录仪画下的波形', 'The trace drawn by the recorder'),
    rows: [w],
    make: () => ({ lines: [L(`波峰高 ${w.h} 格，一共 ${w.p} 个波峰`, `Peaks are ${w.h} squares high, ${w.p} in total`)], art: { k: 'wave', h: w.h, p: w.p } }),
  }));
  const fix = traces.map((w) => ({ w, l: L(`频道 ${w.id} 的走纸太慢：真正的信号比纸上多 ${w.more} 个波峰。高度是准的。`, `The paper for channel ${w.id} ran slow: the real signal has ${w.more} more ${w.more > 1 ? 'peaks' : 'peak'} than drawn. The height is right.`) }));
  const manual = (rows) => notes(L('天线维修单', 'Antenna repair slip'), rows);
  // with two players each holds the correction for the other one's trace
  const groups = n === 2 ? [sheets[0], sheets[1], manual([fix[1]]), manual([fix[0]])] : [...sheets, manual(fix)];
  const { fragments } = deal(rng, groups, n);
  const say = (w) => L(`频道 ${w.id}：高度 ${w.h}，波峰 ${w.p} + ${w.more} = ${w.p + w.more} 个`, `Channel ${w.id}: height ${w.h}, peaks ${w.p} + ${w.more} = ${w.p + w.more}`);
  const last = traces.at(-1);
  return {
    title: L('深空天线', 'Deep Space Antenna'),
    lock: L('把每个频道调到真正的波形。', 'Tune every channel to its real waveform.'),
    input: { kind: 'wave', channels: count },
    answer: traces.map((w) => `${w.h}${w.p + w.more}`).join(''),
    solution: L(traces.map((w) => say(w).zh).join('；'), traces.map((w) => say(w).en).join('; ')),
    fragments,
    hints: [
      L('看着波形的人说两个数字：波峰有几格高、一共几个波峰。高度照抄，波峰数量再加上维修单上写的数字。', 'Whoever sees a trace says two numbers: how many squares high, and how many peaks. Copy the height. Add the number on the repair slip to the peaks.'),
      L(`${say(traces[0]).zh}。`, `${say(traces[0]).en}.`),
      L(`${traces.slice(0, -1).map((w) => say(w).zh).join('；')}。最后的频道 ${last.id} 高度是 ${last.h}，波峰照同样的方法算。`, `${traces.slice(0, -1).map((w) => say(w).en).join('; ')}. The last one, channel ${last.id}, has height ${last.h}: work out its peaks the same way.`),
    ],
  };
}

const MORSE = { A: '·−', B: '−···', C: '−·−·', D: '−··', E: '·', F: '··−·', G: '−−·', H: '····', I: '··', K: '−·−', L: '·−··', M: '−−', N: '−·', O: '−−−', P: '·−−·', R: '·−·', S: '···', T: '−', U: '··−', V: '···−', W: '·−−', Y: '−·−−' };

function morse(rng, n, { words = ['HELP', 'DOCK', 'MARS', 'STAR', 'MOON', 'VENT'] }) {
  const word = rng.pick(words);
  const extra = rng.sample(Object.keys(MORSE).filter((c) => !word.includes(c)), 6);
  const table = rng.shuffle([...new Set([...word, ...extra])]);
  const code = [...word].map((c) => MORSE[c]);
  const { fragments, at } = deal(rng, [
    { title: L('求救信号', 'Distress signal'), head: L('每一格是一个字母', 'One box per letter'), rows: ['signal'], make: () => ({ lines: [same(code.join('   /   '))], art: { k: 'morse', code } }) },
    { title: L('电码表', 'Code sheet'), head: L('电码对应的字母', 'Which letter each code means'), rows: table, make: (rows) => ({ lines: rows.map((c) => same(`${c}   ${MORSE[c]}`)), art: { k: 'codes', rows: rows.map((c) => [c, MORSE[c]]) } }) },
  ], n);
  const speak = (c, zh) => [...MORSE[c]].map((x) => (x === '·' ? (zh ? '点' : 'dot') : zh ? '划' : 'dash')).join(' ');
  const last = word.at(-1);
  return {
    title: L('求救信号接收机', 'Distress Receiver'),
    lock: L(`输入信号里的 ${word.length} 个字母。`, `Enter the ${word.length} letters in the signal.`),
    input: { kind: 'letters', length: word.length },
    answer: word,
    fragments,
    hints: [
      L('有信号的人一格一格念：短的说“点”，长的说“划”。有电码表的人找出一模一样的那一行，报出字母。', 'Whoever has the signal reads it box by box: "dot" for short, "dash" for long. Whoever has a code sheet finds the same row and calls out the letter.'),
      L(`第 1 格是“${speak(word[0], true)}”。${at(word[0]).zh}里它是 ${word[0]}。`, `The first box is "${speak(word[0])}". In ${at(word[0]).en} that is ${word[0]}.`),
      L(`前面的字母是 ${[...word].slice(0, -1).join(' ')}。最后一格是“${speak(last, true)}”，在${at(last).zh}里。`, `The letters so far are ${[...word].slice(0, -1).join(' ')}. The last box is "${speak(last)}", in ${at(last).en}.`),
    ],
  };
}

const LAMPS = [1, 2, 3, 4, 5];
const lampsOf = (mask) => LAMPS.filter((i) => mask & (1 << (i - 1)));

function switches(rng, n) {
  let masks;
  for (;;) {
    masks = LAMPS.map(() => 1 + rng.int(31));
    const seen = new Set();
    for (let s = 0; s < 32; s++) seen.add(masks.reduce((acc, m, i) => (s & (1 << i) ? acc ^ m : acc), 0));
    if (seen.size === 32) break;
  }
  let presses;
  do { presses = 1 + rng.int(31); } while (lampsOf(presses).length < 2 || lampsOf(presses).length > 4);
  const target = masks.reduce((acc, m, i) => (presses & (1 << i) ? acc ^ m : acc), 0);
  const zh = (m) => lampsOf(m).join('、') || '没有';
  const en = (m) => lampsOf(m).join(', ') || 'none';
  const { fragments } = deal(rng, [{
    title: L('线路图', 'Wiring sheet'),
    head: null,
    rows: [{ goal: true }, ...masks.map((m, i) => ({ sw: 'ABCDE'[i], lamps: lampsOf(m) }))],
    make: (rows) => ({
      lines: rows.map((r) => (r.goal
        ? L(`最后要亮的灯：${zh(target)} 号，其他要熄灭。现在五盏灯都是灭的。`, `Lamps that must end up lit: ${en(target)}. All others off. Right now all five are off.`)
        : L(`开关 ${r.sw}：切换 ${r.lamps.join('、')} 号灯（亮变灭、灭变亮）`, `Switch ${r.sw}: flips lamps ${r.lamps.join(', ')} (on↔off)`))),
      art: { k: 'switchmap', target: rows.some((r) => r.goal) ? lampsOf(target) : null, rows: rows.filter((r) => !r.goal) },
    }),
  }], n);
  const used = LAMPS.filter((i) => presses & (1 << (i - 1)));
  const letter = (i) => 'ABCDE'[i - 1];
  const idle = LAMPS.find((i) => !used.includes(i));
  const known = used.slice(0, -1);
  const lit = known.reduce((acc, i) => acc ^ masks[i - 1], 0);
  return {
    title: L('主电源板', 'Main Power Board'),
    lock: L('五个开关 A–E 控制五盏灯。拨下正确的几个，然后送电。', 'Five switches A–E control five lamps. Flip the right ones, then power up.'),
    input: { kind: 'switches', length: 5 },
    answer: LAMPS.map((i) => (used.includes(i) ? '1' : '0')).join(''),
    solution: L(`拨下 ${used.map(letter).join('、')}`, `Flip ${used.map(letter).join(', ')}`),
    fragments,
    hints: [
      L(`要亮的是 ${zh(target)} 号灯。把五个开关各控制哪些灯写进笔记。同一盏灯被切换两次就等于没动，所以要亮的灯必须被切换奇数次。`, `Lamps ${en(target)} must be lit. Note which lamps each switch flips. Flipping a lamp twice does nothing, so a lit lamp needs an odd number of flips.`),
      L(`一共要拨下 ${used.length} 个开关。开关 ${letter(used[0])} 一定要拨下，开关 ${letter(idle)} 不用。`, `You need ${used.length} switches in total. Switch ${letter(used[0])} is one of them; switch ${letter(idle)} is not.`),
      L(`先拨 ${known.map(letter).join('、')}，这时亮着的是 ${zh(lit)} 号灯。再拨一个开关，就会变成 ${zh(target)}。`, `Flip ${known.map(letter).join(', ')}: lamps ${en(lit)} are lit now. One more switch turns that into ${en(target)}.`),
    ],
  };
}

// ---- orbit: photos tell planets apart, the log tells how far out they are ----
const PLANETS = [L('布兰', 'Brann'), L('凯什', 'Kesh'), L('诺克斯', 'Nox'), L('伊萨', 'Isa'), L('塔洛', 'Talo'), L('薇拉', 'Vira'), L('奥姆', 'Om'), L('雷亚', 'Rhea')];
const TINT = [{ id: 'red', zh: '红色', en: 'red' }, { id: 'blue', zh: '蓝色', en: 'blue' }, { id: 'yellow', zh: '黄色', en: 'yellow' }];
const MARK = [{ id: 'ring', zh: '有光环', en: 'with a ring' }, { id: 'bands', zh: '有条纹', en: 'with stripes' }, { id: 'spots', zh: '有斑点', en: 'with spots' }];

function orbit(rng, n) {
  const looks = rng.sample(TINT.flatMap((c) => MARK.map((m) => ({ c, m }))), 5);
  const planets = rng.sample(PLANETS, 5).map((name, i) => ({ id: `${looks[i].c.id}-${looks[i].m.id}`, name, look: L(`${looks[i].c.zh}、${looks[i].m.zh}`, `${looks[i].c.en}, ${looks[i].m.en}`) }));
  let dist;
  let logs;
  do {
    dist = [6 + rng.int(20)];
    logs = [L(`${planets[0].name.zh}：离恒星 ${dist[0]} 光分。`, `${planets[0].name.en}: ${dist[0]} light-minutes from the star.`)];
    for (let i = 1; i < 5; i++) {
      const j = rng.int(i);
      const [a, b] = [planets[i].name, planets[j].name];
      const kind = rng.int(3);
      const k = 2 + rng.int(9);
      if (kind === 0) { dist.push(dist[j] * 2); logs.push(L(`${a.zh}：离恒星的距离是${b.zh}的两倍。`, `${a.en}: twice as far from the star as ${b.en}.`)); } else if (kind === 1) { dist.push(dist[j] - k); logs.push(L(`${a.zh}：比${b.zh}近 ${k} 光分。`, `${a.en}: ${k} light-minutes closer than ${b.en}.`)); } else { dist.push(dist[j] + k); logs.push(L(`${a.zh}：比${b.zh}远 ${k} 光分。`, `${a.en}: ${k} light-minutes further out than ${b.en}.`)); }
    }
  } while (new Set(dist).size < 5 || Math.min(...dist) < 2 || Math.max(...dist) > 70);
  const { fragments } = deal(rng, [
    notes(L('航行日志', 'Flight log'), rng.shuffle(logs.map((l) => ({ l }))), L('光分就是光走一分钟的距离，数字越大越远', 'A light-minute is how far light travels in a minute. Bigger means further out')),
    { title: L('望远镜照片', 'Telescope photos'), head: L('每颗行星的样子', 'What each planet looks like'), rows: rng.shuffle(planets), make: (rows) => ({ lines: rows.map((p) => L(`${p.name.zh}：${p.look.zh}`, `${p.name.en}: ${p.look.en}`)), art: { k: 'planets', rows: rows.map((p) => ({ id: p.id, name: p.name })) } }) },
  ], n);
  const sorted = planets.map((p, i) => ({ ...p, d: dist[i] })).sort((a, b) => a.d - b.d);
  const say = (p, lang) => (lang === 'zh' ? `${p.name.zh}（${p.look.zh}）` : `${p.name.en} (${p.look.en})`);
  return {
    title: L('轨道仪', 'The Orrery'),
    lock: L('把五颗行星从离恒星最近排到最远。', 'Put the five planets in order, from closest to the star to furthest out.'),
    input: { kind: 'order', look: 'planets', items: rng.shuffle(planets).map((p) => ({ id: p.id, ...p.look })) },
    answer: sorted.map((p) => p.id).join(','),
    solution: L(sorted.map((p) => say(p, 'zh')).join(' → '), sorted.map((p) => say(p, 'en')).join(' → ')),
    fragments,
    hints: [
      L('锁上只有图案，没有名字。先用「航行日志」算出每颗行星离恒星多少光分，再用「望远镜照片」把名字换成样子。', 'The lock shows pictures, not names. Use the "Flight log" to work out how far out each planet is, then the "Telescope photos" to turn names into pictures.'),
      L(`日志里直接写明数字的是${planets[0].name.zh}：${dist[0]} 光分。用它算出${planets[1].name.zh}是 ${dist[1]} 光分，其他的也一颗一颗算。`, `The log gives one plain number: ${planets[0].name.en}, ${dist[0]} light-minutes. That makes ${planets[1].name.en} ${dist[1]}. Work out the others one by one.`),
      L(`距离是：${planets.map((p, i) => `${p.name.zh} ${dist[i]}`).join('、')}。最近的是${say(sorted[0], 'zh')}。从小排到大就行。`, `The distances: ${planets.map((p, i) => `${p.name.en} ${dist[i]}`).join(', ')}. The closest is ${say(sorted[0], 'en')}. Now sort from small to large.`),
    ],
  };
}

// ---- stars: the chart has names, the console has only dots ----
const STARS = [L('织女星', 'Vega'), L('天狼星', 'Sirius'), L('参宿四', 'Betelgeuse'), L('北极星', 'Polaris'), L('牛郎星', 'Altair'), L('天津四', 'Deneb'), L('角宿一', 'Spica'), L('大角星', 'Arcturus'), L('心宿二', 'Antares'), L('毕宿五', 'Aldebaran'), L('老人星', 'Canopus'), L('五车二', 'Capella')];
const WAYS = [{ dc: 1, dr: 0, zh: '右', en: 'right' }, { dc: -1, dr: 0, zh: '左', en: 'left' }, { dc: 0, dr: -1, zh: '上', en: 'up' }, { dc: 0, dr: 1, zh: '下', en: 'down' }];

function stars(rng, n) {
  const [cols, rows] = [6, 5];
  let sky;
  let route;
  let steps;
  for (;;) {
    const cells = rng.sample([...Array(cols * rows).keys()], STARS.length).sort((a, b) => a - b);
    const called = rng.shuffle(STARS);
    sky = cells.map((c, i) => ({ id: String(i + 1), c: c % cols, r: Math.floor(c / cols), name: called[i], bright: rng.int(3) }));
    const next = (from, way) => {
      let best = null;
      for (const s of sky) {
        const k = way.dc ? (s.c - from.c) * way.dc : (s.r - from.r) * way.dr;
        if (k > 0 && (way.dc ? s.r === from.r : s.c === from.c) && (!best || k < best.k)) best = { s, k };
      }
      return best?.s;
    };
    route = [rng.pick(sky)];
    steps = [L(`从${route[0].name.zh}出发`, `Start at ${route[0].name.en}`)];
    while (route.length < 5) {
      const from = route.at(-1);
      const near = WAYS.map((way) => ({ way, s: next(from, way) })).filter((x) => x.s && !route.includes(x.s));
      if (route.length % 2 === 1 && near.length) {
        const { way, s } = rng.pick(near);
        route.push(s);
        steps.push(L(`往正${way.zh}方飞，到碰到的第一颗星`, `Fly straight ${way.en} to the first star you meet`));
      } else {
        const s = rng.pick(sky.filter((x) => !route.includes(x)));
        route.push(s);
        steps.push(L(`直接飞到${s.name.zh}`, `Jump to ${s.name.en}`));
      }
    }
    if (steps.filter((l) => l.zh.startsWith('往')).length >= 2) break;
  }
  const rowsOf = steps.map((l, i) => ({ l: L(`第 ${i + 1} 站：${l.zh}。`, `Stop ${i + 1}: ${l.en}.`) }));
  const { fragments } = deal(rng, [
    {
      title: L('星图', 'Star chart'),
      head: L('同一片天空，标出了一些星星的名字', 'The same sky, with some of the stars named'),
      rows: rng.shuffle(sky),
      max: 3,
      weight: 0.4,
      make: (part) => ({ lines: [...part].sort((a, b) => a.r - b.r || a.c - b.c).map((s) => L(`第 ${s.r + 1} 排、第 ${s.c + 1} 列：${s.name.zh}`, `Row ${s.r + 1}, column ${s.c + 1}: ${s.name.en}`)), art: { k: 'stars', cols, rows, sky: sky.map((s) => ({ ...s, name: part.includes(s) ? s.name : null })) } }),
    },
    notes(L('航线记录', 'Route record'), rowsOf, L('一站接一站地飞', 'Fly from stop to stop')),
  ], n);
  const say = (s, lang) => (lang === 'zh' ? `${s.name.zh}（第 ${s.r + 1} 排、第 ${s.c + 1} 列）` : `${s.name.en} (row ${s.r + 1}, column ${s.c + 1})`);
  return {
    title: L('星际导航', 'Star Navigation'),
    lock: L(`按航线顺序，点亮 ${route.length} 颗星。`, `Tap the ${route.length} stars of the route in order.`),
    input: { kind: 'stars', cols, rows, sky: sky.map(({ id, c, r, bright }) => ({ id, c, r, bright })), length: route.length },
    answer: route.map((s) => s.id).join(','),
    solution: L(route.map((s) => say(s, 'zh')).join(' → '), route.map((s) => say(s, 'en')).join(' → ')),
    fragments,
    hints: [
      L('控制台上的星星没有名字。有「航线记录」的人念出每一站，有「星图」的人说出那颗星在第几排、第几列。', 'The stars on the console have no names. Whoever has the "Route record" reads each stop; whoever has the "Star chart" says which row and column that star is in.'),
      L(`第 1 站是${say(route[0], 'zh')}，第 2 站是${say(route[1], 'zh')}。`, `Stop 1 is ${say(route[0], 'en')}, stop 2 is ${say(route[1], 'en')}.`),
      L(`前 4 站是：${route.slice(0, 4).map((s) => say(s, 'zh')).join(' → ')}。最后一站：${steps[4].zh}。`, `The first 4 stops: ${route.slice(0, 4).map((s) => say(s, 'en')).join(' → ')}. The last one: ${steps[4].en.toLowerCase()}.`),
    ],
  };
}

// ---- air: a chain of gas readings ----
const GASES = [
  { id: 'O₂', zh: '氧气', en: 'oxygen' }, { id: 'N₂', zh: '氮气', en: 'nitrogen' }, { id: 'He', zh: '氦气', en: 'helium' },
  { id: 'CO₂', zh: '二氧化碳', en: 'carbon dioxide' }, { id: 'Ar', zh: '氩气', en: 'argon' }, { id: 'H₂O', zh: '水汽', en: 'water vapour' },
];

function air(rng, n) {
  const gases = GASES.slice(0, Math.max(4, n));
  const chain = rng.shuffle(gases);
  const val = new Map([[chain[0], 2 + rng.int(4)]]);
  const facts = [{ g: chain[0], l: L(`${chain[0].id} ${chain[0].zh}：阀门开到 ${val.get(chain[0])}。`, `${chain[0].id} ${chain[0].en}: valve at ${val.get(chain[0])}.`), eq: [{ gas: chain[0].id }, '=', String(val.get(chain[0]))] }];
  chain.slice(1).forEach((g, k) => {
    const v = 1 + rng.int(9);
    val.set(g, v);
    const ref = rng.pick(chain.slice(0, k + 1));
    const w = val.get(ref);
    const options = [{ zh: `${g.id} 和 ${ref.id} 加起来是 ${v + w}。`, en: `${g.id} and ${ref.id} add up to ${v + w}.`, eq: [{ gas: g.id }, '+', { gas: ref.id }, '=', String(v + w)] }];
    if (v === 2 * w) options.push({ zh: `${g.id} 是 ${ref.id} 的两倍。`, en: `${g.id} is twice ${ref.id}.`, eq: [{ gas: g.id }, '=', '2 ×', { gas: ref.id }] });
    if (v > w) options.push({ zh: `${g.id} 比 ${ref.id} 多 ${v - w}。`, en: `${g.id} is ${v - w} more than ${ref.id}.`, eq: [{ gas: g.id }, '=', { gas: ref.id }, `+ ${v - w}`] });
    if (v < w) options.push({ zh: `${g.id} 比 ${ref.id} 少 ${w - v}。`, en: `${g.id} is ${w - v} less than ${ref.id}.`, eq: [{ gas: g.id }, '=', { gas: ref.id }, `− ${w - v}`] });
    const o = rng.pick(options);
    facts.push({ g, ref, l: L(o.zh, o.en), eq: o.eq });
  });
  const { fragments, at } = deal(rng, [{
    title: L('舱内空气记录', 'Cabin air record'),
    head: L('人能呼吸的混合比例', 'The mix people can breathe'),
    rows: rng.shuffle(facts),
    make: (rows) => ({ lines: rows.map((f) => f.l), art: { k: 'gas', rows: rows.map((f) => f.eq) } }),
  }], n);
  const eq = (g) => `${g.id} = ${val.get(g)}`;
  const last = facts.at(-1);
  return {
    title: L('氧气混合阀', 'Air Mixer'),
    lock: L('把每个气罐的阀门开到正确的数字。', 'Open every tank to the right number.'),
    input: { kind: 'valves', items: gases, max: 9 },
    answer: gases.map((g) => val.get(g)).join(''),
    solution: L(gases.map(eq).join('，'), gases.map(eq).join(', ')),
    fragments,
    hints: [
      L(`只有一个气罐直接写了数字，先找到它（在${at(facts[0]).zh}里）。其他气罐都是跟别的气罐比，一个接一个算出来。`, `Only one tank has a plain number: find it first (it is in ${at(facts[0]).en}). Every other tank is compared with another one, so work them out in a chain.`),
      L(`${eq(chain[0])}。接着看“${facts[1].l.zh.replace('。', '')}”，所以 ${eq(chain[1])}。`, `${eq(chain[0])}. Next: "${facts[1].l.en.replace('.', '')}", so ${eq(chain[1])}.`),
      L(`已经知道：${chain.slice(0, -1).map(eq).join('，')}。只剩 ${last.g.id}：${last.l.zh}`, `So far: ${chain.slice(0, -1).map(eq).join(', ')}. Only ${last.g.id} is left: ${last.l.en}`),
    ],
  };
}

// ---- dock: two cameras, each with something wrong ----
function dock(rng, n) {
  const far = () => (1 + rng.int(4)) * (rng.next() < 0.5 ? -1 : 1);
  const seen = { x: far(), y: far() };
  const flip = { x: rng.next() < 0.5, y: rng.next() < 0.5 };
  if (!flip.x && !flip.y) flip[rng.pick(['x', 'y'])] = true;
  const x = flip.x ? -seen.x : seen.x;
  const y = flip.y ? -seen.y : seen.y;
  const mark = 1 + rng.int(12);
  const late = rng.pick([-3, -2, 2, 3]);
  const roll = ((mark + late + 11) % 12) + 1;
  const sideZh = (v) => (v > 0 ? '右' : '左');
  const sideEn = (v) => (v > 0 ? 'right' : 'left');
  const upZh = (v) => (v > 0 ? '上' : '下');
  const upEn = (v) => (v > 0 ? 'up' : 'down');
  const frontCam = { title: L('前方摄像头', 'Front camera'), head: L('对接口偏左还是偏右？', 'Is the port to the left or to the right?'), rows: ['x'], make: () => ({ lines: [L(`对接口在中线${sideZh(seen.x)}边 ${Math.abs(seen.x)} 格`, `The port is ${Math.abs(seen.x)} squares to the ${sideEn(seen.x)} of the centre line`)], art: { k: 'camera', axis: 'x', v: seen.x } }) };
  const sideCam = { title: L('侧面摄像头', 'Side camera'), head: L('对接口偏上还是偏下？', 'Is the port too high or too low?'), rows: ['y'], make: () => ({ lines: [L(`对接口在中线${upZh(seen.y)}方 ${Math.abs(seen.y)} 格`, `The port is ${Math.abs(seen.y)} squares ${seen.y > 0 ? 'above' : 'below'} the centre line`)], art: { k: 'camera', axis: 'y', v: seen.y } }) };
  const sideTag = notes(L('侧面摄像头检修单', 'Side camera service tag'), [{ l: flip.y ? L('侧面摄像头装反了：画面里的上，其实是下。', 'The side camera is mounted upside down: up in the picture is really down.') : L('侧面摄像头正常，上下没有反。', 'The side camera is fine. Up is up.') }]);
  const frontTag = notes(L('前方摄像头检修单', 'Front camera service tag'), [{ l: flip.x ? L('前方摄像头是镜像的：画面里的左，其实是右。', 'The front camera is mirrored: left in the picture is really right.') : L('前方摄像头正常，左右没有反。', 'The front camera is fine. Left is left.') }]);
  const photo = { title: L('对接口照片', 'Photo of the port'), head: L('红色标记指着几点？', 'What time does the red mark point to?'), rows: ['roll'], make: () => ({ lines: [L(`红色标记指着 ${mark} 点`, `The red mark points to ${mark} o'clock`)], art: { k: 'port', hour: mark } }) };
  const log = notes(L('旋转记录', 'Rotation log'), [{ l: L(`照片拍完以后，对接口又${late > 0 ? '顺' : '逆'}时针转了 ${Math.abs(late)} 个钟点。飞船要转到标记现在的位置。`, `Since the photo was taken the port has turned ${Math.abs(late)} hours ${late > 0 ? 'clockwise' : 'anticlockwise'}. Turn the ship to where the mark is now.`) }]);
  // a picture and the note about it never end up on the same sheet
  const material = n === 5 ? [frontCam, sideCam, sideTag, frontTag, photo, log] : [frontCam, sideCam, sideTag, photo, log, frontTag];
  const { fragments } = deal(rng, material, n);
  const xs = L(`往${sideZh(x)} ${Math.abs(x)} 格`, `${Math.abs(x)} to the ${sideEn(x)}`);
  const ys = L(`往${upZh(y)} ${Math.abs(y)} 格`, `${Math.abs(y)} ${upEn(y)}`);
  return {
    title: L('手动对接', 'Manual Docking'),
    lock: L('把飞船移向对接口，再转到红色标记的方向。', 'Move the ship towards the port, then turn it to match the red mark.'),
    input: { kind: 'dock', max: 5 },
    answer: `${x},${y},${roll}`,
    solution: L(`${xs.zh}，${ys.zh}，转到 ${roll} 点`, `${xs.en}, ${ys.en}, turn to ${roll} o'clock`),
    fragments,
    hints: [
      L('要调三样：左右、上下、旋转。每一样都有一张图和一张说明，两张要合起来看：说明会告诉你图是不是反的。', 'Three things to set: left/right, up/down and turn. Each has one picture and one note. You need both, because the note says whether the picture is right.'),
      L(`左右：画面里偏${sideZh(seen.x)} ${Math.abs(seen.x)} 格，${flip.x ? '可是摄像头是镜像的，所以要' : '摄像头正常，所以就'}${xs.zh}。`, `Left/right: the picture shows ${Math.abs(seen.x)} to the ${sideEn(seen.x)}${flip.x ? ', but the camera is mirrored' : ' and the camera is fine'}, so move ${xs.en}.`),
      L(`左右是${xs.zh}，上下是${ys.zh}。旋转：照片里指着 ${mark} 点，之后又${late > 0 ? '顺' : '逆'}时针转了 ${Math.abs(late)} 个钟点。`, `Move ${xs.en} and ${ys.en}. For the turn: the photo shows ${mark} o'clock, and it has turned ${Math.abs(late)} hours ${late > 0 ? 'clockwise' : 'anticlockwise'} since.`),
    ],
  };
}

export const STATION = { wave, morse, switches, orbit, stars, air, dock };
