// Runs the CrazyGames builds against a stand-in SDK that records every call. No network needed.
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
const start = async (page, id) => {
  await page.evaluate((x) => window.__game.startSolo(x), id);
  await page.waitForFunction((x) => window.__game.session?.state?.meta.levelId === x && window.__game.session.game, id);
};
const lose = (page) => page.evaluate(() => { const s = window.__game.session; return s.room.update({ 'meta/status': 'lost', 'meta/endedAt': s.room.now() }); });

async function basicLaunch() {
  const { page, calls, done } = await open('dist/test-crazygames', 8221);
  assert.equal(await page.textContent('.entry.lead b'), 'Start the entrance test', 'unknown locales fall back to English');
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
  await done();
  console.log('ok  Basic Launch build');
}

async function fullLaunch() {
  const { page, calls, done } = await open('dist/test-crazygames-ads', 8222, { cfg: { locale: 'zh-CN' } });
  assert.equal(await page.textContent('.entry.lead b'), '开始入职测试');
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
  await done();
  console.log('ok  Full Launch build with ads');
}

async function withoutSdk() {
  const { page, done } = await open('dist/test-crazygames-ads', 8223, { sdk: false });
  await start(page, 'station-1');
  await solveCase(page, 'station-1');
  await done();
  console.log('ok  still playable when the SDK is blocked');
}

try {
  await Promise.all([basicLaunch(), fullLaunch(), withoutSdk()]);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
