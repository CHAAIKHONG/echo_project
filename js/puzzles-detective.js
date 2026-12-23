// Detective puzzles: clocks, alibis, faces, alarms and a chase through the streets.
import { L, I, same, deal, notes, single, names, pickClues, narrow, COLORS } from './puzzle-kit.js';

const cap = (s) => s[0].toUpperCase() + s.slice(1);
const time = (m) => `${Math.floor((((m % 720) + 720) % 720) / 60) || 12}:${String(((m % 60) + 60) % 60).padStart(2, '0')}`;
const five = (rng, a, b) => 5 * (a + rng.int(b - a + 1));

// ---- clock: a photo, a wrong clock and two statements give the real time ----
const CLOCKS = [L('大厅的钟', 'the hall clock'), L('书房的钟', 'the study clock'), L('厨房的钟', 'the kitchen clock'), L('楼梯间的钟', 'the stairwell clock')];

function clock(rng, n) {
  const clocks = rng.sample(CLOCKS, 3);
  const shown = 5 * rng.int(144);
  const drift = clocks.map(() => five(rng, 2, 7) * (rng.next() < 0.5 ? -1 : 1)); // + means the clock runs fast
  const gaps = [five(rng, 2, 9) * (rng.next() < 0.5 ? -1 : 1), five(rng, 2, 9) * (rng.next() < 0.5 ? -1 : 1)];
  const taken = shown - drift[0];
  const lights = taken + gaps[0];
  const answer = (((lights + gaps[1]) % 720) + 720) % 720;
  const later = (g, zh) => (zh ? `${Math.abs(g)} 分钟${g > 0 ? '后' : '前'}` : `${Math.abs(g)} minutes ${g > 0 ? 'after' : 'before'}`);
  const statements = [
    { l: L(`女仆：“拍完照片的 ${later(gaps[0], true)}，灯灭了。”`, `The maid: "The lights went out ${later(gaps[0])} the photo was taken."`) },
    { l: L(`厨师：“灯灭的 ${later(gaps[1], true)}，我听见保险箱响。”`, `The cook: "I heard the safe ${later(gaps[1])} the lights went out."`) },
  ];
  const { fragments } = deal(rng, [
    single(L('现场照片', 'Photo of the scene'), L(`照片里拍到${clocks[0].zh}`, `The photo shows ${clocks[0].en}`), [L(`${clocks[0].zh}显示 ${time(shown)}`, `${cap(clocks[0].en)} shows ${time(shown)}`)], { k: 'clock', m: shown }),
    notes(L('钟表匠的笔记', 'Clockmaker\'s notes'), rng.shuffle(clocks.map((c, i) => ({ l: L(`${c.zh}${drift[i] > 0 ? '快' : '慢'} ${Math.abs(drift[i])} 分钟。`, `${cap(c.en)} is ${Math.abs(drift[i])} minutes ${drift[i] > 0 ? 'fast' : 'slow'}.`) })))),
    notes(L('口供', 'Statement'), statements),
  ], n);
  const fix = L(`${clocks[0].zh}${drift[0] > 0 ? '快' : '慢'} ${Math.abs(drift[0])} 分钟，要${drift[0] > 0 ? '减掉' : '加上'}`, `${cap(clocks[0].en)} is ${Math.abs(drift[0])} minutes ${drift[0] > 0 ? 'fast, so subtract' : 'slow, so add'}`);
  return {
    title: L('停住的钟', 'The Stopped Clock'),
    lock: L('把指针拨到保险箱被打开的时间。', 'Set the hands to the moment the safe was opened.'),
    input: { kind: 'clock' },
    answer: String(answer),
    solution: same(time(answer)),
    fragments,
    hints: [
      L('照片里的钟不准。先用钟表匠的笔记把它改对，得到拍照的真正时间，再照女仆和厨师的话往前或往后推。', 'The clock in the photo is wrong. Correct it with the clockmaker\'s notes to get the real time of the photo, then move back or forward as the maid and the cook say.'),
      L(`照片显示 ${time(shown)}。${fix.zh}，所以拍照的真正时间是 ${time(taken)}。`, `The photo shows ${time(shown)}. ${fix.en}: the photo was really taken at ${time(taken)}.`),
      L(`灯在 ${time(lights)} 灭。保险箱响是在灯灭的 ${later(gaps[1], true)}。`, `The lights went out at ${time(lights)}. The safe was heard ${later(gaps[1])} that.`),
    ],
  };
}

// ---- timeline: every witness only knows one gap ----
const NIGHT = [I('dinner', '晚宴结束', 'Dinner ends'), I('dark', '灯光熄灭', 'The lights go out'), I('glass', '玻璃碎裂', 'Glass breaks'), I('bell', '门铃响起', 'The doorbell rings'), I('door', '后门打开', 'The back door opens')];

function timeline(rng, n, { items = NIGHT, title, lock }) {
  const events = rng.shuffle(items);
  let at;
  let facts;
  do {
    at = [540 + 5 * rng.int(24)];
    facts = [{ l: L(`「${events[0].zh}」是在 ${time(at[0])}。`, `"${events[0].en}": at ${time(at[0])}.`) }];
    for (let i = 1; i < events.length; i++) {
      const j = rng.int(i);
      const gap = five(rng, 1, 9) * (rng.next() < 0.5 ? -1 : 1);
      at.push(at[j] + gap);
      facts.push({ i, j, gap, l: L(`「${events[i].zh}」比「${events[j].zh}」${gap > 0 ? '晚' : '早'} ${Math.abs(gap)} 分钟。`, `"${events[i].en}": ${Math.abs(gap)} minutes ${gap > 0 ? 'after' : 'before'} "${events[j].en}".`) });
    }
  } while (new Set(at).size < at.length);
  const [p, q] = [events.length - 1, facts.at(-1).j === 0 ? 1 : 0];
  const extra = at[p] - at[q];
  facts.push({ l: L(`「${events[p].zh}」比「${events[q].zh}」${extra > 0 ? '晚' : '早'} ${Math.abs(extra)} 分钟。`, `"${events[p].en}": ${Math.abs(extra)} minutes ${extra > 0 ? 'after' : 'before'} "${events[q].en}".`) });
  const { fragments } = deal(rng, [notes(L('证人的说法', 'Witness account'), rng.shuffle(facts))], n);
  const sorted = events.map((e, i) => ({ ...e, m: at[i] })).sort((a, b) => a.m - b.m);
  return {
    title: title || L('时间线白板', 'Timeline Board'),
    lock: lock || L('把当晚的五件事从早到晚排好。', 'Put the five events of that night in order.'),
    input: { kind: 'order', items: rng.shuffle(items) },
    answer: sorted.map((e) => e.id).join(','),
    solution: L(sorted.map((e) => `${e.zh} ${time(e.m)}`).join(' → '), sorted.map((e) => `${e.en} ${time(e.m)}`).join(' → ')),
    fragments,
    hints: [
      L(`只有一个人说得出确切的时间：「${events[0].zh}」。从它开始，用“早几分钟、晚几分钟”把其他时间一个一个算出来。`, `Only one witness knows an exact time: "${events[0].en}". Start there and work out the others from the gaps.`),
      L(`「${events[0].zh}」是 ${time(at[0])}。「${events[1].zh}」比它${facts[1].gap > 0 ? '晚' : '早'} ${Math.abs(facts[1].gap)} 分钟，所以是 ${time(at[1])}。`, `"${events[0].en}" is at ${time(at[0])}. "${events[1].en}" is ${Math.abs(facts[1].gap)} minutes ${facts[1].gap > 0 ? 'after' : 'before'} it, so ${time(at[1])}.`),
      L(`时间是：${events.map((e, i) => `${e.zh} ${time(at[i])}`).join('、')}。从早排到晚就行。`, `The times: ${events.map((e, i) => `${e.en} ${time(at[i])}`).join(', ')}. Now sort them from early to late.`),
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
  let list;
  let rules;
  let hit;
  do {
    list = Array.from({ length: 5 }, () => rng.pick(palette));
    const kinds = rng.shuffle([0, 1, 2, 3]);
    const cols = rng.shuffle(palette);
    rules = kinds.map((k, i) => makeRule(k, cols[i], 1 + rng.int(4)));
    hit = rules.findIndex((r) => r.test(list) !== null);
  } while (hit < 1);
  const cut = rules[hit].test(list);
  const { fragments } = deal(rng, [
    {
      title: L('接线盒内部', 'Inside the junction box'),
      head: L('从上到下五根线', 'Five wires, top to bottom'),
      rows: list.map((c, i) => ({ c, i })),
      max: 2,
      weight: 0.1,
      make: (rows) => {
        const part = [...rows].sort((a, b) => a.i - b.i);
        return { lines: part.map(({ c, i }) => L(`${i + 1} 号线：${cz(c)}`, `Wire ${i + 1}: ${c.e} ${c.en}`)), art: { k: 'wires', items: list.map((c, i) => (part.some((x) => x.i === i) ? c.id : null)) } };
      },
    },
    notes(L('警报手册', 'Alarm manual'), rules.map((r, i) => ({ l: L(`规则 ${i + 1}：${r.l.zh}`, `Rule ${i + 1}: ${r.l.en}`) })), L('按规则编号从小到大检查，只做第一条符合的。', 'Check the rules in number order. Apply only the first one that fits.')),
  ], n);
  const count = palette.map((c) => L(`${c.zh} ${idx(list, c).length} 根`, `${ce(c)} ${idx(list, c).length}`));
  return {
    title: L('防盗警报', 'Burglar Alarm'),
    lock: L('五根线，只能剪一根。剪错会触发警报，扣时间。', 'Five wires, and you may cut only one. The wrong one trips the alarm and costs time.'),
    input: { kind: 'choice', look: 'wires', options: [0, 1, 2, 3, 4].map((i) => ({ id: String(i + 1), zh: `剪第 ${i + 1} 根`, en: `Cut wire ${i + 1}` })) },
    answer: String(cut + 1),
    solution: L(`剪第 ${cut + 1} 根`, `Cut wire ${cut + 1}`),
    fragments,
    hints: [
      L('看得到线的人先报每种颜色有几根、最后一根是什么颜色。拿手册的人从规则 1 开始对，对上第一条就停。', 'Whoever sees the wires says how many there are of each colour, and the colour of the last one. Then check from rule 1 on and stop at the first rule that fits.'),
      L(`${count.map((c) => c.zh).join('、')}；最后一根是${list[4].zh}。规则 1 不符合，继续往下看。`, `${count.map((c) => c.en).join(', ')}; the last one is ${ce(list[4])}. Rule 1 does not fit, so go on.`),
      L(`第一条符合的是规则 ${hit + 1}：${rules[hit].l.zh}`, `The first rule that fits is rule ${hit + 1}: ${rules[hit].l.en}`),
    ],
  };
}

function culprit(rng, n, { people, traits, title, lock }) {
  let records;
  let guilty;
  let clues = null;
  while (!clues) {
    records = people.map((p) => ({ p, v: traits.map((t) => rng.int(t.values.length)) }));
    if (new Set(records.map((r) => r.v.join())).size !== records.length) continue;
    guilty = rng.pick(records);
    const pool = traits.flatMap((t, ti) => t.values.flatMap((val, vi) => (vi === guilty.v[ti] ? [] : [{ test: (r) => r.v[ti] !== vi, l: L(`那个人的${t.zh}不是「${val.zh}」。`, `The culprit's ${t.en} is not "${val.en}".`) }])));
    clues = pickClues(rng, records, pool, 3);
    if (clues?.length < 3) clues = null;
  }
  const { fragments } = deal(rng, [
    {
      title: L('人员档案', 'Personnel file'),
      head: null,
      rows: records,
      make: (rows) => ({
        lines: rows.map((r) => L(`${r.p.zh}：${traits.map((t, i) => `${t.zh} ${t.values[r.v[i]].zh}`).join('，')}`, `${r.p.en}: ${traits.map((t, i) => `${t.en} ${t.values[r.v[i]].en}`).join(', ')}`)),
        art: { k: 'files', people: rows.map((r) => ({ name: r.p, facts: traits.map((t, i) => [t, t.values[r.v[i]]]) })) },
      }),
    },
    notes(L('现场证据', 'Evidence'), clues),
  ], n);
  const left = narrow(records, clues);
  const who = (list) => names(list.map((r) => r.p));
  return {
    title,
    lock,
    input: { kind: 'choice', options: people },
    answer: guilty.p.id,
    solution: L(guilty.p.zh, guilty.p.en),
    solver: { records, clues },
    fragments,
    hints: [
      L('拿证据的人念一条，拿档案的人就划掉不符合的人。每条证据都念完，只会剩下一个。', 'Read one piece of evidence at a time; whoever holds files crosses out everyone who does not fit. In the end one person remains.'),
      L(`“${clues[0].l.zh}”这样就只剩：${who(left[0]).zh}。`, `"${clues[0].l.en}" That leaves: ${who(left[0]).en}.`),
      L(`念到倒数第二条，还剩：${who(left.at(-2)).zh}。最后一条证据：${clues.at(-1).l.zh}`, `Before the last piece of evidence these are left: ${who(left.at(-2)).en}. The last one says: ${clues.at(-1).l.en}`),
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
  let clues = null;
  while (!clues) {
    faces = Array.from({ length: 6 }, (_, i) => ({ id: String(i + 1), v: FACE.map((f) => rng.int(f.values.length)) }));
    if (new Set(faces.map((f) => f.v.join())).size !== 6) continue;
    guilty = rng.pick(faces);
    const pool = FACE.map((f, i) => ({ test: (x) => x.v[i] === guilty.v[i], l: L(`“那个人${f.values[guilty.v[i]][0]}。”`, `"The person ${f.values[guilty.v[i]][1]}."`) }));
    clues = pickClues(rng, faces, pool, 2);
  }
  const { fragments } = deal(rng, [
    {
      title: L('照片板', 'Photo board'),
      head: null,
      rows: faces,
      make: (rows) => ({ lines: rows.map((f) => L(`${f.id} 号：${f.v.map((v, k) => FACE[k].values[v][0]).join('，')}`, `Number ${f.id}: ${f.v.map((v, k) => FACE[k].values[v][1]).join(', ')}`)), art: { k: 'faces', faces: rows } }),
    },
    notes(L('目击者', 'Eyewitness'), clues),
  ], n);
  const left = narrow(faces, clues);
  const zh = (list) => list.map((f) => `${f.id} 号`).join('、');
  const en = (list) => list.map((f) => `number ${f.id}`).join(', ');
  return {
    title: title || L('认人墙', 'The Line-up'),
    lock: lock || L('口供说的是几号？', 'Which number do the witnesses describe?'),
    input: { kind: 'choice', look: 'numbers', options: faces.map((f) => ({ id: f.id, zh: `${f.id} 号`, en: `Number ${f.id}` })) },
    answer: guilty.id,
    solution: L(`${guilty.id} 号`, `Number ${guilty.id}`),
    solver: { records: faces.map((f) => ({ ...f, p: f })), clues },
    fragments,
    hints: [
      L('一条一条念口供，拿照片的人划掉不符合的号码。只要看四样：帽子、眼镜、胡子、脖子。', 'Read the statements one by one while whoever has the photos crosses out numbers. Only four things matter: hat, glasses, beard and neck.'),
      L(`${clues[0].l.zh}符合的只有：${zh(left[0])}。`, `${clues[0].l.en} Only these fit: ${en(left[0])}.`),
      L(`剩下 ${zh(left.at(-2))}。看最后一条口供：${clues.at(-1).l.zh}`, `Left: ${en(left.at(-2))}. Check the last statement: ${clues.at(-1).l.en}`),
    ],
  };
}

// ---- streets: one side has the map, the other the route ----
const SHOPS = [L('面包店', 'the bakery'), L('银行', 'the bank'), L('剧院', 'the theatre'), L('车站', 'the station'), L('药房', 'the chemist'), L('花店', 'the florist'), L('旅馆', 'the hotel'), L('教堂', 'the church'), L('邮局', 'the post office'), L('咖啡馆', 'the café'), L('裁缝店', 'the tailor')];
const HEAD = [{ dr: -1, dc: 0, zh: '北', en: 'north' }, { dr: 0, dc: 1, zh: '东', en: 'east' }, { dr: 1, dc: 0, zh: '南', en: 'south' }, { dr: 0, dc: -1, zh: '西', en: 'west' }];

function streets(rng, n) {
  const size = 5;
  let shops;
  let start;
  let path;
  let legs;
  for (;;) {
    const spots = rng.sample([...Array(size * size).keys()], SHOPS.length + 1).map((i) => ({ r: Math.floor(i / size), c: i % size }));
    shops = SHOPS.map((name, i) => ({ name, ...spots[i] }));
    start = { ...spots.at(-1), dir: rng.int(4) };
    let at = start;
    path = [start];
    legs = [];
    for (let k = 0; k < 4; k++) {
      const turn = k ? rng.pick([1, 3]) : 0;
      const dir = (at.dir + turn) % 4;
      const { dr, dc } = HEAD[dir];
      const far = [1, 2, 3].filter((d) => at.r + dr * d >= 0 && at.r + dr * d < size && at.c + dc * d >= 0 && at.c + dc * d < size);
      if (!far.length) break;
      const d = rng.pick(far);
      at = { r: at.r + dr * d, c: at.c + dc * d, dir };
      const shop = shops.find((x) => x.r === at.r && x.c === at.c);
      const how = shop && k < 3 && rng.next() < 0.8 ? L(`一直走到${shop.name.zh}`, `go on to ${shop.name.en}`) : L(`直走 ${d} 个路口`, `go straight for ${d} ${d > 1 ? 'crossings' : 'crossing'}`);
      const way = turn === 0 ? null : turn === 1 ? L('右转', 'turn right') : L('左转', 'turn left');
      legs.push({ shop: how.zh.startsWith('一直'), l: L(`第 ${k + 1} 段：${way ? `${way.zh}，` : ''}${how.zh}。`, `Part ${k + 1}: ${way ? `${way.en}, then ` : ''}${how.en}.`) });
      path.push(at);
    }
    if (legs.length === 4 && legs.some((l) => l.shop) && new Set(path.map((p) => `${p.r},${p.c}`)).size === 5) break;
  }
  const halves = [[0, 2], [3, 4]];
  const { fragments } = deal(rng, [
    {
      title: L('街区地图', 'Street map'),
      head: L('箭头是小偷离开的地方和面对的方向。上方是北', 'The arrow is where the thief left from, and which way they faced. North is up'),
      rows: halves,
      weight: 0.4,
      make: (rows) => {
        const covers = (r) => rows.some(([a, b]) => r >= a && r <= b);
        const marks = shops.filter((s) => covers(s.r)).sort((a, b) => a.r - b.r || a.c - b.c);
        const from = covers(start.r) ? start : null;
        return {
          lines: [from ? L(`起点在 ${'ABCDE'[from.r]}${from.c + 1}，面向${HEAD[from.dir].zh}`, `Start at ${'ABCDE'[from.r]}${from.c + 1}, facing ${HEAD[from.dir].en}`) : L('起点不在这一半地图上', 'The start is on the other half'), ...marks.map((s) => L(`${s.name.zh}在 ${'ABCDE'[s.r]}${s.c + 1}`, `${cap(s.name.en)}: ${'ABCDE'[s.r]}${s.c + 1}`))],
          art: { k: 'streets', size, marks, start: from, rows: [Math.min(...rows.map((x) => x[0])), Math.max(...rows.map((x) => x[1]))] },
        };
      },
    },
    notes(L('跟踪记录', 'Tail report'), legs, L('小偷走过的路，一段接一段', 'The way the thief went, part by part')),
  ], n);
  const cell = (p) => {
    const shop = shops.find((s) => s.r === p.r && s.c === p.c);
    const at = 'ABCDE'[p.r] + (p.c + 1);
    return L(shop ? `${at}（${shop.name.zh}）` : at, shop ? `${at} (${shop.name.en})` : at);
  };
  const face = (p) => HEAD[p.dir];
  const last = legs[3].l;
  return {
    title: L('街区追踪', 'The Chase'),
    lock: L('小偷最后停在哪个路口？在地图上点出来。', 'At which crossing did the thief stop? Tap it on the map.'),
    input: { kind: 'map', size },
    answer: `${path[4].r},${path[4].c}`,
    solution: L(`点 ${cell(path[4]).zh}`, `Tap ${cell(path[4]).en}`),
    fragments,
    hints: [
      L('有地图的人把手指放在箭头上，有记录的人一段一段念。左转、右转要从小偷面对的方向看，不是从你看地图的方向。', 'Whoever has the map: put a finger on the arrow while the others read out each part. Left and right are from the way the thief is facing, not from the way you hold the map.'),
      L(`起点是 ${cell(start).zh}，面向${face(start).zh}。第 1 段之后在 ${cell(path[1]).zh}，第 2 段之后在 ${cell(path[2]).zh}，面向${face(path[2]).zh}。`, `Start at ${cell(start).en}, facing ${face(start).en}. After part 1: ${cell(path[1]).en}. After part 2: ${cell(path[2]).en}, facing ${face(path[2]).en}.`),
      L(`第 3 段之后在 ${cell(path[3]).zh}，面向${face(path[3]).zh}。只剩${last.zh}`, `After part 3: ${cell(path[3]).en}, facing ${face(path[3]).en}. One part left. ${last.en}`),
    ],
  };
}

// ---- alibi: everybody tells the truth except one ----
const SUSPECTS = [I('zhou', '老周', 'Zhou'), I('ya', '小雅', 'Ya'), I('ming', '阿明', 'Ming'), I('chen', '陈医生', 'Dr. Chen'), I('he', '何律师', 'Mr. He'), I('lan', '兰姐', 'Lan'), I('bo', '伯恩', 'Byrne')];
const PLACES = [L('餐厅', 'the dining room'), L('酒吧', 'the bar'), L('花园', 'the garden'), L('图书室', 'the library'), L('台球室', 'the billiard room')];

function alibi(rng, n, { people = SUSPECTS, title, lock }) {
  const five5 = rng.sample(people, 5);
  const places = rng.sample(PLACES, 3);
  const hours = [L('9 点', 'nine'), L('10 点', 'ten')];
  const truth = five5.map(() => hours.map(() => rng.int(3)));
  const liar = rng.int(5);
  const when = rng.int(2);
  const said = truth.map((v) => [...v]);
  said[liar][when] = (truth[liar][when] + 1 + rng.int(2)) % 3;
  const seen = (h, p) => five5.filter((_, i) => truth[i][h] === p);
  const claims = five5.map((who, i) => ({ who, l: L(`${who.zh}：“9 点我在${places[said[i][0]].zh}，10 点我在${places[said[i][1]].zh}。”`, `${who.en}: "At nine I was in ${places[said[i][0]].en}, at ten in ${places[said[i][1]].en}."`) }));
  const logs = rng.shuffle(hours.flatMap((h, hi) => places.map((p, pi) => ({ h: hi, p: pi, who: seen(hi, pi) }))));
  const top = (r) => L(`${hours[r.h].zh}，${places[r.p].zh}`, `${cap(places[r.p].en.slice(4))} at ${hours[r.h].en}`);
  const { fragments, at } = deal(rng, [
    notes(L('口供', 'Statements'), claims, L('他们自己说的', 'In their own words')),
    { title: L('服务生的记录', 'Waiter\'s log'), head: L('那个时间真正在场的人', 'Who was really there at that time'), rows: logs, make: (rows) => ({ lines: rows.map((r) => L(`${top(r).zh}：${names(r.who).zh || '没有人'}`, `${top(r).en}: ${names(r.who).en || 'nobody'}`)), art: { k: 'cards', look: 'receipt', rows: rows.map((r) => ({ top: top(r), items: r.who })) } }) },
  ], n);
  const honest = five5.filter((_, i) => i !== liar);
  const pair = [five5[liar], honest[0]];
  const log = logs.find((r) => r.h === when && r.p === said[liar][when]);
  const shown = rng.shuffle(pair);
  return {
    title: title || L('谁在说谎', 'Who Is Lying?'),
    lock: lock || L('五个人里有一个说了谎。是谁？', 'One of the five is lying. Who?'),
    input: { kind: 'choice', options: rng.shuffle(five5) },
    answer: five5[liar].id,
    solution: L(five5[liar].zh, five5[liar].en),
    fragments,
    hints: [
      L('一个人一个人对：他说自己 9 点在哪里，就去查那个地方 9 点的记录有没有他的名字。10 点也一样。名字不在，就是说谎。', 'Check one person at a time. They say where they were at nine: is their name in the log for that place at nine? Same for ten. If the name is missing, they lied.'),
      L(`${names(honest.slice(1)).zh}的两句话都对得上，可以排除。`, `Everything ${names(honest.slice(1)).en} said checks out. Rule them out.`),
      L(`剩下${names(shown).zh}。去查${at(log).zh}里“${top(log).zh}”那一格，看少了谁。`, `Left: ${names(shown).en}. Look at "${top(log).en}" in ${at(log).en} and see who is missing.`),
    ],
  };
}

export const DETECTIVE = { clock, timeline, wires, culprit, lineup, streets, alibi };
