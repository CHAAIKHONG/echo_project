// Runs the versions with ads against stand-ins for the CrazyGames SDK and Google's ad script. No network needed.
//   npm run e2e:portal
import assert from 'node:assert/strict';
import { serve } from './serve.js';
import { launch, solveCase, watchErrors } from './e2e.mjs';

const fakeSdk = () => {
  const log = [];
  const listeners = [];
  const data = {};
  const cfg = JSON.parse(new URLSearchParams(location.search).get('cfg') || '{}');
  window.__sdk = { log, listeners, data, adResult: 'finish' };
  const note = (name) => (...args) => { log.push([name, ...args]); };
  window.CrazyGames = { SDK: {
    init: async () => note('init')(),
    game: {
      settings: { muteAudio: Boolean(cfg.mute), disableChat: Boolean(cfg.noChat) },
      addSettingsChangeListener: (cb) => listeners.push(cb),
      loadingStop: note('loadingStop'), gameplayStart: note('gameplayStart'), gameplayStop: note('gameplayStop'), happytime: note('happytime'),
      updateRoom: note('updateRoom'), leftRoom: note('leftRoom'), inviteLink: (p) => `https://www.crazygames.com/game/x?room=${p.room}`,
      getInviteParam: () => null, addJoinRoomListener: () => {}, isInstantMultiplayer: false,
    },
    user: { systemInfo: { locale: cfg.locale || 'de-DE', device: { type: 'desktop' } }, getUser: async () => ({ username: 'PortalPlayer' }) },
    data: { getItem: (k) => data[k] ?? null, setItem: (k, v) => { data[k] = v; } },
    ad: { requestAd: (type, cb) => {
      log.push(['ad', type]);
      if (window.__sdk.adResult === 'error') return setTimeout(() => cb.adError({ code: 'unfilled' }), 30);
      setTimeout(cb.adStarted, 30);
      return setTimeout(cb.adFinished, 120);
    } },
  } };
};

const browser = await launch();
const errors = [];
async function open(folder, port, { cfg = {}, sdk = true } = {}) {
  const server = await serve(folder, port);
  const context = await browser.newContext({ viewport: { width: 800, height: 450 } });
  await context.route('https://sdk.crazygames.com/**', (r) => (sdk ? r.fulfill({ contentType: 'text/javascript', body: `(${fakeSdk})()` }) : r.abort()));
  const page = await context.newPage();
  if (sdk) watchErrors(page, errors);
  await page.goto(`http://localhost:${port}/?cfg=${encodeURIComponent(JSON.stringify(cfg))}`);
  await page.waitForSelector('.entry');
  return { page, done: async () => { await context.close(); server.close(); }, calls: (name) => page.evaluate((n) => window.__sdk.log.filter((x) => x[0] === n).length, name) };
}
/** Puts a player with this progress in the case list of the first theme. */
const visitLobby = async (page, progress, save) => {
  await page.evaluate(save, JSON.stringify(progress));
  await page.reload();
  await page.click('.entry.lead');
  await page.click('.print >> nth=0');
  await page.waitForSelector('.cases');
};
// the first cases of each theme are free; the one after them is next in line here
const AFTER_FREE = { tutorial: 1, 'archive-1': 1, 'archive-2': 2, 'archive-3': 2, 'station-1': 1, 'station-2': 1, 'detective-1': 1, 'detective-2': 1 };
const fourth = '.cases > .case >> nth=3';
const watch = '.folder .primary:has-text("▶")';

const start = async (page, id) => {
  await page.evaluate((x) => window.__game.startSolo(x), id);
  await page.waitForFunction((x) => window.__game.session?.state?.meta.levelId === x && window.__game.session.game, id);
};
const lose = (page) => page.evaluate(() => { const s = window.__game.session; return s.room.update({ 'meta/status': 'lost', 'meta/endedAt': s.room.now() }); });

async function basicLaunch() {
  const { page, calls, done } = await open('dist/test-crazygames', 8221);
  assert.equal(await page.textContent('.entry.lead b'), 'Play solo', 'unknown locales fall back to English');
  assert.equal(await calls('loadingStop'), 1);
  await start(page, 'archive-1');
  assert.equal(await calls('gameplayStart'), 1);
  await solveCase(page, 'archive-1');
  assert.equal(await calls('gameplayStop'), 1);
  assert.equal(await calls('happytime'), 1, 'three stars celebrate');
  assert.ok((await page.evaluate(() => window.__sdk.data['echo-progress'])).includes('archive-1'), 'progress is saved in the portal account');
  assert.equal(await page.evaluate(() => localStorage.getItem('echo-progress')), null);
  await page.click('.report .primary');
  await page.waitForFunction(() => window.__game.session.state.meta.levelId === 'archive-2' && window.__game.session.state.meta.status === 'playing');
  await lose(page);
  await page.waitForSelector('.report.lost');
  assert.doesNotMatch(await page.textContent('.actions'), /ad for/, 'no reward button while ads are off');
  assert.equal(await calls('ad'), 0, 'Basic Launch shows no ads');
  assert.deepEqual(await page.evaluate((p) => { window.__sdk.data['echo-progress'] = p; const g = window.__game; return ['archive-4', 'station-3', 'detective-3'].map((id) => g.access(id)); }, JSON.stringify(AFTER_FREE)), ['open', 'open', 'open'], 'nothing is sealed while ads are off');
  await done();
  console.log('ok  Basic Launch build');
}

async function fullLaunch() {
  const { page, calls, done } = await open('dist/test-crazygames-ads', 8222, { cfg: { locale: 'zh-CN' } });
  assert.equal(await page.textContent('.entry.lead b'), '单人调查');
  await start(page, 'archive-1');
  assert.equal(await calls('ad'), 0, 'no ad before the first case');
  await lose(page);
  const before = await page.waitForSelector('.report.lost').then(() => page.evaluate(() => window.__game.session.state.meta.endedAt - window.__game.session.state.meta.startedAt));
  await page.evaluate(() => { window.__sdk.adResult = 'error'; });
  await page.click('.actions .primary >> nth=1');
  await page.waitForSelector('.toast.bad');
  assert.equal(await page.evaluate(() => window.__game.session.state.meta.status), 'lost', 'a failed ad gives no reward');
  const from = await page.evaluate(() => { window.__sdk.adResult = 'finish'; return window.__game.session.room.now(); });
  await page.click('.actions .primary >> nth=1');
  await page.waitForFunction(() => window.__game.session.state.meta.status === 'playing');
  const m = await page.evaluate(() => { const { state, room } = window.__game.session; return { bonus: state.meta.bonus, startedAt: state.meta.startedAt, now: room.now() }; });
  assert.equal(m.bonus, 300);
  const resumed = m.startedAt + before; // must be the moment the ad ended, however slow this computer is
  assert.ok(resumed >= from && resumed <= m.now, 'the clock carries on from where it stopped');
  await solveCase(page, 'archive-1');
  await page.click('.report .primary');
  await page.waitForFunction(() => window.__game.session.state.meta.levelId === 'archive-2' && window.__game.session.state.meta.status === 'playing');
  assert.deepEqual(await page.evaluate(() => window.__sdk.log.filter((x) => x[0] === 'ad').map((x) => x[1])), ['rewarded', 'rewarded', 'midgame']);
  // closing the last free case with fewer than three stars leaves the next one sealed: an ad opens it and starts it
  await page.evaluate(() => { window.__sdk.log.length = 0; const s = window.__game.session; window.__sdk.data['echo-progress'] = '{"archive-1":1,"archive-2":1}'; return s.room.update({ 'meta/levelId': 'archive-3', 'meta/status': 'won', 'meta/endedAt': s.room.now(), hints: { a: { b: 1 } } }); });
  await page.waitForSelector('.report.won');
  assert.equal(await page.evaluate(() => window.__game.access('archive-4')), 'sealed');
  const offers = await page.$$eval('.actions .primary.big', (list) => list.map((b) => getComputedStyle(b)).map((c) => [c.fontSize, c.backgroundColor, c.color, c.height].join()));
  assert.equal(offers.length, 2, 'there is a way without an ad');
  assert.equal(offers[0], offers[1], 'and both ways look alike');
  await page.click('.actions .primary >> nth=0');
  await page.waitForFunction(() => window.__game.session.state.meta.levelId === 'archive-4' && window.__game.session.state.meta.status === 'playing');
  assert.deepEqual(await page.evaluate(() => window.__sdk.log.filter((x) => x[0] === 'ad').map((x) => x[1])), ['rewarded'], 'one ad for one case, not two in a row');
  assert.ok((await page.evaluate(() => window.__sdk.data['echo-unsealed'])).includes('archive-4'), 'it stays open');
  await done();
  console.log('ok  Full Launch build with ads');
}

/** Stands in for Google's script: `mode` decides how the next ad ends. */
const fakeGoogle = () => {
  window.__google = { mode: 'none', shown: 0 };
  const run = (o) => {
    if (!o.type) return;
    const { mode } = window.__google;
    if (mode === 'none') { setTimeout(() => o.adBreakDone({ breakStatus: 'noAdPreloaded' }), 20); return; }
    setTimeout(() => o.beforeReward(() => {
      window.__google.shown++;
      o.beforeAd();
      setTimeout(() => { if (mode === 'skip') o.adDismissed(); else o.adViewed(); o.afterAd(); o.adBreakDone({ breakStatus: mode }); }, 60);
    }), 20);
  };
  const waiting = window.adsbygoogle || [];
  window.adsbygoogle = { push: run };
  waiting.forEach(run);
};

async function webAds() {
  const server = await serve('dist/test', 8224);
  const context = await browser.newContext({ viewport: { width: 1000, height: 640 }, locale: 'en-US' });
  let asked = 0;
  await context.route('https://pagead2.googlesyndication.com/**', (r) => { asked++; return r.fulfill({ contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' }, body: `(${fakeGoogle})()` }); });
  const page = await context.newPage();
  watchErrors(page, errors);
  const save = (p) => localStorage.setItem('echo-progress', p);
  await page.goto('http://localhost:8224/');
  await visitLobby(page, AFTER_FREE, save);
  assert.equal(asked, 0, 'without an AdSense code the page never contacts Google');
  await page.click(fourth);
  assert.equal(await page.locator(watch).count(), 0, 'and nothing is sealed');

  await page.goto('http://localhost:8224/?ads=test');
  await visitLobby(page, AFTER_FREE, save);
  await page.click(fourth);
  for (const mode of ['none', 'skip']) {
    await page.evaluate((m) => { window.__google.mode = m; }, mode);
    await page.click(watch);
    await page.waitForSelector('.toast.bad');
    assert.equal(await page.evaluate(() => window.__game.access('archive-4')), 'sealed', `${mode}: no reward`);
    await page.waitForSelector('.toast.bad', { state: 'detached' });
  }
  await page.evaluate(() => { window.__google.mode = 'viewed'; });
  await page.click(watch);
  await page.waitForSelector(watch, { state: 'detached' });
  assert.equal(await page.evaluate(() => window.__game.access('archive-4')), 'open');
  await page.click('.folder .primary');
  await page.waitForFunction(() => window.__game.session.state.meta.levelId === 'archive-4' && window.__game.session.game);
  await context.close();
  server.close();
  console.log('ok  web version with Google ads');
}

async function withoutSdk() {
  const { page, done } = await open('dist/test-crazygames-ads', 8223, { sdk: false });
  await start(page, 'station-1');
  await solveCase(page, 'station-1');
  await done();
  console.log('ok  still playable when the SDK is blocked');
}

try {
  await Promise.all([basicLaunch(), fullLaunch(), withoutSdk(), webAds()]);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
