// Anonymous totals for the owner's dashboard (admin.html). Only counters are sent: how many visits, which cases
// are played and closed, and so on. No names, no IDs, nothing about a single player. Web version only.
import { NAME } from './platform.js';
import { firebaseConfig } from './firebase-config.js';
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

const store = {
  get: (key) => { try { return localStorage.getItem(key); } catch { return null; } },
  set: (key, value) => { try { localStorage.setItem(key, value); } catch { /* private window */ } },
};

let url = '';
let queue = {};
let timer = 0;
let failures = 0;
let running = false;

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

/** The database does not take the numbers (its rules are not set up yet): stop, and count this browser as new next time. */
function refused() {
  url = '';
  try { Object.keys(localStorage).filter((k) => /^echo-(seen$|live$|once-)/.test(k)).forEach((k) => localStorage.removeItem(k)); } catch { /* private window */ }
  sessionStorage.removeItem('echo-visit');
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
  if (!url || store.get(`echo-once-${name}`)) return;
  store.set(`echo-once-${name}`, '1');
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

function visit(touch, lang) {
  const now = Date.now();
  const today = dayKey(now);
  const seen = JSON.parse(store.get('echo-seen') || 'null') || {};
  if (seen.last !== today) {
    count('people');
    if (!seen.first) count('fresh');
    else if (dayKey(now - 864e5) === seen.first) count('back1');
    else if (dayKey(now - 7 * 864e5) === seen.first) count('back7');
    store.set('echo-seen', JSON.stringify({ first: seen.first || today, last: today }));
    count(`dev_${touch ? 'phone' : 'pc'}`);
    count(`lang_${lang}`);
    count(`zone_${(Intl.DateTimeFormat().resolvedOptions().timeZone || 'unknown').replaceAll('/', '-').replace(/[^\w-]/g, '')}`);
  }
  if (sessionStorage.getItem('echo-visit')) return; // the same tab, reloaded
  sessionStorage.setItem('echo-visit', '1');
  count('visits');
  count(`hour_${String(hourOf(now)).padStart(2, '0')}`);
  count(`src_${sourceOf({ search: location.search, host: location.hostname, referrer: document.referrer })}`);
}

/** Starts counting, unless the player or the browser asks not to be counted. */
export function startStats({ on, touch, lang }) {
  const test = BUILD_ID === 'test' ? new URLSearchParams(location.search).get('stats') : null;
  if (NAME !== 'web' || !firebaseConfig || !on || navigator.globalPrivacyControl || store.get('echo-nostats')) return;
  if (!test && (BUILD_ID === 'test' || BUILD_ID === 'dev' || /^(localhost|127\.|\[)/.test(location.hostname))) return;
  const base = test || `${firebaseConfig.databaseURL}/stats.json`;
  url = `${base}${base.includes('?') ? '&' : '?'}print=silent&x-http-method-override=PATCH`;
  visit(touch, lang);
  if (running) return; // switched off and on again
  running = true;

  let active = Date.now();
  for (const type of ['pointerdown', 'pointermove', 'keydown', 'touchstart']) window.addEventListener(type, () => { active = Date.now(); }, { passive: true });
  const beat = () => {
    if (document.hidden || Date.now() - active > IDLE) return;
    const slot = String(Math.floor(Date.now() / LIVE_SLOT));
    if (url && store.get('echo-live') !== slot) { store.set('echo-live', slot); add(`live/${slot}`, 1); }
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

/** The player's switch in the settings. */
export function stopStats() {
  queue = {};
  url = '';
}
