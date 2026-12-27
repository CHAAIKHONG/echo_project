// Anonymous totals for the owner's dashboard (admin.html). Only counters are sent: how many visits, which cases
// are played and closed, and so on. No names, no IDs, nothing about a single player. Web version only.
// Without the player's yes nothing is stored on the device: then only things that need no memory are counted.
import { NAME } from './platform.js';
import { firebaseConfig } from './firebase-config.js';
import { local } from './storage.js';
/* global BUILD */

const BUILD_ID = typeof BUILD === 'undefined' ? 'dev' : BUILD;
const TICK = 10; // seconds
const IDLE = 120e3;
export const LIVE_SLOT = 300e3; // one count per browser every five minutes
const ZONE = 8 * 36e5; // days and hours follow the owner's clock (UTC+8)
export const dayKey = (ms) => new Date(ms + ZONE).toISOString().slice(0, 10);
export const hourOf = (ms) => new Date(ms + ZONE).getUTCHours();
/** The name a case is counted under: story cases one by one, random ones per theme. */
export const caseKey = (level) => (level.line.id === 'cold' ? `cold-${level.line.home}` : level.line.id === 'daily' ? 'daily' : level.id);

let url = '';
let queue = {};
let timer = 0;
let failures = 0;
let running = false;
let keep = false; // whether this browser may remember that it has been counted

function send() {
  clearTimeout(timer);
  timer = 0;
  const entries = Object.entries(queue);
  queue = {};
  if (!url || !entries.length) return;
  const body = Object.fromEntries(entries.map(([path, n]) => [path, { '.sv': { increment: n } }]));
  // a plain POST that the browser may finish after the page has closed
  fetch(url, { method: 'POST', body: JSON.stringify(body), keepalive: true, headers: { 'content-type': 'text/plain' } })
    .then((r) => { if (!r.ok) refused(); }, () => { if (++failures >= 3) url = ''; });
}

const forget = () => local.keys().filter((k) => /^echo-(seen$|live$|once-)/.test(k)).forEach(local.remove);

/** The database does not take the numbers (its rules are not set up yet): stop, and count this browser as new next time. */
function refused() {
  url = '';
  forget();
}

/** Adds n to one of today's counters. */
export function count(name, n = 1) {
  if (!url || !(n > 0)) return;
  add(`days/${dayKey(Date.now())}/${name}`, Math.min(3600, Math.round(n)));
}
function add(path, n) {
  queue[path] = (queue[path] || 0) + n;
  timer ||= setTimeout(send, 3000);
}
/** Counts something only the first time this browser does it. */
export function countOnce(name) {
  if (!url || !keep || local.get(`echo-once-${name}`)) return;
  local.set(`echo-once-${name}`, '1');
  count(`once_${name}`);
}

const SITES = [
  [/(^|\.)(google|bing|baidu|duckduckgo|yahoo|yandex|sogou|so)\./, 'search'], [/facebook|(^|\.)fb\.|messenger/, 'facebook'], [/instagram/, 'instagram'], [/tiktok|douyin/, 'tiktok'],
  [/youtube|youtu\.be/, 'youtube'], [/^t\.co$|(^|\.)x\.com|twitter/, 'x'], [/reddit/, 'reddit'], [/discord/, 'discord'], [/whatsapp/, 'whatsapp'], [/^t\.me$|telegram/, 'telegram'],
  [/xiaohongshu|xhslink/, 'xiaohongshu'], [/weibo/, 'weibo'], [/weixin|wechat|qq\.com/, 'wechat'], [/github/, 'github'], [/itch\.io/, 'itch'],
];
export function sourceOf({ search, host, referrer }) {
  const query = new URLSearchParams(search);
  if (query.get('room')) return 'invite';
  const tag = (query.get('utm_source') || '').toLowerCase();
  let from = '';
  try { from = new URL(referrer).hostname; } catch { /* opened directly */ }
  if (tag) return SITES.find(([re, name]) => name === tag || re.test(tag))?.[1] || 'other';
  if (!from || from === host) return 'direct';
  return SITES.find(([re]) => re.test(from))?.[1] || 'other';
}

/** One opening of the page. Needs no memory: reloads and clicks within the site show themselves. */
function visit(touch, lang) {
  let from = '';
  try { from = new URL(document.referrer).hostname; } catch { /* opened directly */ }
  if (performance.getEntriesByType('navigation')[0]?.type === 'reload' || from === location.hostname) return;
  count('visits');
  count(`hour_${String(hourOf(Date.now())).padStart(2, '0')}`);
  count(`src_${sourceOf({ search: location.search, host: location.hostname, referrer: document.referrer })}`);
  count(`dev_${touch ? 'phone' : 'pc'}`);
  count(`lang_${lang}`);
  count(`zone_${(Intl.DateTimeFormat().resolvedOptions().timeZone || 'unknown').replaceAll('/', '-').replace(/[^\w-]/g, '')}`);
}
/** One person per day, new or returning. Needs a note on the device. */
function person() {
  const now = Date.now();
  const today = dayKey(now);
  let seen = {};
  try { seen = JSON.parse(local.get('echo-seen')) || {}; } catch { /* unreadable: start again */ }
  if (seen.last === today) return;
  count('people');
  if (!seen.first) count('fresh');
  else if (dayKey(now - 864e5) === seen.first) count('back1');
  else if (dayKey(now - 7 * 864e5) === seen.first) count('back7');
  local.set('echo-seen', JSON.stringify({ first: seen.first || today, last: today }));
}

/** Starts counting. `stats` is the player's answer: true, false, or null while there is none. */
export function startStats({ stats, touch, lang }) {
  if (stats === false) return void stopStats();
  const test = BUILD_ID === 'test' ? new URLSearchParams(location.search).get('stats') : null;
  if (NAME !== 'web' || !firebaseConfig || local.get('echo-nostats')) return;
  if (!test && (BUILD_ID === 'test' || BUILD_ID === 'dev' || /^(localhost|127\.|\[)/.test(location.hostname))) return;
  const base = test || `${firebaseConfig.databaseURL}/stats.json`;
  url = `${base}${base.includes('?') ? '&' : '?'}print=silent&x-http-method-override=PATCH`;
  if (!running) visit(touch, lang);
  keep = stats === true;
  if (keep) person();
  if (running) return; // the answer came later, or changed
  running = true;

  let active = Date.now();
  for (const type of ['pointerdown', 'pointermove', 'keydown', 'touchstart']) window.addEventListener(type, () => { active = Date.now(); }, { passive: true });
  let beaten = '';
  const beat = () => {
    if (document.hidden || Date.now() - active > IDLE) return;
    const slot = String(Math.floor(Date.now() / LIVE_SLOT));
    if (!url || beaten === slot || (keep && local.get('echo-live') === slot)) return; // or another tab has done it
    beaten = slot;
    if (keep) local.set('echo-live', slot);
    add(`live/${slot}`, 1);
  };
  beat();
  let seconds = 0;
  setInterval(() => {
    if (document.hidden || Date.now() - active > IDLE) return;
    seconds += TICK;
    beat();
    if (seconds >= 240) { count('time', seconds); seconds = 0; }
  }, TICK * 1000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) { active = Date.now(); return; }
    if (seconds) count('time', seconds);
    seconds = 0;
    send();
  });
  let errors = 0;
  const fail = () => { if (errors++ < 3) count('err'); };
  window.addEventListener('error', (e) => e.error && fail());
  window.addEventListener('unhandledrejection', fail);
}

/** The player said no: count nothing more and remove the notes. */
export function stopStats() {
  queue = {};
  url = '';
  keep = false;
  forget();
}
