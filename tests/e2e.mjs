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
  else if (input.kind === 'wave') { for (let k = 0; k < answer.length; k++) await click(`.tuner .stepper >> nth=${k} >> button >> nth=1`, Number(answer[k]) - 1); } else if (input.kind === 'clock') {
    await click('.stepper >> nth=0 >> button >> nth=1', Math.floor(answer / 60));
    await click('.stepper >> nth=1 >> button >> nth=1', (answer % 60) / 5);
  } else if (input.kind === 'punch') { for (let k = 0; k < 16; k++) if (answer[k] === '1') await click(`.punch.input button >> nth=${k}`); } else if (input.kind === 'maze') {
    for (const m of answer) await page.keyboard.press({ U: 'ArrowUp', D: 'ArrowDown', L: 'ArrowLeft', R: 'ArrowRight' }[m]);
  } else if (input.kind === 'stars') { for (const id of answer.split(',')) await click(`[data-star="${id}"]`); } else if (input.kind === 'valves') { for (let k = 0; k < answer.length; k++) await click(`.valves .stepper >> nth=${k} >> button >> nth=1`, Number(answer[k])); } else if (input.kind === 'dock') {
    const [x, y, hour] = answer.split(',').map(Number);
    await click(x > 0 ? '.go-R' : '.go-L', Math.abs(x));
    await click(y > 0 ? '.go-U' : '.go-D', Math.abs(y));
    await click('.spin-r', hour % 12);
  } else if (input.kind === 'map') await click(`[data-cell="${answer}"]`);
  else if (input.kind === 'pick') { for (const [k, id] of answer.split(',').entries()) await click(`.trays > div >> nth=${k} >> button >> nth=1`, input.options.findIndex((o) => o.id === id) + 1); } else if (input.kind === 'drill') {
    await click('.lock .centre button >> nth=3', Math.floor(answer / 10));
    await click('.lock .centre button >> nth=2', answer % 10);
  } else if (input.kind === 'track') { for (let k = 0; k < answer.length; k++) await click(`.levers > div >> nth=${k} >> button >> nth=${answer[k] === 'L' ? 0 : 1}`); } else if (input.kind === 'lift') { for (const n of answer) await click(`.levels button >> nth=${n - 1}`); } else if (input.kind === 'tray') {
    for (const [k, id] of answer.split(',').entries()) {
      await click(`.tray button >> nth=${k}`);
      await click(`.stock button >> nth=${input.gems.findIndex((g) => g.id === id)}`);
    }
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

/** The help explains how to start at once, then goes on step by step until it shows the answer. */
async function helpSteps(page) {
  await page.keyboard.press('h');
  await page.waitForSelector('.clues li');
  const { clues, solution, start } = await here(page, () => { const p = window.__game.session.game.puzzles[0]; return { clues: p.fragments.length, solution: p.solution, start: p.hints[0] }; });
  assert.equal(await page.locator('.clues li').count(), clues);
  await page.click('.hintbox .primary');
  await page.waitForSelector('.steps .hint');
  assert.ok((await page.textContent('.steps')).includes(start.zh) || (await page.textContent('.steps')).includes(start.en));
  assert.equal(await page.locator('.hintbox .primary:disabled').count(), 1, 'the next step takes a moment');
  // pretend that time has passed
  for (const n of [2, 3, 4]) {
    await here(page, (k) => window.__game.session.room.update({ [`hints/0/${k}`]: 1 }), n - 2);
    await page.waitForSelector('.hintbox .primary:not(:disabled)');
    await page.click('.hintbox .primary');
    await page.waitForFunction((k) => document.querySelectorAll('.steps .hint').length === k, n);
  }
  const answer = await page.textContent('.steps .final');
  assert.ok(answer.includes(solution.zh) || answer.includes(solution.en));
  await page.keyboard.press('Escape');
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
  await page.click('.report .primary'); // on to what was chosen before the training: the themes
  await page.waitForSelector('.prints');
  assert.equal(await page.locator('.print').count(), await here(page, () => window.__game.allLevels().filter((l) => l.index === 0).length));
  await page.click('.print[data-theme=mine]');
  await page.waitForSelector('.case[aria-pressed=true]');
  assert.equal(await page.locator('.cases > .case').count(), 6);
  assert.equal(await page.locator('.cases > .case:not(:disabled)').count(), 1, 'a new player starts with the first case');
  await page.click('.folder .primary');
  await page.waitForFunction(() => window.__game.session?.state.meta.levelId === 'mine-1' && window.__game.session.state.meta.status === 'playing' && document.querySelector('.timer:not([hidden])'));
  await helpSteps(page);
  await thirdPerson(page);
}

/** V puts the camera behind the detective. It never ends up in a wall, and V brings it back. */
async function thirdPerson(page) {
  const eye = () => here(page, () => ({ ...window.__game.session.game.world.eye, pose: { ...window.__game.session.game.world.pose } }));
  const stand = async (pose) => { await here(page, (p) => Object.assign(window.__game.session.game.world.pose, p), pose); await page.waitForTimeout(900); return eye(); };
  assert.equal((await eye()).back, 0);
  await page.keyboard.press('v');
  const free = await stand({ x: 0, z: 0.5, yaw: 0, pitch: -0.05 });
  assert.ok(free.back > 0.9 && free.z > 2.5, `the camera stands behind (${JSON.stringify(free)})`);
  for (const pose of [{ x: 0, z: 4.5, yaw: 0, pitch: 0 }, { x: 4.4, z: -3.5, yaw: Math.PI / 2, pitch: 0.7 }, { x: -4.4, z: 3.6, yaw: 2.4, pitch: -0.9 }, { x: 0, z: -4.3, yaw: Math.PI, pitch: 0 }]) {
    const e = await stand(pose);
    assert.ok(Math.abs(e.x) < 4.95 && e.z < 4.95 && e.z > -4.95 && e.y > 0.2 && e.y < 2.8, `inside the room: ${JSON.stringify(e)}`);
  }
  await page.keyboard.press('v');
  await page.waitForTimeout(300);
  assert.equal((await eye()).back, 0);
}

/** Someone who knows the game can skip the training, with the mouse still held by the game. */
async function skipTraining(page, base) {
  await page.goto(base);
  await page.click('.entry >> nth=1');
  await page.waitForSelector('.coach:not([hidden])');
  await page.keyboard.press('k');
  await page.waitForSelector('.paper input'); // the friends screen, as chosen
  await page.click('.backlink');
  await page.click('.entry.lead');
  await page.waitForSelector('.prints');
}

/** The cookie question really decides: nothing is remembered before a yes, and a no removes and stops everything. */
async function cookies(page, base) {
  const sent = [];
  await page.route('**/stats-here**', (r) => { sent.push(...Object.keys(JSON.parse(r.request().postData())).map((k) => k.split('/').pop())); return r.fulfill({ status: 204 }); });
  const url = `${base}?stats=${encodeURIComponent(`${base}stats-here`)}`;
  const notes = () => here(page, () => Object.keys(localStorage).filter((k) => /^echo-(seen|live|once-)/.test(k)));
  const settle = () => page.waitForTimeout(3400);
  await page.goto(url);
  await page.waitForSelector('.consent');
  await settle();
  assert.ok(sent.includes('visits') && !sent.includes('people'), 'without an answer only openings are counted');
  assert.deepEqual(await notes(), []);
  assert.equal(await page.locator('.consent .yes').count(), 2, 'yes and no look alike');
  await page.click('.consent .yes >> nth=0');
  await page.waitForSelector('.consent', { state: 'detached' });
  await settle();
  assert.ok(sent.includes('people') && sent.includes('fresh'));
  assert.equal(sent.filter((x) => x === 'visits').length, 1);
  assert.ok((await notes()).includes('echo-seen'));
  // the answer stays, and can be changed in the settings
  await page.reload();
  await page.waitForSelector('.entry');
  assert.equal(await page.locator('.consent').count(), 0);
  await page.click('.small-entries button:has-text("设置")');
  await page.click('.settings button:has-text("Cookie 设置")');
  assert.deepEqual(await page.$$eval('.cookie input', (l) => l.map((x) => [x.checked, x.disabled])), [[true, true], [true, false]], 'ads are not mentioned while there are none');
  await page.click('.cookie >> nth=1');
  await page.click('.cookies .primary');
  assert.deepEqual(await notes(), [], 'a no removes the notes');
  await page.keyboard.press('Escape');
  await settle();
  sent.length = 0;
  await here(page, () => window.__game.startSolo('mine-1'));
  await settle();
  assert.deepEqual(sent, [], 'and stops the counting');
  assert.ok(await here(page, () => localStorage.getItem('echo-consent')));
  // refusing straight away, from the link in the privacy page
  await here(page, () => localStorage.clear());
  await page.goto(`${base}privacy.html`);
  await page.click('a[href="./#cookies"] >> nth=0');
  await page.waitForSelector('.cookies .cookie');
  assert.equal(await page.locator('.cookie input:checked').count(), 1, 'nothing is ticked in advance');
  await page.click('.cookies .primary');
  await page.waitForSelector('.entry');
  assert.equal(await page.locator('.consent').count(), 0);
}

const FROM_BEHIND = ['archive-2', 'station-3', 'detective-4', 'mine-5']; // these are played in third person
async function playLevel(page, id) {
  await here(page, (view) => localStorage.setItem('echo-view', view), FROM_BEHIND.includes(id) ? 'third' : 'first');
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
    const levels = wanted ? wanted.filter((id) => !['tutorial', 'cookies'].includes(id)) : [...await here(probe, () => window.__game.allLevels().map((l) => l.id)), 'cold-3-AAAAA-archive', 'cold-3-BBBBB-station', 'cold-3-CCCCC-detective', 'cold-3-DDDDD-mine', 'daily-2026-12-25'];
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
    if (!wanted || wanted.includes('cookies')) jobs.push(newPage(false).then((p) => cookies(p, base)).then(() => console.log('ok  cookie choices')));
    if (withTutorial) jobs.push(newPage(false).then((p) => skipTraining(p, base)).then(() => console.log('ok  training skipped')), newPage(false).then((p) => tutorial(p, base)).then(() => console.log('ok  training, themes, first case and hints')));
    await Promise.all(jobs);
    assert.deepEqual(errors, []);
    console.log(`all ${levels.length} cases can be finished`);
  } finally {
    await browser.close();
    server.close();
  }
}

if (process.argv[1]?.endsWith('e2e.mjs')) await main();
