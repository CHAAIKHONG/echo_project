// The database refuses a whole batch of counters if one name does not fit its rules, so every name is checked here.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

globalThis.location = { search: '', hostname: 'example.com' };
globalThis.window = globalThis;
const { caseKey, dayKey, hourOf, sourceOf } = await import('../js/stats.js');
const { allLevels, getLevel, dailyId, LINES } = await import('../js/levels.js');
const { rules } = JSON.parse(await readFile(new URL('../database.rules.json', import.meta.url), 'utf8'));
const inside = (text, name) => new RegExp(text.split(`${name}.matches(/`)[1].split('/)')[0]);
const write = rules.stats.days.$day.$metric['.write'];

test('every counter the game sends fits the database rules', async () => {
  const metric = inside(write, '$metric');
  const code = await readFile(new URL('../js/main.js', import.meta.url), 'utf8') + await readFile(new URL('../js/stats.js', import.meta.url), 'utf8');
  const fixed = [...code.matchAll(/\bcount\('([a-z0-9_]+)'/g)].map((m) => m[1]);
  assert.ok(fixed.includes('visits') && fixed.includes('room_new') && fixed.includes('ad_done'));
  const levels = [...allLevels(), getLevel('tutorial'), getLevel(dailyId()), ...LINES.map((l) => getLevel(`cold-3-ABCDE-${l.id}`))].map(caseKey);
  assert.equal(new Set(levels).size, 24 + 2 + LINES.length);
  const names = [...fixed, 'room_back', 'room_join', 'once_tutorial', 'once_trained', 'once_play', 'once_win', 'zone_America-Argentina-Buenos_Aires', 'zone_unknown', 'hour_00', 'src_xiaohongshu', 'dev_phone', 'lang_zh', 'team_6',
    ...levels.flatMap((id) => ['play', 'win', 'lose', 'secs', 'stars', 'hint'].map((k) => `${k}_${id}`))];
  for (const name of names) assert.ok(metric.test(name) && name.length < 48, name);
  for (const name of ['', 'admin', 'visits2', 'play_', 'x_y', 'play_<b>']) assert.ok(!metric.test(name), name);
  assert.match(dayKey(Date.now()), inside(write, '$day'));
});

test('only the owner can read the numbers', () => {
  assert.equal(rules.stats['.read'], "auth != null && auth.uid === 'OWNER_UID'");
  assert.equal(rules['.read'], undefined);
  assert.equal(rules.rooms['.read'], undefined);
});

test('days and hours follow the owner’s clock', () => {
  const late = Date.UTC(2026, 11, 27, 17, 30); // half past one at night in UTC+8
  assert.equal(dayKey(late), '2026-12-28');
  assert.equal(hourOf(late), 1);
});

test('visitors are sorted by where they come from', () => {
  const from = (referrer, search = '') => sourceOf({ search, host: 'game.example', referrer });
  assert.equal(from(''), 'direct');
  assert.equal(from('https://game.example/admin.html'), 'direct');
  assert.equal(from('https://www.google.com/'), 'search');
  assert.equal(from('https://l.facebook.com/x'), 'facebook');
  assert.equal(from('https://t.co/abc'), 'x');
  assert.equal(from('https://www.netflix.com/'), 'other');
  assert.equal(from('https://www.google.com/', '?room=ABCDE'), 'invite');
  assert.equal(from('', '?utm_source=TikTok'), 'tiktok');
  assert.equal(from('', '?utm_source=poster'), 'other');
});

test('moving to the new address takes the saved game along', async () => {
  const { pack, unpack } = await import('../js/move.js');
  const shelf = (data) => ({ data, keys: () => Object.keys(data), get: (k) => data[k] ?? null, set: (k, v) => { data[k] = v; } });
  const old = shelf({ 'echo-progress': '{"mine-1":3}', 'echo-rooms': '{"ABCDE":{"names":["小雅"]}}', 'echo-room-ZZZZZ': '{}', 'echo-nostats': '1', other: 'x' });
  const fresh = shelf({});
  assert.equal(unpack(pack(old), fresh), true);
  assert.deepEqual(fresh.data, { 'echo-progress': '{"mine-1":3}', 'echo-rooms': '{"ABCDE":{"names":["小雅"]}}' });
  const playing = shelf({ 'echo-progress': '{"mine-1":1}' });
  assert.equal(unpack(pack(old), playing), false, 'a game that is already here is never replaced');
  assert.equal(playing.data['echo-progress'], '{"mine-1":1}');
  for (const bad of ['', '#move=', '#move=%7Bbroken', '#move=null', `#move=${encodeURIComponent('{"other":"x","echo-progress":5}')}`]) assert.equal(unpack(bad, shelf({})), false, bad);
});
