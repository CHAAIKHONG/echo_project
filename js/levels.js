// Three story lines, three levels each. Add a level by appending to a line's `levels`.
import { generate } from './puzzles.js';

const L = (zh, en) => ({ zh, en });
const I = (id, zh, en) => ({ id, zh, en });

const tapes = [I('a', '第一次实验', 'First trial'), I('b', '回声出现', 'The echo appears'), I('c', '研究员失踪', 'The disappearance'), I('d', '档案封存', 'Archive sealed')];
const boot = [I('a', '主电源', 'Main power'), I('b', '冷却泵', 'Coolant pump'), I('c', '氧气循环', 'Oxygen loop'), I('d', '导航电脑', 'Nav computer'), I('e', '舱门控制', 'Hatch control')];
const night = [I('a', '晚宴结束', 'Dinner ends'), I('b', '灯光熄灭', 'Lights go out'), I('c', '玻璃碎裂', 'Glass breaks'), I('d', '钟敲十二下', 'Clock strikes twelve'), I('e', '后门打开', 'Back door opens')];
const core = [I('a', '记录', 'Record'), I('b', '复制', 'Copy'), I('c', '回放', 'Replay'), I('d', '篡改', 'Alter'), I('e', '清除', 'Erase')];

const t = (id, zh, en, values) => ({ id, zh, en, values: values.map(([z, e]) => L(z, e)) });

export const LINES = [
  {
    id: 'archive',
    name: L('回声档案', 'The Echo Archive'),
    blurb: L('一座废弃的研究档案馆，仍在重复着某个人的声音。', 'An abandoned research archive still repeats someone\'s voice.'),
    theme: { floor: 0x3a3128, wall: 0x6b5b49, accent: 0xe0a85a, fog: 0x17120d },
    levels: [
      {
        id: 'archive-1',
        name: L('失踪的研究员', 'The Missing Researcher'),
        intro: L('林博士失踪三天了。你们进入档案馆，身后的门自动锁上。', 'Dr. Lin has been missing for three days. You enter the archive and the door locks behind you.'),
        outro: L('在最后一间房里，你们找到她的工牌和一句话：“回声不是声音，是记忆。”', 'In the last room you find her badge and a note: "The echo is not a sound. It is a memory."'),
        puzzles: [{ type: 'glyph', params: { length: 4 } }, { type: 'colors', params: { length: 4 } }],
      },
      {
        id: 'archive-2',
        name: L('封存层', 'The Sealed Floor'),
        intro: L('地下封存层的录音带被打乱了。只有按正确顺序播放，门才会开。', 'The tapes on the sealed floor are out of order. Only the right sequence opens the way.'),
        outro: L('录音的最后，林博士说：“如果你听到这里，它已经记住你了。”', 'At the end of the tape Dr. Lin says: "If you hear this, it already remembers you."'),
        puzzles: [
          { type: 'order', params: { items: tapes, title: L('录音带机', 'Tape Deck'), lock: L('按事件发生顺序播放四卷录音带。', 'Play the four tapes in the order the events happened.') } },
          { type: 'cipher', params: { words: ['ECHO', 'VAULT', 'MEMORY', 'MIRROR'] } },
          { type: 'grid', params: {} },
        ],
      },
      {
        id: 'archive-3',
        name: L('回声核心', 'The Echo Core'),
        intro: L('核心机房在你们脚下。它会模仿你们说过的话。小心分辨。', 'The core room hums below you. It imitates what you say. Listen carefully.'),
        outro: L('核心停止运转。无线电里传来林博士的声音，这一次，不是回放。', 'The core goes silent. Dr. Lin\'s voice comes over the radio, and this time it is not a replay.'),
        puzzles: [
          { type: 'morse', params: { words: ['CORE', 'FILE', 'BELL', 'SAFE'] } },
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
    theme: { floor: 0x1d2a38, wall: 0x3d5570, accent: 0x4fd6ff, fog: 0x070d16 },
    levels: [
      {
        id: 'station-1',
        name: L('全站断电', 'Blackout'),
        intro: L('一场撞击之后，整个空间站断电了。先把灯点亮。', 'After an impact the whole station lost power. Get the lights back.'),
        outro: L('电力恢复。监控画面显示：撞击之前，有人从内部打开过货舱。', 'Power returns. The logs show someone opened the cargo bay from inside before the impact.'),
        puzzles: [{ type: 'switches', params: {} }, { type: 'math', params: {} }],
      },
      {
        id: 'station-2',
        name: L('氧气舱', 'Oxygen Deck'),
        intro: L('氧气循环停了。重启顺序错一步，系统就会锁死。', 'The oxygen loop is down. One wrong restart step and it locks up.'),
        outro: L('空气回来了。通讯阵列收到一段来自空舱的求救信号。', 'Air flows again. The array picks up a distress call from an empty module.'),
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
        puzzles: [
          { type: 'cipher', params: { words: ['ORBIT', 'COMET', 'ESCAPE', 'SIGNAL'] } },
          { type: 'grid', params: { words: ['NOVA', 'GATE', 'EXIT', 'MOON'] } },
          { type: 'colors', params: { length: 5 } },
        ],
      },
    ],
  },
  {
    id: 'detective',
    name: L('午夜侦探', 'Midnight Detective'),
    blurb: L('搜证、对口供、推理。真相藏在几个人的说法之间。', 'Gather evidence and compare accounts. The truth sits between them.'),
    theme: { floor: 0x2e1f2b, wall: 0x5a3b52, accent: 0xd4607a, fog: 0x120a11 },
    levels: [
      {
        id: 'detective-1',
        name: L('午夜书房', 'The Midnight Study'),
        intro: L('富商的书房被闯入，保险箱里的信不见了。', 'A merchant\'s study was broken into and a letter is gone from the safe.'),
        outro: L('信找到了，但里面是空白的。偷信的人只是替别人跑腿。', 'You recover the letter, but it is blank. The thief was only a courier.'),
        puzzles: [
          { type: 'glyph', params: { length: 4 } },
          {
            type: 'culprit',
            params: {
              title: L('指认嫌疑人', 'Name the Suspect'),
              lock: L('谁闯进了书房？指认错误会浪费宝贵时间。', 'Who broke into the study? A wrong accusation costs time.'),
              people: [I('butler', '管家老周', 'Zhou the butler'), I('niece', '侄女小雅', 'Ya the niece'), I('doctor', '陈医生', 'Dr. Chen'), I('driver', '司机阿明', 'Ming the driver')],
              traits: [t('shoe', '鞋子', 'shoes', [['皮鞋', 'leather'], ['布鞋', 'cloth'], ['运动鞋', 'sneakers']]), t('glove', '手套', 'gloves', [['白色', 'white'], ['黑色', 'black'], ['没戴', 'none']])],
            },
          },
        ],
      },
      {
        id: 'detective-2',
        name: L('失窃的画廊', 'The Gallery Theft'),
        intro: L('开幕之夜，名画《回声》在停电的五分钟里消失了。', 'On opening night the painting "Echo" vanished during a five-minute blackout.'),
        outro: L('画框背面贴着一张收据，签名的是画廊主人自己。', 'A receipt is taped behind the frame, signed by the gallery owner.'),
        puzzles: [
          { type: 'order', params: { items: night, title: L('时间线白板', 'Timeline Board'), lock: L('把案发当晚的五件事按顺序排好。', 'Put the five events of that night in order.') } },
          { type: 'wires', params: {} },
          {
            type: 'culprit',
            params: {
              title: L('指认窃贼', 'Name the Thief'),
              lock: L('停电时是谁拿走了画？', 'Who took the painting during the blackout?'),
              people: [I('curator', '策展人', 'The curator'), I('guard', '保安', 'The guard'), I('critic', '评论家', 'The critic'), I('painter', '画家', 'The painter'), I('waiter', '侍应', 'The waiter')],
              traits: [t('place', '位置', 'location', [['大厅', 'hall'], ['仓库', 'storeroom'], ['露台', 'terrace']]), t('item', '随身物品', 'item', [['雨伞', 'umbrella'], ['画筒', 'art tube'], ['托盘', 'tray']]), t('coat', '外套', 'coat', [['灰色', 'grey'], ['红色', 'red'], ['蓝色', 'blue']])],
            },
          },
        ],
      },
      {
        id: 'detective-3',
        name: L('最后的证词', 'The Last Testimony'),
        intro: L('所有线索指向一栋老宅。幕后的人正准备销毁证据。', 'Every lead points to one old house, where someone is about to destroy the evidence.'),
        outro: L('账本到手，案子结了。最后一页写着一个名字：ECHO。', 'You have the ledger and the case is closed. The last page holds one word: ECHO.'),
        puzzles: [
          { type: 'grid', params: { words: ['CLUE', 'DOOR', 'ROOM', 'TRUTH'] } },
          { type: 'cipher', params: { words: ['ALIBI', 'WITNESS', 'LANTERN', 'PRISM'] } },
          {
            type: 'culprit',
            params: {
              title: L('指认幕后主使', 'Name the Mastermind'),
              lock: L('最后一次指认。想清楚。', 'The final accusation. Be sure.'),
              people: [I('owner', '画廊主人', 'Gallery owner'), I('merchant', '富商', 'The merchant'), I('lawyer', '律师', 'The lawyer'), I('widow', '遗孀', 'The widow'), I('banker', '银行家', 'The banker'), I('editor', '报社编辑', 'The editor')],
              traits: [t('drink', '饮料', 'drink', [['茶', 'tea'], ['咖啡', 'coffee'], ['红酒', 'wine']]), t('hand', '惯用手', 'writing hand', [['左手', 'left'], ['右手', 'right']]), t('arrive', '到达时间', 'arrival', [['八点', 'eight'], ['九点', 'nine'], ['十点', 'ten']])],
            },
          },
        ],
      },
    ],
  },
];

export const ALL_LEVELS = LINES.flatMap((line) => line.levels.map((level, index) => ({ ...level, index, line })));
export const getLevel = (id) => ALL_LEVELS.find((l) => l.id === id);
export const MATCH_SECONDS = 20 * 60;
export const WRONG_PENALTY_SECONDS = 30;
export const HINT_DELAY_SECONDS = 60;

export function buildPuzzles(levelId, seed, players) {
  return getLevel(levelId).puzzles.map((p, i) => generate(p.type, `${seed}:${levelId}:${i}`, players, p.params));
}

export function isUnlocked(levelId, progress) {
  const level = getLevel(levelId);
  return level.index === 0 || Boolean(progress[level.line.levels[level.index - 1].id]);
}
