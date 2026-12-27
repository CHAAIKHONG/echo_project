// Saved data: settings, level progress, memos, daily streak, achievements.
import { platform } from './platform.js';
import { L, LINES, allLevels, today } from './levels.js';

const read = (key, fallback) => {
  try { return { ...fallback, ...JSON.parse(platform.storage.get(key)) }; } catch { return { ...fallback }; }
};
const write = (key, value) => platform.storage.set(key, JSON.stringify(value));

const SETTINGS = { music: 0.6, sfx: 0.8, voice: 1, sensitivity: 1, quality: 'auto', calm: false, stats: true };
const STATS = { solved: 0, locks: 0, cleanWins: 0, coop: 0, daily: {}, memos: [], best: {}, awards: [] };

let settings = null;
export function getSettings() {
  if (!settings) {
    settings = read('echo-settings', { ...SETTINGS, calm: matchMedia('(prefers-reduced-motion: reduce)').matches });
  }
  return settings;
}
export function saveSettings(patch) {
  Object.assign(getSettings(), patch);
  write('echo-settings', settings);
}

export const loadProgress = () => read('echo-progress', {});
/** Cases opened by watching an ad. */
export const loadUnsealed = () => Object.keys(read('echo-unsealed', {}));
export const saveUnsealed = (levelId) => write('echo-unsealed', { ...read('echo-unsealed', {}), [levelId]: 1 });
export const loadStats = () => {
  const stats = read('echo-stats', STATS);
  // copies, so that the defaults above are never modified
  return { ...stats, daily: { ...stats.daily }, memos: [...stats.memos], best: { ...stats.best }, awards: [...stats.awards] };
};

export const AWARDS = [
  { id: 'first', name: L('入职', 'Sworn in'), how: L('结掉第一个案子', 'Close your first case'), test: (s) => s.solved >= 1 },
  { id: 'clean', name: L('零失误', 'No blind spots'), how: L('不出错、不用提示结案', 'Close a case with no mistakes and no hints'), test: (s) => s.cleanWins >= 1 },
  { id: 'fast', name: L('快手', 'Quick eyes'), how: L('5 分钟内结掉一个案子', 'Close a case in under 5 minutes'), test: (s) => Object.values(s.best).some((x) => x < 300) },
  { id: 'team', name: L('搭档', 'Partners'), how: L('和朋友一起结案', 'Close a case with a friend'), test: (s) => s.coop >= 1 },
  { id: 'team10', name: L('老搭档', 'Old partners'), how: L('和朋友一起结 10 个案子', 'Close 10 cases with friends'), test: (s) => s.coop >= 10 },
  { id: 'locks', name: L('开锁匠', 'Locksmith'), how: L('打开 50 道锁', 'Open 50 locks'), test: (s) => s.locks >= 50 },
  { id: 'line', name: L('卷宗归档', 'Case filed'), how: L('完成一条故事线', 'Finish a story line'), test: (s, p) => LINES.some((l) => l.levels.every((x) => p[x.id])) },
  { id: 'story', name: L('回声止息', 'The echo fades'), how: L('完成全部故事线', 'Finish every story line'), test: (s, p) => allLevels().every((x) => p[x.id]) },
  { id: 'stars', name: L('满星调查员', 'Three-star agent'), how: L('5 个案子拿到三星', 'Earn three stars on 5 cases'), test: (s, p) => Object.values(p).filter((x) => x === 3).length >= 5 },
  { id: 'memo', name: L('听见了', 'I heard that'), how: L('找到一段隐藏的回声', 'Find a hidden echo'), test: (s) => s.memos.length >= 1 },
  { id: 'memos', name: L('全部听见', 'Every last word'), how: L('找到所有隐藏的回声', 'Find every hidden echo'), test: (s) => allLevels().filter((x) => x.memo).every((x) => s.memos.includes(x.id)) },
  { id: 'streak', name: L('每日一案', 'A case a day'), how: L('连续 3 天完成每日谜案', 'Solve the daily case 3 days in a row'), test: (s) => streak(s) >= 3 },
];

/** Days in a row with a solved daily case, counting back from today (or yesterday if today is still open). */
export function streak(stats, from = today()) {
  const day = new Date(`${from}T00:00:00Z`);
  const key = () => day.toISOString().slice(0, 10);
  if (!stats.daily[key()]) day.setUTCDate(day.getUTCDate() - 1);
  let n = 0;
  while (stats.daily[key()]) { n++; day.setUTCDate(day.getUTCDate() - 1); }
  return n;
}

function award(stats) {
  const progress = loadProgress();
  const fresh = AWARDS.filter((a) => !stats.awards.includes(a.id) && a.test(stats, progress));
  stats.awards.push(...fresh.map((a) => a.id));
  write('echo-stats', stats);
  return fresh;
}

/** Records a finished case and returns any new awards. */
export function recordWin({ level, stars, seconds, mistakes, hints, players, locks }) {
  const stats = loadStats();
  if (level.id !== 'tutorial') {
    stats.solved++;
    stats.locks += locks;
    if (!mistakes && !hints) stats.cleanWins++;
    if (players > 1) stats.coop++;
    stats.best[level.line.id === 'cold' ? 'cold' : level.id] = Math.min(seconds, stats.best[level.line.id === 'cold' ? 'cold' : level.id] ?? Infinity);
  }
  if (level.line.id === 'daily') stats.daily[level.id.slice(6)] = Math.max(stars, stats.daily[level.id.slice(6)] || 0);
  else if (level.line.id !== 'cold') {
    const progress = loadProgress();
    progress[level.id] = Math.max(stars, progress[level.id] || 0);
    write('echo-progress', progress);
  }
  return award(stats);
}

export function recordMemo(levelId) {
  const stats = loadStats();
  if (stats.memos.includes(levelId)) return [];
  stats.memos.push(levelId);
  return award(stats);
}
