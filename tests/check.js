// Checks that one generated puzzle is complete, consistent and has exactly one solution.
import assert from 'node:assert/strict';

export function checkPuzzle(p, where) {
  assert.ok(p.fragments.length >= 2, `needs 2+ fragments: ${where}`);
  assert.ok(p.fragments.length <= 6, `too many fragments for the room: ${where} (${p.fragments.length})`);
  assert.equal(p.hints.length, 3, where);
  for (const f of p.fragments) {
    for (const lang of ['zh', 'en']) {
      assert.ok(f.body[lang] && f.title[lang], where);
      assert.doesNotMatch(f.body[lang] + f.title[lang], /undefined|NaN|\[object/, where);
    }
  }
  const { kind, length, items, options, size, start, exit } = p.input;
  if (p.check) assert.ok(p.check(p.answer), `own answer must pass: ${where}`);
  if (kind === 'digits') assert.match(p.answer, new RegExp(`^\\d{${length}}$`), where);
  else if (kind === 'letters') assert.match(p.answer, new RegExp(`^[A-Z]{${length}}$`), where);
  else if (kind === 'switches') assert.match(p.answer, /^[01]{5}$/, where);
  else if (kind === 'wave') assert.match(p.answer, /^[1-4][2-6][1-4][2-6]$/, where);
  else if (kind === 'clock') assert.ok(Number(p.answer) >= 0 && Number(p.answer) < 720 && Number(p.answer) % 5 === 0, where);
  else if (kind === 'punch') {
    const lit = [...p.answer].filter((c) => c === '1').length;
    assert.ok(p.answer.length === 16 && lit >= 3 && lit <= 8, where);
  } else if (kind === 'maze') {
    assert.match(p.answer, /^[UDLR]{4,24}$/, where);
    // the drawn sheets alone must be enough: re-walk the answer using only the walls they show
    const walls = new Set(p.fragments.flatMap((f) => f.art.walls.map(([r, c]) => `${f.art.kind}${r},${c}`)));
    let [r, c] = start;
    for (const m of p.answer) {
      const wall = { R: `v${r},${c}`, L: `v${r},${c - 1}`, D: `h${r},${c}`, U: `h${r - 1},${c}` }[m];
      assert.ok(!walls.has(wall), `answer crosses a drawn wall: ${where}`);
      r += { U: -1, D: 1 }[m] || 0;
      c += { L: -1, R: 1 }[m] || 0;
      assert.ok(r >= 0 && c >= 0 && r < size && c < size, where);
    }
    assert.deepEqual([r, c], exit, where);
    assert.ok(!p.check(''), where);
  } else if (kind === 'order') {
    assert.equal(p.answer.split(',').length, items.length, where);
    const fits = p.solver.all.filter((x) => p.solver.clues.every((c) => c.test(x)));
    assert.equal(fits.length, 1, `order must have one solution: ${where}`);
    assert.equal(fits[0].map((x) => x.id).join(','), p.answer, where);
  } else if (kind === 'choice') {
    assert.ok(options.some((o) => o.id === p.answer), where);
    if (p.solver) {
      const fits = p.solver.records.filter((r) => p.solver.clues.every((c) => c.test(r)));
      assert.equal(fits.length, 1, `choice must be unique: ${where}`);
      assert.equal(fits[0].p.id, p.answer, where);
    }
  } else assert.fail(`unknown lock ${kind}: ${where}`);
}
