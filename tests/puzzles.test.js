import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_LEVELS, buildPuzzles, isUnlocked } from '../js/levels.js';

const SEEDS = 120;

test('every level builds a solvable, shared-information puzzle for 2-6 players', () => {
  for (const level of ALL_LEVELS) {
    for (let players = 2; players <= 6; players++) {
      for (let seed = 0; seed < SEEDS; seed++) {
        for (const p of buildPuzzles(level.id, seed, players)) {
          const where = `${level.id} seed=${seed} players=${players} ${p.title.en}`;
          assert.ok(p.fragments.length >= 2, `needs 2+ fragments: ${where}`);
          assert.ok(p.fragments.length <= 6, `too many fragments for the room: ${where} (${p.fragments.length})`);
          assert.equal(p.hints.length, 3, where);
          for (const f of p.fragments) {
            for (const lang of ['zh', 'en']) {
              assert.ok(f.body[lang] && f.title[lang], where);
              assert.doesNotMatch(f.body[lang], /undefined|NaN|\[object/, where);
            }
          }
          const { kind, length, items, options } = p.input;
          if (kind === 'digits') assert.match(p.answer, new RegExp(`^\\d{${length}}$`), where);
          if (kind === 'letters') assert.match(p.answer, new RegExp(`^[A-Z]{${length}}$`), where);
          if (kind === 'switches') assert.match(p.answer, /^[01]{5}$/, where);
          if (kind === 'order') {
            assert.equal(p.answer.split(',').length, items.length, where);
            const fits = p.solver.all.filter((x) => p.solver.clues.every((c) => c.test(x)));
            assert.equal(fits.length, 1, `order must have one solution: ${where}`);
            assert.equal(fits[0].map((x) => x.id).join(','), p.answer, where);
          }
          if (kind === 'choice') {
            assert.ok(options.some((o) => o.id === p.answer), where);
            if (p.solver) {
              const fits = p.solver.records.filter((r) => p.solver.clues.every((c) => c.test(r)));
              assert.equal(fits.length, 1, `culprit must be unique: ${where}`);
              assert.equal(fits[0].p.id, p.answer, where);
            }
          }
        }
      }
    }
  }
});

test('same seed gives the same puzzle on every client', () => {
  for (const level of ALL_LEVELS) {
    const a = buildPuzzles(level.id, 'room-42', 4);
    const b = buildPuzzles(level.id, 'room-42', 4);
    assert.deepEqual(a.map((p) => [p.answer, p.fragments]), b.map((p) => [p.answer, p.fragments]));
  }
});

test('levels unlock in order inside each story line', () => {
  assert.equal(ALL_LEVELS.length, 9);
  assert.ok(isUnlocked('station-1', {}));
  assert.ok(!isUnlocked('station-2', {}));
  assert.ok(isUnlocked('station-2', { 'station-1': 2 }));
});
