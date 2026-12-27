// The owner's dashboard. It reads the anonymous totals that stats.js sends. Only the account named in the
// database rules can read them; the page itself holds no data and no secrets.
import { firebaseConfig } from './firebase-config.js';
import { LINES } from './levels.js';
import { h, s, put } from './dom.js';
import { dayKey, LIVE_SLOT } from './stats.js';
import rules from '../database.rules.json';
/* global BUILD */

const root = document.getElementById('admin');
const tip = document.getElementById('tip');
const CONSOLE = `https://console.firebase.google.com/project/${firebaseConfig.projectId}`;
const RULES_URL = `${CONSOLE}/database/${new URL(firebaseConfig.databaseURL).hostname.split('.')[0]}/rules`;
const DAY = 864e5;
const RANGES = [[1, '今天'], [7, '7 天'], [30, '30 天'], [90, '90 天']];
const NAMES = {
  src: { direct: '直接打开', search: '搜索引擎', invite: '朋友的邀请链接', facebook: 'Facebook', instagram: 'Instagram', tiktok: 'TikTok／抖音', youtube: 'YouTube', x: 'X (Twitter)', reddit: 'Reddit', discord: 'Discord', whatsapp: 'WhatsApp', telegram: 'Telegram', xiaohongshu: '小红书', weibo: '微博', wechat: '微信／QQ', github: 'GitHub', itch: 'itch.io', other: '其他网站' },
  dev: { pc: '电脑', phone: '手机、平板' },
  lang: { zh: '中文', en: 'English' },
  team: { 1: '1 个人', 2: '2 个人', 3: '3 个人', 4: '4 个人', 5: '5 个人', 6: '6 个人' },
};
const PLACES = { Kuala_Lumpur: '马来西亚', Kuching: '马来西亚（东）', Singapore: '新加坡', Shanghai: '中国', Urumqi: '中国（新疆）', Hong_Kong: '香港', Macau: '澳门', Taipei: '台湾', Tokyo: '日本', Seoul: '韩国', Bangkok: '泰国', Jakarta: '印尼', Manila: '菲律宾', Ho_Chi_Minh: '越南', Saigon: '越南', Kolkata: '印度', Calcutta: '印度', Dubai: '阿联酋', Sydney: '澳洲（悉尼）', Melbourne: '澳洲（墨尔本）', Auckland: '新西兰', London: '英国', Paris: '法国', Berlin: '德国', Madrid: '西班牙', Rome: '意大利', Amsterdam: '荷兰', Warsaw: '波兰', Moscow: '俄罗斯', Istanbul: '土耳其', New_York: '美国（东部）', Chicago: '美国（中部）', Denver: '美国（山区）', Los_Angeles: '美国（西部）', Toronto: '加拿大（东部）', Vancouver: '加拿大（西部）', Mexico_City: '墨西哥', Sao_Paulo: '巴西' };
const place = (zone) => PLACES[zone.split('-').pop()] || zone.split('-').pop().replaceAll('_', ' ');

const data = { days: {}, live: {}, demo: false, ready: false };
let range = 7;
let account = null; // { user, signOut }
let openTables = new Set();

// ---- numbers ----
const fmt = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e4 ? `${(n / 1e3).toFixed(1)}K` : Math.round(n).toLocaleString('en-US'));
const percent = (a, b) => (b ? `${Math.round(Math.min(1, a / b) * 100)}%` : '—');
const minutes = (sec) => (sec >= 60 ? `${(sec / 60).toFixed(sec < 600 ? 1 : 0)} 分钟` : `${Math.round(sec)} 秒`);
/** The last n days, oldest first, ending `back` days ago. */
const dates = (n, back = 0) => Array.from({ length: n }, (_, i) => dayKey(Date.now() - (back + n - 1 - i) * DAY));
const get = (day, key) => data.days[day]?.[key] || 0;
const sum = (list, key) => list.reduce((n, d) => n + get(d, key), 0);
/** Everything counted under "prefix_…" in these days: { name: number }. */
function group(list, prefix) {
  const out = {};
  for (const d of list) for (const [k, n] of Object.entries(data.days[d] || {})) if (k.startsWith(`${prefix}_`)) out[k.slice(prefix.length + 1)] = (out[k.slice(prefix.length + 1)] || 0) + n;
  return out;
}
const total = (o, skip = '') => Object.entries(o).reduce((n, [k, x]) => (k === skip ? n : n + x), 0);
const shortDay = (d) => `${Number(d.slice(5, 7))}/${Number(d.slice(8))}`;

// ---- tooltip ----
function showTip(x, y, title, rows) {
  put(tip, h('b', null, title), rows.map(([name, value, color]) => h('div', null, color ? h('i', { style: `background:${color}` }) : null, h('strong', null, value), h('span', null, name))));
  tip.hidden = false;
  const box = tip.getBoundingClientRect();
  tip.style.left = `${Math.max(8, Math.min(innerWidth - box.width - 8, x + 14))}px`;
  tip.style.top = `${Math.max(8, y - box.height - 12)}px`;
}
const hideTip = () => { tip.hidden = true; };

// ---- charts ----
function ticks(max) {
  if (max <= 4) return Array.from({ length: Math.max(1, Math.ceil(max)) + 1 }, (_, i) => i);
  const raw = max / 4;
  const unit = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map((m) => m * unit).find((x) => x >= raw);
  return Array.from({ length: Math.ceil(max / step) + 1 }, (_, i) => i * step);
}

/** A chart in a figure with its title, legend and the same numbers as a table. */
function figure({ id, title, note, legend, plot, head, rows }) {
  const open = openTables.has(id);
  return h('figure', { class: 'chart' },
    h('figcaption', null, h('h2', null, title),
      h('button', { class: 'plain', 'aria-expanded': String(open), onclick: () => { if (open) openTables.delete(id); else openTables.add(id); draw(); } }, open ? '看图' : '看表格')),
    note ? h('p', { class: 'note' }, note) : null,
    legend?.length > 1 && !open ? h('ul', { class: 'legend' }, legend.map((l) => h('li', null, h('i', { style: `background:${l.color}` }), l.name))) : null,
    open ? h('div', { class: 'scroll' }, h('table', null, h('thead', null, h('tr', null, head.map((c) => h('th', null, c)))), h('tbody', null, rows.map((r) => h('tr', null, r.map((c, i) => h(i ? 'td' : 'th', null, String(c)))))))) : plot);
}

/** Pointer and arrow keys both move through the points of a chart. */
function readable(el, count, describe, mark) {
  let at = -1;
  const show = (i, x, y) => {
    at = i;
    mark(i);
    const box = el.getBoundingClientRect();
    showTip(x ?? box.left + ((i + 0.5) / count) * box.width, y ?? box.top + 30, ...describe(i));
  };
  const out = () => { at = -1; mark(-1); hideTip(); };
  el.addEventListener('pointermove', (e) => {
    const box = el.getBoundingClientRect();
    show(Math.max(0, Math.min(count - 1, Math.floor(((e.clientX - box.left) / box.width) * count))), e.clientX, e.clientY);
  });
  el.addEventListener('pointerleave', out);
  el.addEventListener('blur', out);
  el.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    show(Math.max(0, Math.min(count - 1, at < 0 ? (step > 0 ? 0 : count - 1) : at + step)));
  });
}

function axis(scale) {
  return h('div', { class: 'grid', 'aria-hidden': 'true' }, scale.map((v) => h('div', { style: `bottom:${(v / scale.at(-1)) * 100}%` }, h('span', null, fmt(v)))));
}
function xLabels(labels, most = 7) {
  const step = Math.max(1, Math.ceil(labels.length / most));
  return h('div', { class: 'xaxis', 'aria-hidden': 'true' }, labels.map((l, i) => ((labels.length - 1 - i) % step === 0 ? h('span', { style: `left:${((i + 0.5) / labels.length) * 100}%` }, l) : null)));
}

/** Columns, stacked when there is more than one series. */
function columns({ labels, series, name }) {
  const sums = labels.map((_, i) => series.reduce((n, x) => n + x.values[i], 0));
  const scale = ticks(Math.max(...sums, 1));
  const cols = labels.map((_, i) => h('div', { class: 'col' }, series.map((x) => (x.values[i] ? h('i', { style: `height:${(x.values[i] / scale.at(-1)) * 100}%;background:${x.color}` }) : null)).reverse()));
  const area = h('div', { class: 'cols', tabindex: 0, role: 'img', 'aria-label': `${name}，一共 ${fmt(sums.reduce((a, b) => a + b, 0))}，用左右键看每一格` }, cols);
  readable(area, labels.length, (i) => [labels[i], series.length > 1 ? [...series.map((x) => [x.name, fmt(x.values[i]), x.color]), ['一共', fmt(sums[i])]] : [[series[0].name, fmt(sums[i]), series[0].color]]],
    (at) => cols.forEach((c, i) => c.classList.toggle('on', i === at)));
  return h('div', { class: 'plot' }, axis(scale), area, xLabels(labels));
}

/** One line with a light wash under it. */
function line({ labels, values, name, color }) {
  const scale = ticks(Math.max(...values, 1));
  const n = values.length;
  const point = (v, i) => `${((i + 0.5) / n) * 100},${100 - (v / scale.at(-1)) * 100}`;
  const path = values.map(point).join(' L');
  const cross = h('div', { class: 'cross', hidden: true });
  const area = h('div', { class: 'cols', tabindex: 0, role: 'img', 'aria-label': `${name}，最多 ${fmt(Math.max(...values))}，用左右键看每一格` },
    s('svg', { viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' },
      s('path', { d: `M${50 / n},100 L${path} L${100 - 50 / n},100 Z`, fill: color, opacity: 0.1 }),
      s('path', { d: `M${path}`, fill: 'none', stroke: color, 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'vector-effect': 'non-scaling-stroke' })), cross);
  readable(area, n, (i) => [labels[i], [[name, fmt(values[i]), color]]], (i) => {
    cross.hidden = i < 0;
    if (i >= 0) { cross.style.left = `${((i + 0.5) / n) * 100}%`; cross.style.setProperty('--y', `${100 - (values[i] / scale.at(-1)) * 100}%`); }
  });
  return h('div', { class: 'plot short' }, axis(scale), area, xLabels(labels, 6));
}

/** Names with bars and one number each. */
function bars(rows, { empty = '还没有数据' } = {}) {
  if (!rows.length) return h('p', { class: 'note' }, empty);
  const max = Math.max(...rows.map((r) => r.n), 1);
  const all = rows.reduce((n, r) => n + r.n, 0);
  return h('ul', { class: 'bars' }, rows.map((r) => h('li', {
    onpointermove: (e) => showTip(e.clientX, e.clientY, r.name, r.tip || [[`占 ${percent(r.n, all)}`, fmt(r.n)]]), onpointerleave: hideTip,
  }, h('span', null, r.name), h('div', null, r.n ? h('i', { style: `width:${(r.n / max) * 100}%` }) : null), h('b', null, fmt(r.n)))));
}

const listOf = (days, prefix, name, most = 8) => {
  const sorted = Object.entries(group(days, prefix)).sort((a, b) => b[1] - a[1]);
  const rows = sorted.slice(0, most).map(([k, n]) => ({ name: name(k), n }));
  const rest = sorted.slice(most).reduce((n, [, x]) => n + x, 0);
  return rest ? [...rows, { name: '其他', n: rest }] : rows;
};

// ---- sections ----
/** One number, compared with the same length of time before it. `show` writes the number, `rate` marks a share. */
function tile({ label, now, was, note, show = fmt, rate }) {
  const value = show(now);
  const [number, unit] = value.split(' ');
  let text = note;
  let mood = '';
  if (was && range === 1) text = `昨天整天 ${show(was)}`; // today is not over yet
  else if (was) {
    const change = Math.round((rate ? now - was : (now - was) / was) * 100);
    mood = change > 0 ? 'up' : change < 0 ? 'down' : '';
    text = `${change > 0 ? '▲ 多' : change < 0 ? '▼ 少' : '一样'}${change ? ` ${Math.abs(change)}%` : ''}，跟前 ${range} 天比`;
  }
  return h('div', { class: 'tile' }, h('dt', null, label), h('dd', null, number, unit ? h('small', null, unit) : null), h('p', { class: mood }, text));
}

function liveNow() {
  const slot = Math.floor(Date.now() / LIVE_SLOT);
  const at = (i) => data.live[String(i)] || 0;
  // the current five minutes have only just begun, so the one before counts too
  const online = Math.max(at(slot), at(slot - 1));
  const from = slot - 287;
  const half = Array.from({ length: 96 }, (_, i) => Math.max(at(from + i * 3), at(from + i * 3 + 1), at(from + i * 3 + 2)));
  const labels = half.map((_, i) => new Date((from + i * 3) * LIVE_SLOT).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false }));
  return h('section', { class: 'now' },
    h('div', { class: 'hero' }, h('strong', null, fmt(online)), h('p', null, '人正在网页上'), h('p', { class: 'note' }, '最近 5 分钟')),
    figure({ id: 'live', title: '过去 24 小时在线人数', plot: line({ labels, values: half, name: '在线', color: 'var(--one)' }), head: ['时间', '在线'], rows: labels.map((l, i) => [l, half[i]]).reverse() }));
}

function cases(days) {
  const m = Object.fromEntries(['play', 'win', 'secs', 'stars', 'hint'].map((k) => [k, group(days, k)]));
  const most = Math.max(...LINES.flatMap((l) => l.levels.map((x) => m.play[x.id] || 0)), ...Object.values(m.play), 1);
  const row = (id, name) => {
    const plays = m.play[id] || 0;
    const wins = m.win[id] || 0;
    const rate = plays ? wins / plays : 0;
    const flag = plays >= 10 && rate < 0.4 ? '⚠ 太难了' : plays >= 10 && rate > 0.95 ? '○ 很容易' : '';
    return h('tr', null, h('th', null, name),
      h('td', { class: 'withbar' }, h('div', null, plays ? h('i', { style: `width:${(plays / most) * 100}%` }) : null), h('b', null, fmt(plays))),
      h('td', null, percent(wins, plays)), h('td', null, wins ? minutes((m.secs[id] || 0) / wins) : '—'),
      h('td', null, wins ? ((m.stars[id] || 0) / wins).toFixed(1) : '—'), h('td', null, plays ? ((m.hint[id] || 0) / plays).toFixed(1) : '—'),
      h('td', { class: 'flag' }, flag));
  };
  return h('section', { class: 'wide' }, h('h2', null, '每一关的情况'),
    h('p', { class: 'note' }, '过关率低，表示很多人卡住或中途离开。开局满 10 次才会标“太难了”。'),
    h('div', { class: 'scroll' }, h('table', { class: 'cases' },
      h('thead', null, h('tr', null, ['关卡', '开局', '过关率', '平均用时', '平均星星', '每局用提示', ''].map((x) => h('th', null, x)))),
      LINES.map((l) => h('tbody', null, h('tr', { class: 'theme' }, h('th', { colspan: 7 }, l.name.zh)),
        l.levels.map((x, i) => row(x.id, `${i + 1}. ${x.name.zh}`)), row(`cold-${l.id}`, '随机案子'))),
      h('tbody', null, h('tr', { class: 'theme' }, h('th', { colspan: 7 }, '其他')), row('daily', '每日谜案'), row('tutorial', '新手教学（跳过不算过关）')))));
}

function draw() {
  const days = dates(range);
  const before = dates(range, range);
  const hasBefore = before.some((d) => data.days[d]);
  const was = (n) => (hasBefore ? n : 0);
  const people = sum(days, 'people');
  const plays = total(group(days, 'play'), 'tutorial');
  const wins = total(group(days, 'win'), 'tutorial');
  const oldPlays = total(group(before, 'play'), 'tutorial');
  const oldWins = total(group(before, 'win'), 'tutorial');
  const oldPeople = sum(before, 'people');
  const visits = sum(days, 'visits');
  const oldVisits = sum(before, 'visits');
  const stay = visits ? sum(days, 'time') / visits : 0;
  const oldStay = oldVisits ? sum(before, 'time') / oldVisits : 0;
  const newBefore = sum(dates(range, 1), 'fresh');
  const labels = range === 1 ? [] : days.map(shortDay);
  const chartDays = range === 1 ? dates(7) : days; // one column would say nothing
  const chartLabels = range === 1 ? chartDays.map(shortDay) : labels;
  const daily = (key) => chartDays.map((d) => get(d, key));
  const fresh = daily('fresh');
  const back = chartDays.map((d) => Math.max(0, get(d, 'people') - get(d, 'fresh')));
  const games = chartDays.map((d) => total(group([d], 'play'), 'tutorial'));
  const hours = Array.from({ length: 24 }, (_, i) => sum(days, `hour_${String(i).padStart(2, '0')}`));
  const funnel = [['第一次来的人', 'fresh'], ['开始新手教学', 'once_tutorial'], ['学完或跳过教学', 'once_trained'], ['开始第一局', 'once_play'], ['第一次破案', 'once_win']].map(([name, key]) => ({ name, n: sum(days, key) }));
  const asked = sum(days, 'ad_ask');
  const series = [{ name: '回来的人', color: 'var(--two)', values: back }, { name: '第一次来', color: 'var(--one)', values: fresh }];
  const scroll = root.scrollTop;

  put(root,
    h('header', null, h('div', { class: 'brand' }, h('h1', null, '盲区调查局'), h('span', null, data.demo ? '后台样子（示范数据，不是真的）' : '后台')),
      h('nav', null,
        h('div', { class: 'range', role: 'group', 'aria-label': '时间范围' }, RANGES.map(([n, label]) => h('button', { 'aria-pressed': String(n === range), onclick: () => { range = n; draw(); } }, label))),
        h('button', { class: 'plain', onclick: download }, '下载 CSV'),
        account ? h('button', { class: 'plain', onclick: account.signOut }, '退出') : h('a', { class: 'plain', href: 'admin.html' }, '登录'))),
    h('main', null,
      data.ready && !Object.keys(data.days).length ? h('p', { class: 'banner' }, '还没有数据。规则已经生效，等有人打开游戏网页，这里就会自动出现数字。') : null,
      liveNow(),
      h('section', { class: 'wide' }, h('dl', { class: 'tiles' },
        tile({ label: '打开网页', now: visits, was: was(oldVisits), note: '一共打开几次' }),
        tile({ label: '访客', now: people, was: was(oldPeople), note: '只算接受 Cookie 的人' }),
        tile({ label: '开了几局', now: plays, was: was(oldPlays), note: '不算新手教学' }),
        tile({ label: '过关率', now: plays ? wins / plays : 0, was: was(oldPlays ? oldWins / oldPlays : 0), note: '过关 ÷ 开局', show: (x) => (plays ? percent(x, 1) : '—'), rate: true }),
        tile({ label: '每次玩多久', now: stay, was: was(oldStay), note: '每打开一次，平均', show: (x) => (x ? minutes(x) : '—') }),
        tile({ label: '隔天再回来', now: newBefore ? sum(days, 'back1') / newBefore : 0, note: '昨天第一次来，今天又来', show: (x) => (newBefore ? percent(x, 1) : '—') }))),
      figure({ id: 'people', title: '每天的访客', note: '只算按了接受 Cookie 的人，真正的人数会多一点。', legend: series, plot: columns({ labels: chartLabels, series, name: '每天的访客' }), head: ['日期', '第一次来', '回来的人', '一共'], rows: chartDays.map((d, i) => [d, fresh[i], back[i], fresh[i] + back[i]]).reverse() }),
      figure({ id: 'games', title: '每天开了几局', plot: columns({ labels: chartLabels, series: [{ name: '开局', color: 'var(--one)', values: games }], name: '每天开局' }), head: ['日期', '开局'], rows: chartDays.map((d, i) => [d, games[i]]).reverse() }),
      cases(days),
      h('section', null, h('h2', null, '新玩家走到哪里'), h('p', { class: 'note' }, '哪一步突然变少，就是哪一步要改。只算接受 Cookie 的人。'),
        bars(funnel.map((f) => ({ ...f, tip: [[`第一次来的人里的 ${percent(f.n, funnel[0].n)}`, fmt(f.n)]] })))),
      h('section', null, h('h2', null, '从哪里来'), bars(listOf(days, 'src', (k) => NAMES.src[k] || k))),
      h('section', null, h('h2', null, '在哪个地区'), h('p', { class: 'note' }, '看电脑或手机的时区，只是大概。'), bars(listOf(days, 'zone', place))),
      h('section', null, h('h2', null, '几个人一起玩'), bars([1, 2, 3, 4, 5, 6].map((n) => ({ name: NAMES.team[n], n: sum(days, `team_${n}`) })))),
      figure({ id: 'hours', title: '一天里几点最多人', note: '马来西亚时间（UTC+8）', plot: columns({ labels: hours.map((_, i) => `${i} 点`), series: [{ name: '打开网页', color: 'var(--one)', values: hours }], name: '几点最多人' }), head: ['时间', '打开网页'], rows: hours.map((n, i) => [`${i} 点`, n]) }),
      h('section', { class: 'pair' },
        h('div', null, h('h2', null, '用什么设备'), bars(listOf(days, 'dev', (k) => NAMES.dev[k] || k))),
        h('div', null, h('h2', null, '用什么语言'), bars(listOf(days, 'lang', (k) => NAMES.lang[k] || k)))),
      h('section', null, h('h2', null, '房间和广告'), h('dl', { class: 'facts' },
        [['开新房间', sum(days, 'room_new')], ['加入朋友的房间', sum(days, 'room_join')], ['继续旧的房间', sum(days, 'room_back')], ['按了看广告', asked], ['看完广告', sum(days, 'ad_done')], ['网页出错', sum(days, 'err')]].map(([k, n]) => [h('dt', null, k), h('dd', null, fmt(n))])),
        h('p', { class: 'note' }, asked ? '广告收入要到 AdSense 看，Google 不会把金额放到别的网页。' : '网页现在还没有开广告。')),
      h('section', null, h('h2', null, '不要算我自己'), h('p', { class: 'note' }, '打开以后，你在这个浏览器玩游戏就不会算进数字里。你的手机要另外打开一次。'),
        h('label', { class: 'switch' }, h('input', { type: 'checkbox', checked: Boolean(localStorage.getItem('echo-nostats')), onchange: (e) => { if (e.target.checked) localStorage.setItem('echo-nostats', '1'); else localStorage.removeItem('echo-nostats'); } }), '这个浏览器不算'))));
  root.scrollTop = scroll;
}

function download() {
  const days = Object.keys(data.days).sort();
  const keys = [...new Set(days.flatMap((d) => Object.keys(data.days[d])))].sort();
  const text = [['day', ...keys], ...days.map((d) => [d, ...keys.map((k) => get(d, k))])].map((r) => r.join(',')).join('\r\n');
  const link = h('a', { href: URL.createObjectURL(new Blob([`\ufeff${text}`], { type: 'text/csv' })), download: `blindspot-${data.demo ? 'demo-' : ''}${dayKey(Date.now())}.csv` });
  link.click();
}

// ---- before the numbers: sign in, then the rules ----
const link = (href, text) => h('a', { href, target: '_blank', rel: 'noopener' }, text);
const gate = (...children) => put(root, h('header', null, h('div', { class: 'brand' }, h('h1', null, '盲区调查局'), h('span', null, '后台'))), h('main', { class: 'gate' }, ...children));

const PROBLEMS = {
  'auth/invalid-credential': '邮箱或密码不对。', 'auth/wrong-password': '邮箱或密码不对。', 'auth/user-not-found': '没有这个邮箱。请先做下面的第 2 步。', 'auth/invalid-email': '邮箱的格式不对。',
  'auth/operation-not-allowed': '还没有开启邮箱登录。请先做下面的第 1 步。', 'auth/too-many-requests': '试太多次了，过几分钟再试。', 'auth/network-request-failed': '连不上网络，请再试一次。',
};

function signInPage(fire) {
  const email = h('input', { type: 'email', autocomplete: 'username', required: true, id: 'mail' });
  const pass = h('input', { type: 'password', autocomplete: 'current-password', required: true, id: 'pass' });
  const message = h('p', { class: 'message', role: 'alert' });
  const say = (error) => { message.textContent = PROBLEMS[error.code] || `没有成功：${error.code || error.message}`; };
  gate(
    h('form', { onsubmit: async (e) => { e.preventDefault(); message.textContent = '登录中…'; try { await fire.signIn(email.value.trim(), pass.value); } catch (error) { say(error); } } },
      h('h2', null, '登录'), h('label', { for: 'mail' }, '邮箱'), email, h('label', { for: 'pass' }, '密码'), pass, message,
      h('div', { class: 'row' }, h('button', { class: 'go' }, '登录'),
        h('button', { type: 'button', class: 'plain', onclick: async () => { if (!email.value) { message.textContent = '先填邮箱，再按忘记密码。'; return; } try { await fire.reset(email.value.trim()); message.textContent = '重设密码的信已经寄出。'; } catch (error) { say(error); } } }, '忘记密码'))),
    h('section', { class: 'steps' }, h('h2', null, '第一次用，先做这 3 步'), h('ol', null,
      h('li', null, link(`${CONSOLE}/authentication/providers`, '打开登录方式'), '，按 Add new provider（新增），选 Email/Password（邮箱／密码），打开第一个开关，按 Save（保存）。'),
      h('li', null, link(`${CONSOLE}/authentication/users`, '打开用户列表'), '，按 Add user（添加用户），填你的邮箱和一个新密码，再按 Add user。密码自己记好，不要告诉别人。'),
      h('li', null, '回到这一页，用刚才的邮箱和密码登录。登录以后会教你最后一步。')),
      h('p', null, h('a', { href: 'admin.html?demo=1' }, '先看看后台长什么样子'), '（示范数据）')));
}

function rulesPage(user, retry) {
  const text = JSON.stringify(rules, null, 2).replaceAll('OWNER_UID', user.uid);
  const box = h('textarea', { readonly: true, rows: 12, spellcheck: 'false', 'aria-label': '数据库规则' }, text);
  const copy = h('button', { class: 'go', onclick: async () => { try { await navigator.clipboard.writeText(text); } catch { box.select(); document.execCommand('copy'); } copy.textContent = '已复制'; } }, '复制规则');
  gate(h('section', { class: 'steps' }, h('h2', null, '最后一步：只让你看得到'), h('p', null, `已经用 ${user.email} 登录。现在把下面这段规则贴到 Firebase，数据就会开始记录，而且只有这个账号能看。`),
    h('ol', null, h('li', null, copy),
      h('li', null, link(RULES_URL, '打开数据库规则'), '，点进大格子，按 Ctrl + A 全选，再按 Ctrl + V 贴上，盖掉旧的。'),
      h('li', null, '按 Publish（发布）。'),
      h('li', null, h('button', { onclick: retry }, '我贴好了，打开后台'))),
    box, h('button', { class: 'plain', onclick: account.signOut }, '换一个账号')));
}

async function connect() {
  const [{ initializeApp }, auth, db] = await Promise.all([import('firebase/app'), import('firebase/auth'), import('firebase/database')]);
  const app = initializeApp(firebaseConfig, 'admin'); // its own name, so that the game keeps its own anonymous player
  const keys = auth.getAuth(app);
  const base = db.getDatabase(app);
  if (BUILD === 'test') {
    const port = Number(new URLSearchParams(location.search).get('emulator'));
    if (!port) throw new Error('the test build only talks to the emulator');
    auth.connectAuthEmulator(keys, `http://127.0.0.1:${port + 1}`, { disableWarnings: true });
    db.connectDatabaseEmulator(base, '127.0.0.1', port);
  }
  const fire = { signIn: (mail, pass) => auth.signInWithEmailAndPassword(keys, mail, pass), reset: (mail) => auth.sendPasswordResetEmail(keys, mail) };
  let stops = [];
  const watch = (user) => {
    stops.forEach((stop) => stop());
    const denied = () => { stops.forEach((stop) => stop()); stops = []; data.ready = false; rulesPage(user, () => watch(user)); };
    const from = dayKey(Date.now() - 181 * DAY);
    const liveFrom = String(Math.floor(Date.now() / LIVE_SLOT) - 290);
    stops = [
      db.onValue(db.query(db.ref(base, 'stats/days'), db.orderByKey(), db.startAt(from)), (snap) => { data.days = snap.val() || {}; data.ready = true; draw(); }, denied),
      db.onValue(db.query(db.ref(base, 'stats/live'), db.orderByKey(), db.startAt(liveFrom)), (snap) => { data.live = snap.val() || {}; if (data.ready) draw(); }, () => {}),
    ];
  };
  auth.onAuthStateChanged(keys, (user) => {
    if (user) {
      account = { user, signOut: () => auth.signOut(keys) };
      put(root, h('p', { class: 'wait' }, '正在读取…'));
      watch(user);
      return;
    }
    stops.forEach((stop) => stop());
    stops = [];
    account = null;
    Object.assign(data, { days: {}, live: {}, ready: false });
    signInPage(fire);
  });
  setInterval(() => { if (data.ready && !document.hidden && tip.hidden) draw(); }, 60e3);
}

/** Made-up numbers, so that the page can be looked at before there is anything to count. */
function demo() {
  let seed = 7;
  const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const pick = (n, share) => Math.round(n * share * (0.8 + rand() * 0.4));
  dates(150).forEach((d, i) => {
    const weekend = [0, 6].includes(new Date(d).getUTCDay()) ? 1.5 : 1;
    const people = Math.round((20 + i * 0.7) * weekend * (0.75 + rand() * 0.5));
    const fresh = pick(people, 0.62);
    const day = { people, fresh, visits: pick(people, 1.4), back1: pick(fresh, 0.21), back7: pick(fresh, 0.08), time: pick(people, 840), err: pick(people, 0.01), once_tutorial: pick(fresh, 0.86), once_trained: pick(fresh, 0.71), once_play: pick(fresh, 0.62), once_win: pick(fresh, 0.41), dev_phone: pick(people, 0.81), dev_pc: pick(people, 0.59), lang_zh: pick(people, 0.92), lang_en: pick(people, 0.48), room_new: pick(people, 0.2), room_join: pick(people, 0.27), room_back: pick(people, 0.09), ad_ask: 0 };
    for (const [k, x] of Object.entries({ direct: 0.35, invite: 0.28, search: 0.12, tiktok: 0.1, facebook: 0.08, reddit: 0.04, other: 0.03 })) day[`src_${k}`] = pick(people, x);
    for (const [k, x] of Object.entries({ 'Asia-Kuala_Lumpur': 0.42, 'Asia-Singapore': 0.18, 'Asia-Shanghai': 0.12, 'Asia-Taipei': 0.09, 'America-New_York': 0.08, 'Europe-London': 0.05, 'Asia-Tokyo': 0.04 })) day[`zone_${k}`] = pick(people, x);
    for (const [k, x] of Object.entries({ 1: 0.7, 2: 0.42, 3: 0.12, 4: 0.09, 5: 0.02, 6: 0.02 })) day[`team_${k}`] = pick(people, x);
    for (let k = 0; k < 24; k++) day[`hour_${String(k).padStart(2, '0')}`] = pick(people, 0.09 * Math.max(0.05, Math.sin(((k - 7) / 17) * Math.PI) ** 2 * (k > 6 ? 1 : 0.05) + (k > 18 ? 0.5 : 0)));
    LINES.forEach((l, a) => [...l.levels.map((x) => x.id), `cold-${l.id}`].forEach((id, b) => {
      const plays = pick(people, 0.24 / (1 + b * 0.55) / (1 + a * 0.18));
      const wins = Math.min(plays, pick(plays, id === 'station-4' ? 0.3 : 0.86 - b * 0.06));
      Object.assign(day, { [`play_${id}`]: plays, [`win_${id}`]: wins, [`secs_${id}`]: wins * (300 + b * 95), [`stars_${id}`]: Math.round(wins * (2.5 - b * 0.12)), [`hint_${id}`]: Math.round(plays * (0.4 + b * 0.25)) });
    }));
    Object.assign(day, { play_daily: pick(people, 0.2), win_daily: pick(people, 0.13), secs_daily: pick(people, 0.13) * 430, stars_daily: pick(people, 0.13) * 2, hint_daily: pick(people, 0.15), play_tutorial: day.once_tutorial, win_tutorial: pick(day.once_tutorial, 0.7), secs_tutorial: pick(day.once_tutorial, 0.7) * 110, stars_tutorial: pick(day.once_tutorial, 0.7) * 2 });
    data.days[d] = day;
  });
  const slot = Math.floor(Date.now() / LIVE_SLOT);
  for (let i = 0; i < 288; i++) data.live[String(slot - i)] = Math.round((4 + 9 * Math.sin((new Date((slot - i) * LIVE_SLOT).getHours() - 8) / 16 * Math.PI) ** 2) * (0.7 + rand() * 0.6));
  data.demo = true;
  data.ready = true;
  draw();
}

if (new URLSearchParams(location.search).has('demo')) demo();
else connect().catch((error) => { console.error(error); gate(h('p', null, '连不上数据库。请检查网络，再重新打开这一页。')); });
