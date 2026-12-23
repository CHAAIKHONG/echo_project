// Story lines, the tutorial, and generated cases (daily and cold).
// Every theme has its own family of puzzles (see FAMILIES in puzzles.js); a story only uses those.
// Add a level by appending to a line's `levels`; add whole lines with registerLines().
import { FAMILIES, generate, makeRng } from './puzzles.js';
import { L, I } from './puzzle-kit.js';

export { L, I };
export const trait = (id, zh, en, values) => ({ id, zh, en, values: values.map(([z, e]) => L(z, e)) });

// nothing here has a natural order: only the clues can tell
const tapes = [I('a', '雨声', 'Rain'), I('b', '敲门声', 'Knocking'), I('c', '钢琴声', 'Piano'), I('d', '笑声', 'Laughter')];
const core = [I('a', '记录', 'Record'), I('b', '复制', 'Copy'), I('c', '回放', 'Replay'), I('d', '篡改', 'Alter'), I('e', '清除', 'Erase')];
const mending = [I('a', '蒸馏水', 'Distilled water'), I('b', '酒精', 'Alcohol'), I('c', '米浆', 'Rice paste'), I('d', '蜂蜡', 'Beeswax'), I('e', '纸浆', 'Paper pulp')];
const train = [I('a', '列车进隧道', 'The train enters the tunnel'), I('b', '车厢停电', 'The lights fail'), I('c', '有人拉了紧急刹车', 'The emergency brake is pulled'), I('d', '车窗被打开', 'A window is opened'), I('e', '餐车打烊', 'The dining car closes')];

const shoe = trait('shoe', '鞋子', 'shoes', [['皮鞋', 'leather'], ['布鞋', 'cloth'], ['运动鞋', 'sneakers']]);
const glove = trait('glove', '手套', 'gloves', [['白色', 'white'], ['黑色', 'black'], ['没戴', 'none']]);
const drink = trait('drink', '饮料', 'drink', [['茶', 'tea'], ['咖啡', 'coffee'], ['红酒', 'wine']]);
const hand = trait('hand', '惯用手', 'writing hand', [['左手', 'left'], ['右手', 'right']]);
const arrive = trait('arrive', '到达时间', 'arrival', [['八点', 'eight'], ['九点', 'nine'], ['十点', 'ten']]);
const household = [I('butler', '管家老周', 'Zhou the butler'), I('niece', '侄女小雅', 'Ya the niece'), I('doctor', '陈医生', 'Dr. Chen'), I('driver', '司机阿明', 'Ming the driver')];
const society = [I('owner', '画廊主人', 'Gallery owner'), I('merchant', '富商', 'The merchant'), I('lawyer', '律师', 'The lawyer'), I('widow', '遗孀', 'The widow'), I('banker', '银行家', 'The banker'), I('editor', '报社编辑', 'The editor')];

const tapeDeck = { items: tapes, title: L('录音带机', 'Tape Deck'), lock: L('按录制的先后顺序播放四卷录音带。', 'Play the four tapes in the order they were recorded.') };
const accuse = { title: L('指认嫌疑人', 'Name the Suspect'), lock: L('是谁？指认错误会浪费时间。', 'Who was it? A wrong accusation costs time.'), people: society, traits: [drink, hand, arrive] };

export const THEMES = {
  archive: { kit: 'archive', floor: 0x6b4a30, wall: 0x8c7a5c, trim: 0x4a3122, accent: 0xe8a24a, fog: 0x140e0a, lamp: 0xffd9a0, sky: 0x6f86b8, window: 'none', rug: 0x5a2426, ambient: 0.9, exposure: 1.1, music: 'archive' },
  station: { kit: 'station', floor: 0x3c4a59, wall: 0x74879a, trim: 0x46566a, accent: 0x35c8e8, fog: 0x060b14, lamp: 0xd6f1ff, sky: 0x4c86d8, window: 'stars', ambient: 0.75, exposure: 1.05, music: 'station' },
  detective: { kit: 'noir', floor: 0xb9ad98, wall: 0x3d2f55, motif: 0x6b5590, trim: 0x3a2022, accent: 0xe0627e, fog: 0x0e0914, lamp: 0xffc98a, sky: 0x7f93dc, window: 'rain', rug: 0x3a1a3e, curtain: 0x6e1f36, ambient: 0.8, exposure: 1.12, music: 'noir' },
  mine: { kit: 'mine', floor: 0x55422f, wall: 0x73614f, trim: 0x4b3524, accent: 0x58c9a0, crystal: 0x8c5be0, fog: 0x0b0807, lamp: 0xffbe72, sky: 0x5a86a8, window: 'none', ambient: 0.8, exposure: 1.18, music: 'mine' },
};

export const LINES = [
  {
    id: 'archive',
    name: L('回声档案', 'The Echo Archive'),
    blurb: L('旧档案馆里全是符号、打孔卡和录音带。有个声音还在重复。', 'An old archive full of symbols, punch cards and tapes. One voice keeps repeating.'),
    theme: THEMES.archive,
    picture: 'img/archive.jpg',
    free: 3, // where ads run, the cases after this many are sealed until an ad or three stars open them
    levels: [
      {
        id: 'archive-1',
        name: L('失踪的研究员', 'The Missing Researcher'),
        intro: L('林博士失踪三天了。你们进入档案馆，身后的门自动锁上。', 'Dr. Lin has been missing for three days. You enter the archive and the door locks behind you.'),
        outro: L('最后一间房里只有一张工牌，背面写着：“回声不是声音，是记忆。”', 'The last room holds only a name badge. On the back: "The echo is not a sound. It is a memory."'),
        memo: L('林博士的录音，第 1 段：“我对着空房间说了晚安。第二天早上，房间回答了我。”', 'Dr. Lin, recording 1: "I said goodnight to an empty room. In the morning, the room answered."'),
        puzzles: [{ type: 'glyph' }, { type: 'shelf' }],
      },
      {
        id: 'archive-2',
        name: L('封存层', 'The Sealed Floor'),
        intro: L('地下封存层的录音带被打乱了。只有按正确顺序播放，门才会开。', 'The tapes on the sealed floor are out of order. Only the right sequence opens the way.'),
        outro: L('录音的最后，林博士说：“如果你听到这里，它已经记住你了。”', 'At the end of the tape Dr. Lin says: "If you hear this, it already remembers you."'),
        memo: L('林博士的录音，第 2 段：“它学会了我的笑声。学得比我还像。”', 'Dr. Lin, recording 2: "It has learned my laugh. It does it better than I do."'),
        puzzles: [{ type: 'order', params: tapeDeck }, { type: 'cipher', params: { words: ['ECHO', 'VAULT', 'MEMORY', 'MIRROR'] } }, { type: 'register' }],
      },
      {
        id: 'archive-3',
        name: L('回声核心', 'The Echo Core'),
        intro: L('核心机房在你们脚下。它会模仿你们说过的话。小心分辨。', 'The core room hums below you. It imitates what you say. Listen carefully.'),
        outro: L('核心停止运转。无线电里传来林博士的声音，这一次，不是回放。', 'The core goes silent. Dr. Lin\'s voice comes over the radio, and this time it is not a replay.'),
        memo: L('林博士的录音，第 3 段：“别关掉它。先问它，它在模仿谁。”', 'Dr. Lin, recording 3: "Do not switch it off. First ask it who it is imitating."'),
        puzzles: [{ type: 'punch' }, { type: 'grid', params: { words: ['CORE', 'FILE', 'BELL', 'TRUTH'] } }, { type: 'glyph', params: { length: 5 } }, { type: 'order', params: { items: core, title: L('核心指令序列', 'Core Command Sequence'), lock: L('按正确顺序输入五条指令来关闭核心。', 'Enter the five commands in order to shut the core down.') } }],
      },
      {
        id: 'archive-4',
        name: L('夜班登记簿', 'The Night Register'),
        intro: L('核心关了，可是每天晚上还有人来动磁带。登记簿里有那个人的名字。', 'The core is off, yet someone still moves the tapes every night. The name is in the register.'),
        outro: L('你们翻到最早的一页。同一个签名，写在四十年前。', 'You turn to the oldest page. The same signature is there, forty years old.'),
        memo: L('夜班员的字条：“别在登记簿上签名。它会替你继续来上班。”', 'The night clerk\'s note: "Do not sign the register. It will keep coming to work for you."'),
        puzzles: [{ type: 'register' }, { type: 'shelf' }, { type: 'punch' }],
      },
      {
        id: 'archive-5',
        name: L('泡水的书库', 'The Flooded Stacks'),
        intro: L('水管爆了，下层书库泡在水里。先救出还能读的那几份。', 'A pipe has burst and the lower stacks are under water. Save the pages that can still be read.'),
        outro: L('最后一页干了，上面不是字，是一张这间房的平面图，还多画了一扇门。', 'The last page dries. It is not text but a plan of this room, with one door too many.'),
        memo: L('水渍下面的字：“我们把第八卷藏在没有门牌的房间。”', 'Words under a water stain: "We hid the eighth tape in the room without a number."'),
        puzzles: [{ type: 'grid', params: { words: ['DOOR', 'ROOM', 'PAGE', 'WATER'] } }, { type: 'order', params: { items: mending, title: L('修复台', 'Repair Bench'), lock: L('按配方的顺序加入五样材料。', 'Add the five materials in the order of the recipe.') } }, { type: 'shelf' }, { type: 'cipher', params: { words: ['PAPER', 'FLOOD', 'ARCHIVE', 'LANTERN'] } }],
      },
      {
        id: 'archive-6',
        name: L('第八卷录音带', 'The Eighth Tape'),
        intro: L('没有门牌的房间找到了。里面只有一台录音机，已经在转。', 'You have found the room without a number. Inside is one tape recorder, already running.'),
        outro: L('录音带播完。里面是你们今天说过的每一句话，录制日期是昨天。', 'The tape ends. It holds every word you said today. It is dated yesterday.'),
        memo: L('第八卷的标签：“给下一组调查员。不用害怕，你们会做得很好。”', 'Label on the eighth tape: "For the next team. Do not be afraid. You will do well."'),
        puzzles: [{ type: 'cipher', params: { words: ['LISTEN', 'REWIND', 'SILENCE', 'RECORD'] } }, { type: 'register' }, { type: 'punch' }, { type: 'glyph', params: { length: 6 } }],
      },
    ],
  },
  {
    id: 'station',
    name: L('极光空间站', 'Station Aurora'),
    blurb: L('空间站失联了。看星图、调天线、算氧气，把它修好。', 'The station has gone dark. Read star charts, tune antennas and mix air to save it.'),
    theme: THEMES.station,
    picture: 'img/station.jpg',
    free: 2, // where ads run, the cases after this many are sealed until an ad or three stars open them
    levels: [
      {
        id: 'station-1',
        name: L('全站断电', 'Blackout'),
        intro: L('一场撞击之后，整个空间站断电了。先把灯点亮。', 'After an impact the whole station lost power. Get the lights back.'),
        outro: L('电力恢复。监控显示：撞击之前，有人从内部打开过货舱。', 'Power returns. The logs show someone opened the cargo bay from inside before the impact.'),
        memo: L('船员日志 211：“夜班时听见有人敲舱门。从外面敲。”', 'Crew log 211: "On night shift I heard knocking on the hatch. From the outside."'),
        puzzles: [{ type: 'switches' }, { type: 'wave' }],
      },
      {
        id: 'station-2',
        name: L('氧气舱', 'Oxygen Deck'),
        intro: L('氧气在减少。混合比例错了，谁都不能呼吸。', 'The air is thinning. Get the mix wrong and nobody can breathe.'),
        outro: L('空气回来了。通讯阵列收到一段来自空舱的求救信号。', 'Air flows again. The array picks up a distress call from an empty module.'),
        memo: L('船员日志 214：“名单上有六个人。氧气的消耗量是七个人的。”', 'Crew log 214: "There are six names on the roster. We are using oxygen for seven."'),
        puzzles: [{ type: 'air' }, { type: 'stars' }, { type: 'morse', params: { words: ['HELP', 'DOCK', 'VENT', 'MARS'] } }],
      },
      {
        id: 'station-3',
        name: L('逃生舱', 'Escape Pod'),
        intro: L('反应堆过热。算好航线，手动对接，在它熔毁之前离开。', 'The reactor is overheating. Plot a course, dock by hand and leave before it melts.'),
        outro: L('逃生舱脱离。舷窗外，空间站的灯按摩斯电码闪着：“谢谢”。', 'The pod breaks away. Behind you the station lights blink THANK YOU in Morse.'),
        memo: L('船员日志 219：“第七个人不需要座位。它说它可以住在广播里。”', 'Crew log 219: "The seventh one does not need a seat. It says it can live in the radio."'),
        puzzles: [{ type: 'orbit' }, { type: 'switches' }, { type: 'stars' }, { type: 'dock' }],
      },
      {
        id: 'station-4',
        name: L('第七个船员', 'The Seventh Crew Member'),
        intro: L('救援队回到空间站，里面应该没有人了。可是雷达上有七个心跳。', 'A rescue team returns to the station. It should be empty, but the scanner counts seven heartbeats.'),
        outro: L('心跳来自天线。它一直在学你们呼吸的节奏。', 'The heartbeats come from the antenna. It has been learning the rhythm of your breath.'),
        memo: L('船员日志 230：“它问我，人为什么要睡觉。我说，为了醒来。”', 'Crew log 230: "It asked me why people sleep. I said: so that we can wake up."'),
        puzzles: [{ type: 'morse', params: { words: ['STAR', 'MOON', 'CREW', 'WAKE'] } }, { type: 'air' }, { type: 'wave' }],
      },
      {
        id: 'station-5',
        name: L('彗星的尾巴', 'In the Comet\'s Tail'),
        intro: L('空间站正飘进彗星的尾巴，冰粒打坏了导航。只能靠星星认路。', 'The station is drifting into a comet\'s tail and ice has broken the navigation. Steer by the stars.'),
        outro: L('你们穿过来了。冰晶在窗上冻成一行字：“往前，还有一站。”', 'You are through. Ice on the window has frozen into words: "One more stop ahead."'),
        memo: L('船员日志 241：“彗星经过时，所有的钟都慢了七秒。它说那是它的心跳。”', 'Crew log 241: "As the comet passed, every clock lost seven seconds. It said that was its heartbeat."'),
        puzzles: [{ type: 'stars' }, { type: 'orbit' }, { type: 'wave' }, { type: 'dock' }],
      },
      {
        id: 'station-6',
        name: L('回家的信号', 'A Signal Home'),
        intro: L('地球终于有回应了，但信号太弱。接通电源，对准方向，把它带回家。', 'Earth has answered at last, but the signal is weak. Restore power, find the direction and bring it home.'),
        outro: L('信号发出去了。二十分钟后，地球回答：“欢迎回家，七位。”', 'The signal is sent. Twenty minutes later Earth replies: "Welcome home, all seven of you."'),
        memo: L('船员日志，最后一页：“我把座位让给了它。它说，它想看看海。”', 'Crew log, last page: "I gave it my seat. It says it would like to see the sea."'),
        puzzles: [{ type: 'switches' }, { type: 'air' }, { type: 'orbit' }, { type: 'morse', params: { words: ['HOME', 'EARTH', 'ORBIT', 'LIGHT'] } }],
      },
    ],
  },
  {
    id: 'detective',
    name: L('午夜侦探', 'Midnight Detective'),
    blurb: L('对口供、查时间、追小偷。总有一个人在说谎。', 'Compare alibis, check the clocks, chase the thief. Somebody is always lying.'),
    theme: THEMES.detective,
    picture: 'img/detective.jpg',
    free: 2, // where ads run, the cases after this many are sealed until an ad or three stars open them
    levels: [
      {
        id: 'detective-1',
        name: L('午夜书房', 'The Midnight Study'),
        intro: L('富商的书房被闯入，保险箱里的信不见了。', 'A merchant\'s study was broken into and a letter is gone from the safe.'),
        outro: L('信找到了，但里面是空白的。偷信的人只是替别人跑腿。', 'You recover the letter, but it is blank. The thief was only a courier.'),
        memo: L('夹在书里的便条：“把信纸放在耳边，你会听见写信的人。”', 'A note between two books: "Hold the letter to your ear and you will hear who wrote it."'),
        puzzles: [{ type: 'clock' }, { type: 'culprit', params: { title: L('指认嫌疑人', 'Name the Suspect'), lock: L('谁闯进了书房？指认错误会浪费时间。', 'Who broke into the study? A wrong accusation costs time.'), people: household, traits: [shoe, glove] } }],
      },
      {
        id: 'detective-2',
        name: L('失窃的画廊', 'The Gallery Theft'),
        intro: L('开幕之夜，名画《回声》在停电的五分钟里消失了。', 'On opening night the painting "Echo" vanished during a five-minute blackout.'),
        outro: L('画框背面贴着一张收据，签名的是画廊主人自己。', 'A receipt is taped behind the frame, signed by the gallery owner.'),
        memo: L('画展手册的批注：“这幅画没有作者。每个看过它的人，都记得自己画过它。”', 'A pencilled note in the catalogue: "No one painted it. Everyone who has seen it remembers painting it."'),
        puzzles: [{ type: 'wires' }, { type: 'timeline' }, { type: 'lineup', params: { title: L('画廊监控照片', 'Gallery Photo Board'), lock: L('停电时拿走画的是几号？', 'Which number took the painting during the blackout?') } }],
      },
      {
        id: 'detective-3',
        name: L('最后的证词', 'The Last Testimony'),
        intro: L('所有线索指向一栋老宅。幕后的人正准备销毁证据。', 'Every lead points to one old house, where someone is about to destroy the evidence.'),
        outro: L('账本到手，案子结了。最后一页写着一个名字：ECHO。', 'You have the ledger and the case is closed. The last page holds one word: ECHO.'),
        memo: L('账本最后一页：“付款人：调查局。日期：明天。”', 'The last page of the ledger: "Paid by: the Bureau. Date: tomorrow."'),
        puzzles: [{ type: 'streets' }, { type: 'alibi' }, { type: 'clock' }, { type: 'culprit', params: { ...accuse, title: L('指认幕后主使', 'Name the Mastermind'), lock: L('最后一次指认。想清楚。', 'The final accusation. Be sure.') } }],
      },
      {
        id: 'detective-4',
        name: L('夜班列车', 'The Night Train'),
        intro: L('夜班列车上有一位乘客不见了。列车一站都没有停过。', 'A passenger has vanished from the night train. The train has not stopped once.'),
        outro: L('乘客坐在驾驶室里。他说，是列车自己请他来的。', 'The passenger is sitting in the driver\'s cab. He says the train invited him.'),
        memo: L('车票背面：“本票只能用一次。请问您要去哪一个昨天？”', 'On the back of a ticket: "Valid once. Which yesterday would you like to travel to?"'),
        puzzles: [{ type: 'alibi' }, { type: 'timeline', params: { items: train, title: L('列车事件表', 'Train Log'), lock: L('把列车上的五件事从早到晚排好。', 'Put the five events on the train in order.') } }, { type: 'streets' }],
      },
      {
        id: 'detective-5',
        name: L('假面舞会', 'The Masked Ball'),
        intro: L('舞会上，女主人的项链在一支舞的时间里消失了。每个人都戴着面具。', 'At the ball, the hostess lost her necklace in the time of one dance. Everyone wears a mask.'),
        outro: L('项链在一张没有人戴的面具里面。那张面具在笑。', 'The necklace is inside a mask that nobody was wearing. The mask is smiling.'),
        memo: L('舞伴卡：“第七支舞留给没有收到请帖的人。”', 'A dance card: "The seventh dance is for the guest who was not invited."'),
        puzzles: [{ type: 'wires' }, { type: 'lineup' }, { type: 'alibi' }, { type: 'culprit', params: accuse }],
      },
      {
        id: 'detective-6',
        name: L('空白的信', 'The Blank Letter'),
        intro: L('那封空白的信又出现了，这次寄到调查局。寄信人今晚就在城里。', 'The blank letter is back, this time addressed to the Bureau. Whoever sent it is in town tonight.'),
        outro: L('你们把信放在耳边。里面是一个很熟的声音，在念你们的名字。', 'You hold the letter to your ear. A voice you know well is reading out your names.'),
        memo: L('信封里的邮戳：“寄出：今晚。收到：第一个案子那天。”', 'The postmark: "Sent: tonight. Received: the day of your first case."'),
        puzzles: [{ type: 'clock' }, { type: 'streets' }, { type: 'timeline' }, { type: 'lineup', params: { title: L('邮局监控照片', 'Post Office Photos'), lock: L('寄信的人是几号？', 'Which number posted the letter?') } }],
      },
    ],
  },
  {
    id: 'mine',
    name: L('七号矿井', 'Shaft Seven'),
    blurb: L('关了四十年的矿井，夜里还有钟声。认矿石、过地磅、扳道岔。', 'A mine closed for forty years still rings its bell at night. Name ores, weigh carts, switch tracks.'),
    theme: THEMES.mine,
    picture: 'img/mine.jpg',
    free: 2, // where ads run, the cases after this many are sealed until an ad or three stars open them
    levels: [
      {
        id: 'mine-1',
        name: L('井口的钟声', 'The Bell at the Shaft'),
        intro: L('七号矿井关了四十年。昨晚，井口的钟自己响了。', 'Shaft Seven has been closed for forty years. Last night its bell rang by itself.'),
        outro: L('罐笼到了底层。里面有一盏灯，还是热的。', 'The cage reaches the bottom. Inside is a lamp, still warm.'),
        memo: L('矿工日记，第 1 页：“在井下喊一声，回来的是两声。”', 'Miner\'s diary, page 1: "Call once down here, and two calls come back."'),
        puzzles: [{ type: 'lift' }, { type: 'ore' }],
      },
      {
        id: 'mine-2',
        name: L('塌方', 'The Cave-in'),
        intro: L('身后的坑道塌了。只能往更深处走，找另一条出路。', 'The tunnel behind you has collapsed. The only way out is further in.'),
        outro: L('你们从旧通风井看见天空。井壁上刻着今天的日期。', 'Through an old air shaft you can see the sky. Today\'s date is carved into the wall.'),
        memo: L('矿工日记，第 9 页：“石头会记住最后一个碰它的人。”', 'Miner\'s diary, page 9: "A stone remembers the last person who touched it."'),
        puzzles: [{ type: 'maze' }, { type: 'junction' }, { type: 'strata' }],
      },
      {
        id: 'mine-3',
        name: L('蓝色矿脉', 'The Blue Vein'),
        intro: L('旧地图上有一条蓝线，不是河。化验员在上面写了三个问号。', 'There is a blue line on the old map, and it is not a river. The assayer put three question marks on it.'),
        outro: L('矿脉在灯光下变成蓝色。靠近的时候，它会轻轻地响。', 'The vein turns blue in the lamplight. When you come close, it hums.'),
        memo: L('化验单：“成分：铜、水、碳，还有一段说话声。”', 'Assay sheet: "Contains copper, water, carbon, and a few words of speech."'),
        puzzles: [{ type: 'ore' }, { type: 'scale' }, { type: 'maze' }, { type: 'gems' }],
      },
      {
        id: 'mine-4',
        name: L('幽灵矿车', 'The Ghost Cart'),
        intro: L('每天半夜有一辆矿车自己开出来，车上装满矿石，没有司机。', 'Every midnight a cart rolls out by itself, full of ore, with nobody driving.'),
        outro: L('你们跟到终点。地磅上写着：“谢谢。今天的份够了。”', 'You follow it to the end of the line. The scale reads: "Thank you. That is enough for today."'),
        memo: L('调度员的字条：“别去停它。它在还债。”', 'The dispatcher\'s note: "Do not stop it. It is paying off a debt."'),
        puzzles: [{ type: 'junction' }, { type: 'scale' }, { type: 'lift' }],
      },
      {
        id: 'mine-5',
        name: L('水晶洞', 'The Crystal Cave'),
        intro: L('钻机打穿了一个空洞，里面全是水晶。每一颗都映着不同的人影。', 'The drill broke into a cavity full of crystals. Each one shows a different face.'),
        outro: L('你们把水晶放回原位。人影一个一个走了，只剩下你们自己的。', 'You put the crystals back. One by one the faces leave, until only yours are left.'),
        memo: L('矿工日记，第 31 页：“最大的那颗里面，我看见自己还在井上。”', 'Miner\'s diary, page 31: "In the largest one I saw myself, still above ground."'),
        puzzles: [{ type: 'strata' }, { type: 'ore' }, { type: 'gems' }, { type: 'scale' }],
      },
      {
        id: 'mine-6',
        name: L('最深的一层', 'The Deepest Level'),
        intro: L('井口的牌子只写到第九层。钟声是从第十层传来的。', 'The sign at the shaft stops at level nine. The bell is ringing from level ten.'),
        outro: L('第十层是一间小小的办公室。桌上有四十年的下班卡，全部是你们的名字。', 'Level ten is a small office. On the desk are forty years of time cards, all with your names.'),
        memo: L('矿工日记，最后一页：“换班的人来了。声音和我一模一样。”', 'Miner\'s diary, last page: "My relief has arrived. He sounds exactly like me."'),
        puzzles: [{ type: 'lift' }, { type: 'junction' }, { type: 'maze' }, { type: 'gems' }],
      },
    ],
  },
];

export function registerLines(lines) {
  for (const line of lines) if (!LINES.some((l) => l.id === line.id)) LINES.push(line);
}

export const MATCH_SECONDS = 20 * 60;
export const WRONG_PENALTY_SECONDS = 30;
export const HINT_DELAY_SECONDS = 25; // between one step of help and the next
export const DAILY_FIRST = '2026-12-22';

const tutorialLine = { id: 'tutorial', name: L('新手教学', 'Training'), theme: THEMES.archive, levels: [] };
const TUTORIAL = {
  id: 'tutorial',
  name: L('新手教学', 'Training'),
  intro: L('欢迎来到盲区调查局。每个人都有盲区，所以我们带着三片镜片。', 'Welcome to the Blindspot Bureau. Everyone has a blind spot, so we carry three lenses.'),
  outro: L('你学会了：看线索、说出来、拼成答案。正式的案子也是这样破的。', 'That is all there is to it: read the clues, share them, put the answer together. Real cases work the same way.'),
  untimed: true,
  puzzles: [{ type: 'glyph', params: { length: 3 } }],
  line: tutorialLine,
  index: 0,
};
tutorialLine.levels.push(TUTORIAL);

// ---- generated cases: always from one theme's own puzzles ----
const SETTINGS = {
  glyph: { length: 5 },
  order: tapeDeck,
  culprit: accuse,
};
const WHAT = [L('怀表', 'Pocket Watch'), L('电报', 'Telegram'), L('钥匙', 'Key'), L('乐谱', 'Score'), L('雨伞', 'Umbrella'), L('底片', 'Negative'), L('棋子', 'Chess Piece'), L('船票', 'Ferry Ticket'), L('口琴', 'Harmonica'), L('地图', 'Map')];
const HOW = [L('消失的', 'The Vanished'), L('午夜的', 'The Midnight'), L('沉默的', 'The Silent'), L('烧焦的', 'The Scorched'), L('双重', 'The Double'), L('借来的', 'The Borrowed'), L('倒转的', 'The Reversed'), L('没寄出的', 'The Unsent')];

const cache = new Map();
function generated(id) {
  if (cache.has(id)) return cache.get(id);
  const daily = /^daily-(\d{4}-\d{2}-\d{2})$/.exec(id);
  const cold = /^cold-([123])-([A-Z0-9]{5})(?:-([a-z]+))?$/.exec(id); // the last part picks the theme
  if (!daily && !cold) return null;
  if (cold?.[3] && !FAMILIES[cold[3]]) return null;
  const rng = makeRng(`case:${id}`);
  const rooms = daily ? 3 : Number(cold[1]) + 1;
  const family = cold?.[3] || rng.pick(Object.keys(FAMILIES));
  const theme = THEMES[family];
  const how = rng.pick(HOW);
  const what = rng.pick(WHAT);
  const line = {
    id: daily ? 'daily' : 'cold',
    name: daily ? L('每日谜案', 'Daily Case') : L('随机案子', 'Random Cases'),
    theme,
    home: family, // the story line it is listed under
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
    puzzles: rng.sample(Object.keys(FAMILIES[family]), rooms).map((type) => ({ type, params: SETTINGS[type] })),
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

/** The story line a case is listed under in the theme picker. */
export const themeOf = (level) => LINES.find((l) => l.id === (level.line.home || level.line.id)) || LINES[0];
export const hasRandomCases = (line) => Boolean(FAMILIES[line.id]);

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
