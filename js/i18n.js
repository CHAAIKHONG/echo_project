const S = {
  title: ['回声', 'ECHO'],
  tagline: ['合作调查解谜 · 2–6 人 · 每个人看到的都只是一部分', 'Co-op investigation · 2–6 players · everyone sees only a part'],
  nickname: ['你的昵称', 'Your nickname'],
  create: ['创建房间', 'Create room'],
  join: ['加入', 'Join'],
  codeHint: ['5 位房间码', '5-letter room code'],
  practice: ['单人练习（可切换视角）', 'Solo practice (switch perspectives)'],
  localMode: ['联机还没设置 Firebase，现在是本机测试模式：同一个浏览器开多个标签页可以模拟多人。', 'Firebase is not set up yet, so this is local test mode: open several tabs of this browser to simulate players.'],
  connecting: ['连接中…', 'Connecting…'],
  netError: ['连接失败，请检查网络和 Firebase 设置。', 'Could not connect. Check your network and Firebase settings.'],
  needName: ['请先输入昵称。', 'Enter a nickname first.'],
  noRoom: ['找不到这个房间。', 'Room not found.'],
  roomFull: ['房间已满（最多 6 人）。', 'Room is full (6 max).'],
  inGame: ['这个房间已经开始游戏，不能中途加入。', 'That match has already started.'],
  room: ['房间码', 'Room code'],
  copy: ['复制邀请链接', 'Copy invite link'],
  copied: ['链接已复制', 'Link copied'],
  players: ['队员', 'Team'],
  host: ['房主', 'host'],
  you: ['你', 'you'],
  offline: ['离线', 'offline'],
  chooseLevel: ['选择关卡', 'Choose a level'],
  hostPicks: ['等房主选关并开始', 'Waiting for the host to pick a level and start'],
  locked: ['先过上一关', 'Clear the previous level'],
  start: ['开始调查', 'Start investigation'],
  needTwo: ['至少要 2 人', 'Needs at least 2 players'],
  leave: ['离开', 'Leave'],
  voiceOn: ['开启语音', 'Join voice'],
  mute: ['静音', 'Mute'],
  unmute: ['取消静音', 'Unmute'],
  listenOnly: ['拿不到麦克风，只能听。', 'No microphone access: listen only.'],
  view2d: ['2D 俯视', '2D view'],
  view3d: ['3D 视角', '3D view'],
  notebook: ['笔记本', 'Notebook'],
  chat: ['聊天', 'Chat'],
  hints: ['提示', 'Hints'],
  ping: ['标记', 'Ping'],
  interact: ['查看', 'Look'],
  close: ['关闭', 'Close'],
  send: ['发送', 'Send'],
  add: ['记下', 'Add'],
  notePh: ['全队都看得到…', 'Visible to the whole team…'],
  emptyNotes: ['还没有笔记。', 'No notes yet.'],
  typeMsg: ['说点什么…', 'Say something…'],
  objective: ['目标：解开第 {n}/{total} 道锁', 'Objective: open lock {n}/{total}'],
  clue: ['资料', 'Document'],
  lockedClue: ['这份资料用的文字你看不懂。只有「{name}」能读懂，叫队友过来看。', 'You cannot read this script. Only {name} can. Call them over.'],
  solvedAlready: ['这道锁已经打开了。', 'This lock is already open.'],
  submit: ['确认', 'Submit'],
  reset: ['重排', 'Reset'],
  tapOrder: ['按顺序点选：', 'Tap in order:'],
  wrong: ['不对。扣 30 秒。大家手上的信息都用上了吗？', 'Wrong. −30 seconds. Did you use everyone\'s information?'],
  wait: ['等几秒再试。', 'Wait a moment before retrying.'],
  opened: ['锁开了！', 'Unlocked!'],
  askHint: ['请求第 {n} 级提示', 'Request hint {n}'],
  hintWait: ['{s} 秒后可以请求（或再试错一次）', 'Available in {s}s (or after another wrong try)'],
  pinged: ['{name} 做了标记', '{name} pinged'],
  won: ['调查完成', 'Case closed'],
  lost: ['时间到了', 'Out of time'],
  time: ['用时', 'Time'],
  mistakes: ['错误次数', 'Mistakes'],
  hintsUsed: ['使用提示', 'Hints used'],
  next: ['下一关', 'Next level'],
  again: ['再玩一次', 'Play again'],
  toLobby: ['回到大厅', 'Back to lobby'],
  waitHost: ['等房主决定下一步', 'Waiting for the host'],
  perspective: ['视角：玩家 {n}', 'Perspective: player {n}'],
  help: ['WASD 移动 · 拖动画面转向 · E 查看 · V 切换 2D/3D · Q 标记', 'WASD move · drag to look · E inspect · V 2D/3D · Q ping'],
  noWebgl: ['这个浏览器无法显示 3D（WebGL 不可用）。', 'This browser cannot show 3D (WebGL unavailable).'],
};

export const QUICK = {
  what: ['你看到什么？', 'What do you see?'],
  come: ['过来我这里', 'Come to me'],
  mine: ['这份只有你能看', 'This one is for you'],
  note: ['我记到笔记本了', 'I put it in the notebook'],
  try: ['我来试试密码', 'Let me try the lock'],
  wait: ['等一下', 'Wait'],
  yes: ['对', 'Yes'],
  no: ['不对', 'No'],
};

let lang = localStorage.getItem('echo-lang') || (navigator.language.startsWith('zh') ? 'zh' : 'en');

export const getLang = () => lang;
export function toggleLang() {
  lang = lang === 'zh' ? 'en' : 'zh';
  localStorage.setItem('echo-lang', lang);
  document.documentElement.lang = lang;
}
/** Pick the current language from a {zh, en} object. */
export const T = (o) => o[lang];
export function t(key, vars = {}) {
  const pair = S[key] || QUICK[key];
  return pair[lang === 'zh' ? 0 : 1].replace(/\{(\w+)\}/g, (_, k) => vars[k]);
}
