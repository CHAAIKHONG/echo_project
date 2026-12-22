// Two separate browsers play one case together through the real Firebase project, then clean up the room.
//   npm run e2e:online
import assert from 'node:assert/strict';
import { serve } from './serve.js';
import { goTo, launch, operate, watchErrors } from './e2e.mjs';

const port = Number(process.env.PORT) || 8198;
const shots = process.env.SHOTS;
const server = await serve(process.env.DIST || 'dist/test', port);
const browser = await launch();
const errors = [];
const base = `http://localhost:${port}/`;
const open = async (name, url, viewport = { width: 1280, height: 720 }) => {
  const context = await browser.newContext({ viewport, locale: 'zh-CN' });
  await context.addInitScript((n) => { localStorage.setItem('echo-name', n); localStorage.setItem('echo-settings', JSON.stringify({ quality: 'low', music: 0, sfx: 0 })); }, name);
  const page = await context.newPage();
  watchErrors(page, errors);
  await page.goto(url);
  return page;
};
const session = (page, fn, arg) => page.evaluate(fn, arg);
let host;
let guest;
try {
  host = await open('阿明', base);
  await host.click('.entry >> nth=1');
  await host.click('.paper .primary');
  await host.waitForSelector('.roomcode strong', { timeout: 20000 });
  const code = await host.textContent('.roomcode strong');
  assert.match(code, /^[A-Z2-9]{5}$/);

  // a code that does not exist is explained, not just refused
  guest = await open('小雅', base);
  await guest.click('.entry >> nth=1');
  await guest.fill('input.code', 'ZZZZ9');
  await guest.keyboard.press('Enter');
  await guest.waitForSelector('.toast.bad', { timeout: 20000 });
  assert.match(await guest.textContent('.toast.bad'), /ZZZZ9/);

  // the invite link leads straight to the join screen
  await guest.goto(`${base}?room=${code}`);
  await guest.click('.paper .primary');
  await guest.waitForSelector('.roomcode strong', { timeout: 20000 });
  await host.waitForFunction(() => document.querySelectorAll('.teamcard .team li').length === 2, null, { timeout: 10000 });
  if (shots) await host.screenshot({ path: `${shots}/online-lobby.png` });
  await host.click('.folder .primary');
  for (const p of [host, guest]) await p.waitForSelector('.timer:not([hidden])', { timeout: 15000 });

  // chat reaches the other player, and rude words do not
  await host.keyboard.press('t');
  await host.fill('.panel input', '你看到什么 fuck');
  await host.keyboard.press('Enter');
  await guest.waitForSelector('.toast', { timeout: 10000 });
  assert.doesNotMatch(await guest.textContent('#toasts'), /fuck/);
  await host.keyboard.press('Escape');

  // each document is readable by exactly one of the two
  const total = await session(host, () => window.__game.session.game.puzzles.length);
  for (let i = 0; i < total; i++) {
    const docs = await session(host, (n) => window.__game.session.game.puzzles[n].fragments.length, i);
    for (let j = 0; j < docs; j++) {
      let readers = 0;
      for (const p of [host, guest]) {
        await goTo(p, i, j);
        await p.keyboard.press('e');
        await p.waitForSelector('.panel');
        readers += await p.locator('.sheet').count();
        if (shots && i === 0 && j === 0) await p.screenshot({ path: `${shots}/online-doc-${p === host ? 'host' : 'guest'}.png` });
        await p.keyboard.press('Escape');
      }
      assert.equal(readers, 1, `document ${j} of room ${i}`);
    }
    const p = i % 2 ? host : guest;
    await goTo(p, i, null);
    await p.keyboard.press('e');
    await p.waitForSelector('.lock');
    await operate(p, i);
    await p.click('.lock > .primary');
    for (const q of [host, guest]) await q.waitForFunction((n) => window.__game.session.state.solved?.[n], i, { timeout: 10000 });
    if (shots && i === 0) {
      await session(host, () => { const { pose } = window.__game.session.game.world; pose.x = 0; pose.z = 3; pose.yaw = 0; });
      await session(guest, () => { const { pose } = window.__game.session.game.world; pose.x = 0.6; pose.z = 0; pose.yaw = 2.6; });
      await host.waitForTimeout(1200);
      await host.screenshot({ path: `${shots}/online-friend.png` });
    }
  }
  for (const p of [host, guest]) await p.waitForSelector('.report.won', { timeout: 10000 });

  // the last one out removes the room
  await guest.click('.report .quiet');
  await guest.waitForSelector('.entry');
  await host.waitForTimeout(800);
  await host.click('.report .quiet');
  await host.waitForSelector('.entry');
  await guest.goto(`${base}?room=${code}`);
  await guest.click('.paper .primary');
  await guest.waitForSelector('.toast.bad', { timeout: 20000 });
  assert.match(await guest.textContent('.toast.bad'), new RegExp(code));
  assert.deepEqual(errors, []);
  console.log('ok  two browsers finished a case together, room removed afterwards');
} finally {
  await browser.close();
  server.close();
}
