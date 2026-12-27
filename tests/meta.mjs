// Runs the Facebook version against a stand-in for Meta's SDK, behind the same kind of address list (Content
// Security Policy) that the Instant Games dashboard applies. The rooms go through the real Firebase project.
//   npm run e2e:meta
import assert from 'node:assert/strict';
import { serve } from './serve.js';
import { goTo, launch, operate, solveCase, watchErrors } from './e2e.mjs';
import { firebaseConfig } from '../js/firebase-config.js';

// what has to be entered under Instant Games > Content Security Policy, all as connect-src
export const HOSTS = [new URL(firebaseConfig.databaseURL).hostname, 'identitytoolkit.googleapis.com', 'securetoken.googleapis.com'];
const POLICY = ["default-src 'none'", "script-src 'self' https://connect.facebook.net", "style-src 'self'", "font-src 'self'", "img-src 'self' data: blob:", "media-src 'self'",
  `connect-src 'self' ${HOSTS.flatMap((h) => [`https://${h}`, `wss://${h}`]).join(' ')}`].join('; ');

const fakeKit = () => {
  const log = [];
  const cfg = JSON.parse(new URLSearchParams(location.search).get('cfg') || '{}');
  const kit = { log, data: cfg.save ? { save: JSON.stringify(cfg.save) } : {}, ad: 'finish', pause: null, resume: null };
  window.__kit = kit;
  const later = (value, ms = 20) => new Promise((yes) => { setTimeout(yes, ms, value); });
  const fail = (code) => Promise.reject(Object.assign(new Error(code), { code }));
  let started = false;
  const maker = (type) => async (id) => {
    log.push(['ad', type, id]);
    let loaded = false;
    let shown = false;
    return {
      loadAsync: () => { loaded = true; return kit.ad === 'none' ? fail('ADS_NO_FILL') : later(); },
      showAsync: () => {
        if (!loaded || shown) return fail('ADS_NOT_LOADED');
        shown = true;
        log.push(['show', type]);
        return kit.ad === 'closed' ? fail('USER_INPUT') : later();
      },
    };
  };
  const ready = (fn) => (...args) => { if (!started) throw new Error('called before initializeAsync'); return fn(...args); };
  window.FBInstant = {
    initializeAsync: async () => { await later(); started = true; log.push(['init']); },
    setLoadingProgress: ready((n) => { log.push(['progress', n]); }),
    startGameAsync: ready(async () => { await later(); log.push(['start']); }),
    getSupportedAPIs: ready(() => cfg.apis || ['inviteAsync', 'shareAsync', 'getRewardedVideoAsync', 'getInterstitialAdAsync', 'openExternalLinkAsync']),
    getLocale: ready(() => cfg.locale || 'en_US'),
    getPlatform: ready(() => cfg.platform || 'WEB'),
    getEntryPointData: ready(() => (cfg.room ? { room: cfg.room } : null)),
    onPause: (cb) => { kit.pause = cb; },
    onResume: (cb) => { kit.resume = cb; },
    inviteAsync: ready(async (payload) => { log.push(['invite', payload]); await later(); }),
    shareAsync: ready(async (payload) => { log.push(['share', payload]); await later(); }),
    openExternalLinkAsync: ready(async (url) => { log.push(['link', url]); }),
    getRewardedVideoAsync: ready(maker('rewarded')),
    getInterstitialAdAsync: ready(maker('interstitial')),
    player: {
      getDataAsync: ready(async (keys) => { await later(); if (cfg.lost) throw new Error('offline'); return Object.fromEntries(keys.filter((k) => k in kit.data).map((k) => [k, kit.data[k]])); }),
      setDataAsync: ready(async (data) => { Object.assign(kit.data, JSON.parse(JSON.stringify(data))); log.push(['save']); }),
    },
  };
};

const port = Number(process.env.PORT) || 8241;
const server = await serve(process.env.DIST || 'dist/test-meta', port);
const browser = await launch();
const errors = [];
const outside = new Set();
async function open({ cfg = {}, ads = false, blocked = false, viewport = { width: 1000, height: 640 } } = {}) {
  const context = await browser.newContext({ viewport });
  await context.route(`http://localhost:${port}/?*`, async (r) => { const response = await r.fetch(); await r.fulfill({ response, headers: { ...response.headers(), 'content-security-policy': POLICY } }); });
  await context.route('https://connect.facebook.net/**', (r) => r.fulfill({ contentType: 'text/javascript', body: `(${fakeKit})()` }));
  if (blocked) { // a browser that refuses storage inside frames of other sites
    await context.addInitScript(() => {
      for (const kind of ['localStorage', 'sessionStorage']) Object.defineProperty(window, kind, { get() { throw new DOMException('denied', 'SecurityError'); } });
    });
  }
  const page = await context.newPage();
  watchErrors(page, errors);
  page.on('request', (r) => outside.add(new URL(r.url()).host));
  page.on('websocket', (w) => outside.add(new URL(w.url()).host));
  await page.goto(`http://localhost:${port}/?cfg=${encodeURIComponent(JSON.stringify(cfg))}${ads ? '&metaads=1' : ''}`);
  await page.waitForSelector('.entry, .roomcode strong');
  return { page, context, log: (name) => page.evaluate((n) => window.__kit.log.filter((x) => x[0] === n), name), saved: async () => JSON.parse((await page.evaluate(() => window.__kit.data.save)) || '{}') };
}
const trained = { 'echo-progress': '{"tutorial":1}', 'echo-settings': '{"quality":"low","music":0,"sfx":0}' };
const start = async (page, id) => {
  await page.evaluate((x) => window.__game.startSolo(x), id);
  await page.waitForFunction((x) => window.__game.session?.state?.meta.levelId === x && window.__game.session.game, id);
};

async function alone() {
  const { page, context, log, saved } = await open({ cfg: { save: trained, locale: 'zh_CN' } });
  assert.equal(await page.textContent('.entry.lead b'), '单人调查', 'speaks the language of the Facebook account');
  assert.deepEqual(await page.evaluate(() => window.__kit.log.filter((x) => ['init', 'progress', 'start'].includes(x[0])).map((x) => x.join(' '))), ['init', 'progress 50', 'progress 100', 'start']);
  await page.click('.small-entries button:has-text("隐私说明")');
  assert.match((await log('link'))[0][1], /^https:\/\/.+\/privacy\.html$/);
  assert.equal(await page.locator('.small-entries a').count(), 0, 'no plain links to other sites');
  await start(page, 'mine-1');
  await solveCase(page, 'mine-1');
  await page.waitForTimeout(1300);
  assert.equal(JSON.parse((await saved())['echo-progress'])['mine-1'], 3, 'the progress is with the Facebook account');
  assert.equal(await page.evaluate(() => localStorage.getItem('echo-progress')), null);
  await page.click('.actions .primary');
  await page.waitForFunction(() => window.__game.session.state.meta.levelId === 'mine-2');
  assert.equal((await log('ad')).length, 0, 'no ads before there are placements');
  await page.evaluate(() => window.__kit.pause());
  await page.evaluate(() => window.__kit.resume());
  await context.close();
  console.log('ok  start, language, save and links');
}

async function ads() {
  const free = { ...trained, 'echo-progress': '{"tutorial":1,"mine-1":1}' };
  const { page, context, log } = await open({ cfg: { save: free }, ads: true });
  const shown = async () => (await log('show')).map((x) => x[1]);
  await start(page, 'mine-2');
  assert.deepEqual(await shown(), [], 'no ad at the start');
  // three stars are not reached, so the next case is sealed: closing the ad early leaves it so, watching it opens it
  await page.evaluate(() => { window.__kit.ad = 'closed'; const s = window.__game.session; return s.room.update({ 'meta/status': 'won', 'meta/endedAt': s.room.now(), hints: { 0: { 0: 1 } } }); });
  await page.waitForSelector('.report.won');
  await page.click('.actions .primary >> nth=0');
  await page.waitForSelector('.toast.bad');
  assert.equal(await page.evaluate(() => window.__game.access('mine-3')), 'sealed');
  await page.evaluate(() => { window.__kit.ad = 'finish'; });
  await page.click('.actions .primary >> nth=0');
  await page.waitForFunction(() => window.__game.session.state.meta.levelId === 'mine-3' && window.__game.session.state.meta.status === 'playing');
  assert.deepEqual(await shown(), ['rewarded', 'rewarded'], 'and no second ad right behind it');
  await context.close();
  console.log('ok  ads');
}

async function hardCases() {
  // the saved data cannot be read: play on, but never write over it
  const lost = await open({ cfg: { lost: true } });
  await start(lost.page, 'tutorial');
  await lost.page.waitForTimeout(1300);
  assert.equal((await lost.log('save')).length, 0);
  await lost.context.close();
  // the browser refuses storage, on a phone
  const { page, context } = await open({ cfg: { save: trained, platform: 'ANDROID' }, blocked: true, viewport: { width: 390, height: 760 } });
  assert.ok(await page.evaluate(() => document.documentElement.classList.contains('touch')));
  await start(page, 'station-1');
  await solveCase(page, 'station-1');
  await context.close();
  console.log('ok  unreadable save, blocked storage');
}

async function together() {
  const host = await open({ cfg: { save: { ...trained, 'echo-name': 'Ann' } } });
  await host.page.click('.entry >> nth=1');
  await host.page.click('.paper .primary');
  await host.page.waitForSelector('.roomcode strong', { timeout: 20000 });
  const code = await host.page.textContent('.roomcode strong');
  await host.page.click('.roomcode .primary');
  await host.page.waitForFunction(() => window.__kit.log.some((x) => x[0] === 'invite'));
  const [, invite] = (await host.log('invite'))[0];
  assert.equal(invite.data.room, code);
  assert.match(invite.image, /^data:image\/jpeg;base64,.{1000}/);
  assert.ok(invite.text.length > 10);
  // the friend opens the invitation and lands in the room, even with storage refused
  const guest = await open({ cfg: { save: { ...trained, 'echo-name': 'Ben' }, room: code }, blocked: true });
  await guest.page.waitForSelector('.roomcode strong', { timeout: 20000 });
  await host.page.waitForFunction(() => document.querySelectorAll('.teamcard .team li').length === 2, null, { timeout: 10000 });
  assert.equal(await host.page.locator('.teamcard button').count(), 0, 'no voice chat here');
  await host.page.click('.print[data-theme=station]');
  await host.page.click('.folder .primary');
  for (const { page } of [host, guest]) await page.waitForSelector('.timer:not([hidden])', { timeout: 15000 });
  assert.equal(await host.page.evaluate(() => window.__game.session.game.puzzles[0].fragments.length), 2);
  await goTo(guest.page, 0, null);
  await guest.page.keyboard.press('e');
  await guest.page.waitForSelector('.lock');
  await operate(guest.page, 0);
  await guest.page.click('.lock > .primary');
  await host.page.waitForFunction(() => window.__game.session.state.solved?.[0], null, { timeout: 10000 });
  // tidy up: the test leaves no room behind
  await guest.page.evaluate(async () => { const s = window.__game.session; await s.room.leave('player'); });
  await host.page.evaluate(async () => { const s = window.__game.session; await s.room.leave('room'); });
  for (const { context } of [host, guest]) await context.close();
  console.log('ok  invitation and a room through Firebase');
}

try {
  await Promise.all([alone(), ads(), together()]);
  await hardCases();
  assert.deepEqual(errors, []);
  outside.delete(`localhost:${port}`);
  outside.delete('connect.facebook.net');
  outside.delete('');
  assert.deepEqual([...outside].filter((h) => !HOSTS.includes(h)), [], 'only the listed addresses are used');
  console.log(`addresses used: ${[...outside].join(', ')}`);
} finally {
  await browser.close();
  server.close();
}
