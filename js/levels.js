// Story lines, the tutorial, and generated cases (daily and cold).
// Add a level by appending to a line's `levels`; add whole lines with registerLines().
import { generate, makeRng } from './puzzles.js';

export const L = (zh, en) => ({ zh, en });
export const I = (id, zh, en) => ({ id, zh, en });
export const trait = (id, zh, en, values) => ({ id, zh, en, values: values.map(([z, e]) => L(z, e)) });

const tapes = [I('a', '第一次实验', 'First trial'), I('b', '回声出现', 'The echo appears'), I('c', '研究员失踪', 'The disappearance'), I('d', '档案封存', 'Archive sealed')];
const boot = [I('a', '主电源', 'Main power'), I('b', '冷却泵', 'Coolant pump'), I('c', '氧气循环', 'Oxygen loop'), I('d', '导航电脑', 'Nav computer'), I('e', '舱门控制', 'Hatch control')];
const night = [I('a', '晚宴结束', 'Dinner ends'), I('b', '灯光熄灭', 'Lights go out'), I('c', '玻璃碎裂', 'Glass breaks'), I('d', '钟敲十二下', 'Clock strikes twelve'), I('e', '后门打开', 'Back door opens')];
const core = [I('a', '记录', 'Record'), I('b', '复制', 'Copy'), I('c', '回放', 'Replay'), I('d', '篡改', 'Alter'), I('e', '清除', 'Erase')];

export const THEMES = {
  archive: { kit: 'archive', floor: 0x6b4a30, wall: 0x8c7a5c, trim: 0x4a3122, accent: 0xe8a24a, fog: 0x140e0a, lamp: 0xffd9a0, sky: 0x6f86b8, window: 'none', rug: 0x5a2426, ambient: 0.9, exposure: 1.1, music: 'archive' },
  station: { kit: 'station', floor: 0x3c4a59, wall: 0x74879a, trim: 0x46566a, accent: 0x35c8e8, fog: 0x060b14, lamp: 0xd6f1ff, sky: 0x4c86d8, window: 'stars', ambient: 0.75, exposure: 1.05, music: 'station' },
  detective: { kit: 'noir', floor: 0xb9ad98, wall: 0x3d2f55, motif: 0x6b5590, trim: 0x3a2022, accent: 0xe0627e, fog: 0x0e0914, lamp: 0xffc98a, sky: 0x7f93dc, window: 'rain', rug: 0x3a1a3e, curtain: 0x6e1f36, ambient: 0.8, exposure: 1.12, music: 'noir' },
};

export const LINES = [
  {
    id: 'archive',
    name: L('回声档案', 'The Echo Archive'),
    blurb: L('一座废弃的研究档案馆，仍在重复某个人的声音。', 'An abandoned research archive still repeats someone\'s voice.'),
    theme: THEMES.archive,
    free: 2, // where ads run, the cases after this many are sealed until an ad or three stars open them
    levels: [
      {
        id: 'archive-1',
        name: L('失踪的研究员', 'The Missing Researcher'),
        intro: L('林博士失踪三天了。你们进入档案馆，身后的门自动锁上。', 'Dr. Lin has been missing for three days. You enter the archive and the door locks behind you.'),
        outro: L('最后一间房里只有一张工牌，背面写着：“回声不是声音，是记忆。”', 'The last room holds only a name badge. On the back: "The echo is not a sound. It is a memory."'),
        memo: L('林博士的录音，第 1 段：“我对着空房间说了晚安。第二天早上，房间回答了我。”', 'Dr. Lin, recording 1: "I said goodnight to an empty room. In the morning, the room answered."'),
        puzzles: [{ type: 'glyph', params: { length: 4 } }, { type: 'colors', params: { length: 4 } }],
      },
      {
        id: 'archive-2',
        name: L('封存层', 'The Sealed Floor'),
        intro: L('地下封存层的录音带被打乱了。只有按正确顺序播放，门才会开。', 'The tapes on the sealed floor are out of order. Only the right sequence opens the way.'),
        outro: L('录音的最后，林博士说：“如果你听到这里，它已经记住你了。”', 'At the end of the tape Dr. Lin says: "If you hear this, it already remembers you."'),
        memo: L('林博士的录音，第 2 段：“它学会了我的笑声。学得比我还像。”', 'Dr. Lin, recording 2: "It has learned my laugh. It does it better than I do."'),
        puzzles: [
          { type: 'order', params: { items: tapes, title: L('录音带机', 'Tape Deck'), lock: L('按事件发生顺序播放四卷录音带。', 'Play the four tapes in the order the events happened.') } },
          { type: 'cipher', params: { words: ['ECHO', 'VAULT', 'MEMORY', 'MIRROR'] } },
          { type: 'maze', params: {} },
        ],
      },
      {
        id: 'archive-3',
        name: L('回声核心', 'The Echo Core'),
        intro: L('核心机房在你们脚下。它会模仿你们说过的话。小心分辨。', 'The core room hums below you. It imitates what you say. Listen carefully.'),
        outro: L('核心停止运转。无线电里传来林博士的声音，这一次，不是回放。', 'The core goes silent. Dr. Lin\'s voice comes over the radio, and this time it is not a replay.'),
        memo: L('林博士的录音，第 3 段：“别关掉它。先问它，它在模仿谁。”', 'Dr. Lin, recording 3: "Do not switch it off. First ask it who it is imitating."'),
        puzzles: [
          { type: 'morse', params: { words: ['CORE', 'FILE', 'BELL', 'SAFE'] } },
          { type: 'punch', params: {} },
          { type: 'switches', params: {} },
          { type: 'order', params: { items: core, title: L('核心指令序列', 'Core Command Sequence'), lock: L('按正确顺序输入五条指令来关闭核心。', 'Enter the five commands in order to shut the core down.') } },
        ],
      },
    ],
  },
  {
    id: 'station',
    name: L('极光空间站', 'Station Aurora'),
    blurb: L('空间站失联，氧气在减少。靠通讯把它修好。', 'The station has gone dark and the air is thinning. Talk your way out.'),
    theme: THEMES.station,
    free: 1,
    levels: [
      {
        id: 'station-1',
        name: L('全站断电', 'Blackout'),
        intro: L('一场撞击之后，整个空间站断电了。先把灯点亮。', 'After an impact the whole station lost power. Get the lights back.'),
        outro: L('电力恢复。监控显示：撞击之前，有人从内部打开过货舱。', 'Power returns. The logs show someone opened the cargo bay from inside before the impact.'),
        memo: L('船员日志 211：“夜班时听见有人敲舱门。从外面敲。”', 'Crew log 211: "On night shift I heard knocking on the hatch. From the outside."'),
        puzzles: [{ type: 'wave', params: {} }, { type: 'math', params: {} }],
      },
      {
        id: 'station-2',
        name: L('氧气舱', 'Oxygen Deck'),
        intro: L('氧气循环停了。重启顺序错一步，系统就会锁死。', 'The oxygen loop is down. One wrong restart step and it locks up.'),
        outro: L('空气回来了。通讯阵列收到一段来自空舱的求救信号。', 'Air flows again. The array picks up a distress call from an empty module.'),
        memo: L('船员日志 214：“名单上有六个人。氧气的消耗量是七个人的。”', 'Crew log 214: "There are six names on the roster. We are using oxygen for seven."'),
        puzzles: [
          { type: 'order', params: { items: boot, title: L('重启控制台', 'Restart Console'), lock: L('按正确顺序启动五个系统。', 'Start the five systems in the right order.') } },
          { type: 'wires', params: {} },
          { type: 'morse', params: { words: ['HELP', 'DOCK', 'VENT', 'LAMP'] } },
        ],
      },
      {
        id: 'station-3',
        name: L('逃生舱', 'Escape Pod'),
        intro: L('反应堆过热。逃生舱只认得完整的发射授权。', 'The reactor is overheating. The pod only accepts a complete launch authorisation.'),
        outro: L('逃生舱脱离。舷窗外，空间站的灯按摩斯电码闪着：“谢谢”。', 'The pod breaks away. Behind you the station lights blink THANK YOU in Morse.'),
        memo: L('船员日志 219：“第七个人不需要座位。它说它可以住在广播里。”', 'Crew log 219: "The seventh one does not need a seat. It says it can live in the radio."'),
        puzzles: [
          { type: 'cipher', params: { words: ['ORBIT', 'COMET', 'ESCAPE', 'SIGNAL'] } },
          { type: 'maze', params: {} },
          { type: 'switches', params: {} },
          { type: 'colors', params: { length: 5 } },
        ],
      },
    ],
  },
  {
    id: 'detective',
    name: L('午夜侦探', 'Midnight Detective'),
    blurb: L('搜证、对口供、推理。真相藏在几个人的说法之间。', 'Gather evidence and compare accounts. The truth sits between them.'),
    theme: THEMES.detective,
    free: 1,
    levels: [
      {
        id: 'detective-1',
        name: L('午夜书房', 'The Midnight Study'),
        intro: L('富商的书房被闯入，保险箱里的信不见了。', 'A merchant\'s study was broken into and a letter is gone from the safe.'),
        outro: L('信找到了，但里面是空白的。偷信的人只是替别人跑腿。', 'You recover the letter, but it is blank. The thief was only a courier.'),
        memo: L('夹在书里的便条：“把信纸放在耳边，你会听见写信的人。”', 'A note between two books: "Hold the letter to your ear and you will hear who wrote it."'),
        puzzles: [
          { type: 'clock', params: {} },
          {
            type: 'culprit',
            params: {
              title: L('指认嫌疑人', 'Name the Suspect'),
              lock: L('谁闯进了书房？指认错误会浪费宝贵时间。', 'Who broke into the study? A wrong accusation costs time.'),
              people: [I('butler', '管家老周', 'Zhou the butler'), I('niece', '侄女小雅', 'Ya the niece'), I('doctor', '陈医生', 'Dr. Chen'), I('driver', '司机阿明', 'Ming the driver')],
              traits: [trait('shoe', '鞋子', 'shoes', [['皮鞋', 'leather'], ['布鞋', 'cloth'], ['运动鞋', 'sneakers']]), trait('glove', '手套', 'gloves', [['白色', 'white'], ['黑色', 'black'], ['没戴', 'none']])],
            },
          },
        ],
      },
      {
        id: 'detective-2',
        name: L('失窃的画廊', 'The Gallery Theft'),
        intro: L('开幕之夜，名画《回声》在停电的五分钟里消失了。', 'On opening night the painting "Echo" vanished during a five-minute blackout.'),
        outro: L('画框背面贴着一张收据，签名的是画廊主人自己。', 'A receipt is taped behind the frame, signed by the gallery owner.'),
        memo: L('画展手册的批注：“这幅画没有作者。每个看过它的人，都记得自己画过它。”', 'A pencilled note in the catalogue: "No one painted it. Everyone who has seen it remembers painting it."'),
        puzzles: [
          { type: 'order', params: { items: night, title: L('时间线白板', 'Timeline Board'), lock: L('把案发当晚的五件事按顺序排好。', 'Put the five events of that night in order.') } },
          { type: 'wires', params: {} },
          { type: 'lineup', params: { title: L('画廊监控照片', 'Gallery Photo Board'), lock: L('停电时拿走画的是几号？', 'Which number took the painting during the blackout?') } },
        ],
      },
      {
        id: 'detective-3',
        name: L('最后的证词', 'The Last Testimony'),
        intro: L('所有线索指向一栋老宅。幕后的人正准备销毁证据。', 'Every lead points to one old house, where someone is about to destroy the evidence.'),
        outro: L('账本到手，案子结了。最后一页写着一个名字：ECHO。', 'You have the ledger and the case is closed. The last page holds one word: ECHO.'),
        memo: L('账本最后一页：“付款人：调查局。日期：明天。”', 'The last page of the ledger: "Paid by: the Bureau. Date: tomorrow."'),
        puzzles: [
          { type: 'grid', params: { words: ['CLUE', 'DOOR', 'ROOM', 'TRUTH'] } },
          { type: 'punch', params: {} },
          { type: 'cipher', params: { words: ['ALIBI', 'WITNESS', 'LANTERN', 'PRISM'] } },
          {
            type: 'culprit',
            params: {
              title: L('指认幕后主使', 'Name the Mastermind'),
              lock: L('最后一次指认。想清楚。', 'The final accusation. Be sure.'),
              people: [I('owner', '画廊主人', 'Gallery owner'), I('merchant', '富商', 'The merchant'), I('lawyer', '律师', 'The lawyer'), I('widow', '遗孀', 'The widow'), I('banker', '银行家', 'The banker'), I('editor', '报社编辑', 'The editor')],
              traits: [trait('drink', '饮料', 'drink', [['茶', 'tea'], ['咖啡', 'coffee'], ['红酒', 'wine']]), trait('hand', '惯用手', 'writing hand', [['左手', 'left'], ['右手', 'right']]), trait('arrive', '到达时间', 'arrival', [['八点', 'eight'], ['九点', 'nine'], ['十点', 'ten']])],
            },
          },
        ],
      },
    ],
  },
];

export function registerLines(lines) {
  for (const line of lines) if (!LINES.some((l) => l.id === line.id)) LINES.push(line);
}

export const MATCH_SECONDS = 20 * 60;
export const WRONG_PENALTY_SECONDS = 30;
export const HINT_DELAY_SECONDS = 60;
export const DAILY_FIRST = '2026-12-22';

const tutorialLine = { id: 'tutorial', name: L('入职测试', 'Entrance Test'), theme: THEMES.archive, levels: [] };
const TUTORIAL = {
  id: 'tutorial',
  name: L('入职测试', 'Entrance Test'),
  intro: L('欢迎来到盲区调查局。每个人都有盲区，所以我们带着三片镜片。', 'Welcome to the Blindspot Bureau. Everyone has a blind spot, so we carry three lenses.'),
  outro: L('测试通过。桌上已经放着你的第一份档案。', 'You passed. Your first case file is already on the desk.'),
  untimed: true,
  puzzles: [{ type: 'glyph', params: { length: 3 } }],
  line: tutorialLine,
  index: 0,
};
tutorialLine.levels.push(TUTORIAL);

// ---- generated cases ----
const pool = () => [
  { type: 'glyph', params: { length: 5 } },
  { type: 'colors', params: { length: 5 } },
  { type: 'cipher', params: {} },
  { type: 'morse', params: {} },
  { type: 'grid', params: {} },
  { type: 'math', params: {} },
  { type: 'wires', params: {} },
  { type: 'switches', params: {} },
  { type: 'maze', params: {} },
  { type: 'wave', params: {} },
  { type: 'clock', params: {} },
  { type: 'punch', params: {} },
  { type: 'lineup', params: {} },
  { type: 'order', params: { items: night, title: L('时间线白板', 'Timeline Board'), lock: L('把当晚的五件事按顺序排好。', 'Put the five events of that night in order.') } },
];
const WHAT = [L('怀表', 'Pocket Watch'), L('电报', 'Telegram'), L('钥匙', 'Key'), L('乐谱', 'Score'), L('雨伞', 'Umbrella'), L('底片', 'Negative'), L('棋子', 'Chess Piece'), L('船票', 'Ferry Ticket'), L('口琴', 'Harmonica'), L('地图', 'Map')];
const HOW = [L('消失的', 'The Vanished'), L('午夜的', 'The Midnight'), L('沉默的', 'The Silent'), L('烧焦的', 'The Scorched'), L('双重', 'The Double'), L('借来的', 'The Borrowed'), L('倒转的', 'The Reversed'), L('没寄出的', 'The Unsent')];

const cache = new Map();
function generated(id) {
  if (cache.has(id)) return cache.get(id);
  const daily = /^daily-(\d{4}-\d{2}-\d{2})$/.exec(id);
  const cold = /^cold-([123])-([A-Z0-9]{5})$/.exec(id);
  if (!daily && !cold) return null;
  const rng = makeRng(`case:${id}`);
  const rooms = daily ? 3 : Number(cold[1]) + 1;
  const theme = rng.pick(Object.values(THEMES));
  const how = rng.pick(HOW);
  const what = rng.pick(WHAT);
  const line = {
    id: daily ? 'daily' : 'cold',
    name: daily ? L('每日谜案', 'Daily Case') : L('悬案库', 'Cold Cases'),
    theme,
    levels: [],
  };
  const level = {
    id,
    line,
    index: 0,
    name: L(how.zh + what.zh, `${how.en} ${what.en}`),
    intro: daily
      ? L(`${daily[1]} 的案子。今天全世界的调查员拿到的都是同一份。`, `The case for ${daily[1]}. Every investigator in the world gets the same one today.`)
      : L('一份积了灰的悬案，每次打开都不一样。', 'A dusty cold case. It is different every time you open it.'),
    outro: L('结案。你在档案袋上盖了章。', 'Case closed. You stamp the folder.'),
    seconds: (daily ? 15 : 6 + rooms * 3) * 60,
    fixedSeed: daily ? id : null,
    puzzles: rng.sample(pool(), rooms),
  };
  line.levels.push(level);
  cache.set(id, level);
  return level;
}

export const today = () => new Date().toISOString().slice(0, 10);
export const dailyId = () => `daily-${today()}`;

export const allLevels = () => LINES.flatMap((line) => line.levels.map((level, index) => ({ ...level, index, line })));
export function getLevel(id) {
  if (id === 'tutorial') return TUTORIAL;
  return allLevels().find((l) => l.id === id) || generated(String(id));
}

export const levelSeconds = (level) => level.seconds || MATCH_SECONDS;

export function buildPuzzles(levelId, seed, players) {
  return getLevel(levelId).puzzles.map((p, i) => generate(p.type, `${seed}:${levelId}:${i}`, players, p.params));
}

export function isUnlocked(levelId, progress) {
  const level = getLevel(levelId);
  return level.index === 0 || Boolean(progress[level.line.levels[level.index - 1].id]);
}

/**
 * Whether a case can be played: 'locked' until the one before it is closed; then, where rewarded ads run,
 * 'sealed' until it is opened with an ad or with three stars on the case before; otherwise 'open'.
 */
export function caseAccess(levelId, { progress, unsealed, ads }) {
  if (!isUnlocked(levelId, progress)) return 'locked';
  const { line, index } = getLevel(levelId);
  if (!ads || index < (line.free ?? Infinity) || progress[levelId] || unsealed.includes(levelId)) return 'open';
  return progress[line.levels[index - 1].id] === 3 ? 'open' : 'sealed';
}
