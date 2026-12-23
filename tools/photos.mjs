// Takes the pictures on the theme cards inside the game's own rooms and saves them in img/.
//   node tools/build.mjs test && node tools/photos.mjs      (needs Google Chrome)
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { serve } from '../tests/serve.js';

const VIEWS = { // where the photographer stands in the first room
  archive: { x: -0.7, z: 2.5, yaw: 0.98, pitch: -0.1 },
  station: { x: -0.6, z: 1.3, yaw: 0.93, pitch: 0.02 },
  detective: { x: 0.5, z: 0.7, yaw: 1.06, pitch: 0.02 },
  mine: { x: -1.3, z: 2.7, yaw: -0.98, pitch: -0.13 },
};
const WIDTH = 640;
const HEIGHT = 800;

const server = await serve('dist/test', 8231);
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
try {
  await mkdir('img', { recursive: true });
  const page = await browser.newPage({ viewport: { width: 1000, height: 1000 } });
  await page.addInitScript(() => localStorage.setItem('echo-settings', JSON.stringify({ quality: 'high', music: 0, sfx: 0, calm: true })));
  await page.goto('http://localhost:8231/');
  await page.waitForSelector('.entry');
  for (const [id, view] of Object.entries(VIEWS)) {
    await page.evaluate((x) => window.__game.startSolo(`${x}-1`), id);
    await page.waitForFunction((x) => window.__game.session?.state?.meta.levelId === `${x}-1` && window.__game.session.game, id);
    await page.evaluate((pose) => {
      const { world } = window.__game.session.game;
      Object.assign(world.pose, pose);
      world.scene.traverse((o) => { if (o.isSprite) o.material.visible = false; });
      for (const el of document.querySelectorAll('.game > :not(.stage), #toasts')) el.style.visibility = 'hidden';
    }, view);
    await page.waitForTimeout(1200);
    await page.screenshot({ path: `img/${id}.jpg`, type: 'jpeg', quality: 80, clip: { x: (1000 - WIDTH) / 2, y: 130, width: WIDTH, height: HEIGHT } });
    console.log(`img/${id}.jpg`);
  }
} finally {
  await browser.close();
  server.close();
}
