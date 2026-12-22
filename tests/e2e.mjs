// Plays the built game in a real Chrome: walks to every document, reads it through the right lens,
// opens every lock with real clicks and keys, and checks the results screen.
//   npm run e2e                 (needs Google Chrome)
//   SHOTS=folder npm run e2e    also saves a picture of each case
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium } from 'playwright-core';
import { serve } from './serve.js';

const dist = process.env.DIST || 'dist/test';
const port = Number(process.env.PORT) || 8197;
const shots = process.env.SHOTS;
const WORKERS = 4;
export const launch = () => chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });

export function watchErrors(page, errors) {
  page.on('pageerror', (e) => errors.push(e.stack || String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
}

const here = (page, fn, arg) => page.evaluate(fn, arg);
const status = (page) => here(page, () => window.__game.session.state.meta.status);

/** Puts the player next to an object, the way walking there would. */
export const goTo = (page, puzzle, frag) => here(page, ([i, j]) => {
  const { SPOTS, centreZ, session } = window.__game;
  const { pose } = session.game.world;
  if (j === null) { pose.x = 2.35; pose.z = centreZ(i) - 3.7; pose.yaw = 0; } else {
    const [x, z] = SPOTS[j];
    pose.x = x - Math.sign(x) * 1.1;
    pose.z = centreZ(i) + z;
    pose.yaw = x < 0 ? Math.PI / 2 : -Math.PI / 2;
  }
  return session.game.world.nearest();
}, [puzzle, frag]);

export async function operate(page, i) {
  const { input, answer } = await here(page, (n) => {
    const p = window.__game.session.game.puzzles[n];
    return { input: JSON.parse(JSON.stringify(p.input)), answer: p.answer };
  }, i);
  const click = async (selector, times = 1) => { for (let n = 0; n < times; n++) await page.click(selector); };
  if (input.kind === 'digits' || input.kind === 'letters') await page.keyboard.type(answer);
  else if (input.kind === 'switches') { for (let k = 0; k < 5; k++) if (answer[k] === '1') await click(`.switch >> nth=${k}`); } else if (input.kind === 'order') {
    const left = input.items.map((x) => x.id);
    for (const id of answer.split(',')) {
      await click(`.slots + .row button >> nth=${left.indexOf(id)}`);
      left.splice(left.indexOf(id), 1);
    }
  } else if (input.kind === 'choice') await click(`.choices button >> nth=${input.options.findIndex((o) => o.id === answer)}`);
  else if (input.kind === 'wave') { for (let k = 0; k < 4; k++) await click(`.tuner .stepper >> nth=${k} >> button >> nth=1`, Number(answer[k]) - 1); } else if (input.kind === 'clock') {
    await click('.stepper >> nth=0 >> button >> nth=1', Math.floor(answer / 60));
    await click('.stepper >> nth=1 >> button >> nth=1', (answer % 60) / 5);
  } else if (input.kind === 'punch') { for (let k = 0; k < 16; k++) if (answer[k] === '1') await click(`.punch.input button >> nth=${k}`); } else if (input.kind === 'maze') {
    for (const m of answer) await page.keyboard.press({ U: 'ArrowUp', D: 'ArrowDown', L: 'ArrowLeft', R: 'ArrowRight' }[m]);
  } else throw new Error(`no way to operate ${input.kind}`);
}

export async function solveCase(page, name) {
  const total = await here(page, () => window.__game.session.game.puzzles.length);
  for (let i = 0; i < total; i++) {
    const docs = await here(page, (n) => window.__game.session.game.puzzles[n].fragments.length, i);
    for (let j = 0; j < docs; j++) {
      assert.equal(await goTo(page, i, j), `doc-${i}-${j}`, `${name}: document ${j} of room ${i} is within reach`);
      await page.keyboard.press('e');
      const change = page.locator('.blocked .primary');
      if (await change.count()) await change.click();
      await page.waitForSelector('.sheet', { timeout: 4000 });
      if (shots && j === 0) await page.screenshot({ path: join(shots, `${name}-${i}-doc.png`) });
      await page.keyboard.press('Escape');
    }
    assert.equal(await goTo(page, i, null), `lock-${i}`, `${name}: lock ${i} is within reach`);
    if (shots) { await page.waitForTimeout(250); await page.screenshot({ path: join(shots, `${name}-${i}-room.png`) }); }
    await page.keyboard.press('e');
    await page.waitForSelector('.lock');
    await operate(page, i);
    if (shots) await page.screenshot({ path: join(shots, `${name}-${i}-lock.png`) });
    await page.click('.lock > .primary');
    await page.waitForFunction((n) => window.__game.session.state.solved?.[n], i, { timeout: 4000 });
  }
  await page.waitForSelector('.report.won', { timeout: 6000 });
}

async function tutorial(page, base) {
  await page.goto(base);
  await page.click('.entry.lead');
  await page.waitForSelector('.coach:not([hidden])');
  const first = await page.textContent('.coach p');
  await page.keyboard.down('w');
  await page.waitForSelector('.aim:not([hidden])'); // the mouse turns the view without pressing anything
  const yaw = () => here(page, () => window.__game.session.game.world.pose.yaw);
  await page.mouse.move(700, 300);
  const before = await yaw();
  await page.mouse.move(500, 300, { steps: 6 });
  assert.ok(await yaw() > before + 0.3, 'moving the mouse left turns left');
  await page.waitForTimeout(1500);
  await page.keyboard.up('w');
  await page.waitForFunction((x) => document.querySelector('.coach p').textContent !== x, first, { timeout: 5000 });
  await solveCase(page, 'tutorial');
  await page.click('.report .primary'); // straight into the first real case
  await page.waitForFunction(() => window.__game.session?.state.meta.levelId === 'archive-1' && window.__game.session.state.meta.status === 'playing' && document.querySelector('.timer:not([hidden])'));
}

async function playLevel(page, id) {
  await here(page, (x) => window.__game.startSolo(x), id);
  await page.waitForFunction((x) => window.__game.session?.state?.meta.levelId === x && window.__game.session.game, id, { timeout: 8000 });
  await solveCase(page, id);
  assert.equal(await status(page), 'won');
}

async function main() {
  if (shots) await mkdir(shots, { recursive: true });
  const server = await serve(dist, port);
  const browser = await launch();
  const base = `http://localhost:${port}/`;
  const errors = [];
  const newPage = async (seen) => {
    const context = await browser.newContext({ viewport: { width: 1280, height: 720 }, locale: process.env.LOCALE || 'zh-CN' });
    if (seen) await context.addInitScript(() => localStorage.setItem('echo-settings', JSON.stringify({ quality: 'low', music: 0, sfx: 0 })));
    const page = await context.newPage();
    watchErrors(page, errors);
    return page;
  };
  try {
    const probe = await newPage(true);
    await probe.goto(base);
    await probe.waitForSelector('.entry');
    const wanted = process.env.ONLY?.split(',');
    const withTutorial = !wanted || wanted.includes('tutorial');
    const levels = wanted ? wanted.filter((id) => id !== 'tutorial') : [...await here(probe, () => window.__game.allLevels().map((l) => l.id)), 'cold-3-AAAAA', 'cold-3-BBBBB', 'cold-3-CCCCC', 'daily-2026-12-25'];
    await probe.context().close();
    const queue = [...levels];
    const work = async () => {
      const page = await newPage(true);
      await page.goto(base);
      await page.waitForSelector('.entry');
      while (queue.length) {
        const id = queue.shift();
        await playLevel(page, id);
        console.log(`ok  ${id}`);
      }
      await page.context().close();
    };
    const jobs = Array.from({ length: Math.min(WORKERS, levels.length) }, work);
    if (withTutorial) jobs.push(newPage(false).then((p) => tutorial(p, base)).then(() => console.log('ok  tutorial, then the first case')));
    await Promise.all(jobs);
    assert.deepEqual(errors, []);
    console.log(`all ${levels.length} cases can be finished`);
  } finally {
    await browser.close();
    server.close();
  }
}

if (process.argv[1]?.endsWith('e2e.mjs')) await main();
