import test from 'node:test';
import assert from 'node:assert/strict';
import { allLevels, buildPuzzles, getLevel, isUnlocked, caseAccess, themeOf, LINES } from '../js/levels.js';
import { FAMILIES, GENERATORS, generate } from '../js/puzzles.js';
import { checkPuzzle } from './check.js';
import { filterText } from '../js/filter.js';

const SEEDS = 30;

test('every level builds a solvable, shared-information puzzle for 2-6 players', () => {
  for (const level of [...allLevels(), getLevel('tutorial')]) {
    for (let players = 2; players <= 6; players++) {
      for (let seed = 0; seed < SEEDS; seed++) {
        for (const p of buildPuzzles(level.id, seed, players)) checkPuzzle(p, `${level.id} seed=${seed} players=${players} ${p.title.en}`, players);
      }
    }
  }
});

test('daily and cold cases are valid and identical for everyone', () => {
  const ids = [];
  for (let d = 0; d < 120; d++) ids.push(`daily-${new Date(Date.UTC(2026, 11, 22 + d)).toISOString().slice(0, 10)}`);
  for (const n of [1, 2, 3]) for (const family of Object.keys(FAMILIES)) for (let k = 0; k < 12; k++) ids.push(`cold-${n}-AB${String(100 + k)}-${family}`);
  for (const id of ids) {
    const level = getLevel(id);
    assert.ok(level && level.line.theme && level.name.zh && level.name.en, id);
    assert.ok(level.puzzles.every((p) => p.type in FAMILIES[themeOf(level).id]), `${id} keeps to its theme`);
    const list = buildPuzzles(id, level.fixedSeed || 'S', 3);
    assert.equal(list.length, id.startsWith('daily') ? 3 : Number(id[5]) + 1, id);
    list.forEach((p) => checkPuzzle(p, id));
    assert.deepEqual(list.map((p) => p.answer), buildPuzzles(id, level.fixedSeed || 'S', 3).map((p) => p.answer));
  }
  assert.equal(getLevel('nope'), null);
  assert.equal(getLevel('cold-9-AAAAA'), null);
  assert.equal(getLevel('cold-2-AAAAA-nowhere'), null);
  assert.equal(themeOf(getLevel('cold-2-AAAAA-mine')).id, 'mine');
});

test('every theme has its own puzzles, and its cases use all of them and nothing else', () => {
  assert.deepEqual(LINES.map((l) => l.id), Object.keys(FAMILIES));
  for (const line of LINES) {
    const own = Object.keys(FAMILIES[line.id]);
    assert.ok(own.length >= 6 && line.levels.length >= 6, line.id);
    const used = new Set(line.levels.flatMap((l) => l.puzzles.map((p) => p.type)));
    assert.deepEqual([...used].sort(), own.sort(), line.id);
    for (const level of line.levels) assert.equal(new Set(level.puzzles.map((p) => p.type)).size, level.puzzles.length, `${level.id} repeats a puzzle`);
  }
  const all = Object.values(FAMILIES).flatMap((f) => Object.keys(f));
  assert.equal(new Set(all).size, all.length, 'no puzzle belongs to two themes');
  assert.ok(all.every((type) => type in GENERATORS));
});

test('a wrong maze route is rejected', () => {
  const p = generate('maze', 'x', 2);
  const flipped = [...p.answer].map((m) => ({ U: 'D', D: 'U', L: 'R', R: 'L' })[m]).join('');
  assert.ok(!p.check(flipped));
});

test('same seed gives the same puzzle on every client', () => {
  for (const level of allLevels()) {
    const a = buildPuzzles(level.id, 'room-42', 4);
    const b = buildPuzzles(level.id, 'room-42', 4);
    assert.deepEqual(a.map((p) => [p.answer, p.fragments]), b.map((p) => [p.answer, p.fragments]));
  }
});

test('levels unlock in order inside each story line', () => {
  assert.ok(isUnlocked('station-1', {}));
  assert.ok(!isUnlocked('station-2', {}));
  assert.ok(isUnlocked('station-2', { 'station-1': 2 }));
  assert.ok(isUnlocked('daily-2026-12-25', {}));
});

test('chat filter masks slurs and swearing but leaves clues alone', () => {
  assert.equal(filterText('fuck this'), '**** this');
  assert.equal(filterText('F U C K'), '*******');
  assert.equal(filterText('你傻逼吗'), '你**吗');
  for (const clean of ['A1 B3 C4', 'the class passed', 'Scunthorpe', 'ECHO = 4', '第三个是红色', 'assassin', 'cocktail']) assert.equal(filterText(clean), clean);
});

test('later cases open with an ad or three stars, and only where ads run', () => {
  const at = (id, progress, { unsealed = [], ads = true } = {}) => caseAccess(id, { progress, unsealed, ads });
  assert.equal(at('archive-3', { 'archive-2': 1 }), 'open', 'the first three cases of the first story are free');
  assert.equal(at('archive-4', { 'archive-1': 3 }), 'locked', 'the case before has to be closed first');
  assert.equal(at('archive-4', { 'archive-3': 2 }), 'sealed');
  assert.equal(at('archive-4', { 'archive-3': 3 }), 'open', 'three stars open it without an ad');
  assert.equal(at('archive-4', { 'archive-3': 2 }, { unsealed: ['archive-4'] }), 'open');
  assert.equal(at('archive-4', { 'archive-3': 1, 'archive-4': 1 }), 'open', 'a case closed earlier stays open');
  assert.equal(at('archive-4', { 'archive-3': 1 }, { ads: false }), 'open', 'without ads there is nothing to seal');
  assert.equal(at('archive-4', {}, { unsealed: ['archive-4'] }), 'locked');
  for (const id of ['tutorial', 'archive-1', 'station-1', 'detective-1', 'mine-1', 'daily-2026-12-25', 'cold-3-AAAAA']) assert.equal(at(id, {}), 'open', id);
});
