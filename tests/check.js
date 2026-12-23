// Checks that one generated puzzle is complete, consistent and has exactly one solution.
import assert from 'node:assert/strict';

const ids = (list) => list.map((x) => x.id);
/** Everything drawn on a sheet, including the parts of a merged one. */
const drawings = (f) => (f.art?.k === 'stack' ? f.art.parts.map((x) => x.art).filter(Boolean) : [f.art].filter(Boolean));

export function checkPuzzle(p, where, players) {
  if (players) assert.equal(p.fragments.length, players, `one clue per player: ${where}`);
  assert.ok(p.fragments.length >= 2, `needs 2+ fragments: ${where}`);
  assert.ok(p.fragments.length <= 6, `too many fragments for the room: ${where} (${p.fragments.length})`);
  assert.equal(p.hints.length, 3, where);
  for (const text of [...p.hints, p.solution, p.title, p.lock, ...p.fragments.flatMap((f) => [f.body, f.title])]) {
    for (const lang of ['zh', 'en']) {
      assert.ok(text[lang], where);
      assert.doesNotMatch(text[lang], /undefined|NaN|null|\[object/, where);
    }
  }
  assert.equal(new Set(p.hints.map((x) => x.en)).size, 3, `every step of the help says something new: ${where}`);
  const { kind, length, items, options, size, start, exit, channels = 2, sky, rows, max, levels, gems } = p.input;
  if (p.check) assert.ok(p.check(p.answer), `own answer must pass: ${where}`);
  if (kind === 'digits') assert.match(p.answer, new RegExp(`^\\d{${length}}$`), where);
  else if (kind === 'letters') assert.match(p.answer, new RegExp(`^[A-Z]{${length}}$`), where);
  else if (kind === 'switches') assert.match(p.answer, /^[01]{5}$/, where);
  else if (kind === 'wave') assert.match(p.answer, new RegExp(`^(?:[1-4][1-6]){${channels}}$`), where);
  else if (kind === 'clock') assert.ok(Number(p.answer) >= 0 && Number(p.answer) < 720 && Number(p.answer) % 5 === 0, where);
  else if (kind === 'punch') {
    const lit = [...p.answer].filter((c) => c === '1').length;
    assert.ok(p.answer.length === 16 && lit >= 3 && lit <= 8, where);
  } else if (kind === 'maze') {
    assert.match(p.answer, /^[UDLR]{8,13}$/, `${where}: neither too easy nor too long`);
    // the drawn sheets alone must be enough: re-walk the answer using only the walls they show
    const walls = new Set(p.fragments.flatMap(drawings).flatMap((art) => art.walls.map(([r, c]) => `${art.kind}${r},${c}`)));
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
    assert.deepEqual(p.answer.split(',').sort(), ids(items).sort(), where);
    if (p.solver?.all) {
      const fits = p.solver.all.filter((x) => p.solver.clues.every((c) => c.test(x)));
      assert.equal(fits.length, 1, `order must have one solution: ${where}`);
      assert.equal(ids(fits[0]).join(','), p.answer, where);
    }
  } else if (kind === 'choice') {
    assert.ok(options.some((o) => o.id === p.answer), where);
    if (p.solver) {
      const fits = p.solver.records.filter((r) => p.solver.clues.every((c) => c.test(r)));
      assert.equal(fits.length, 1, `choice must be unique: ${where}`);
      assert.equal(fits[0].p.id, p.answer, where);
    }
  } else if (kind === 'stars') {
    const route = p.answer.split(',');
    assert.equal(route.length, length, where);
    assert.ok(new Set(route).size === length && route.every((id) => ids(sky).includes(id)), where);
  } else if (kind === 'valves') {
    assert.match(p.answer, new RegExp(`^\\d{${items.length}}$`), where);
    assert.ok([...p.answer].every((n) => Number(n) <= max), where);
  } else if (kind === 'dock') {
    const [x, y, hour] = p.answer.split(',').map(Number);
    assert.ok(Math.abs(x) <= max && Math.abs(y) <= max && hour >= 1 && hour <= 12, where);
  } else if (kind === 'map') {
    assert.match(p.answer, /^[0-4],[0-4]$/, where);
  } else if (kind === 'pick') {
    const named = p.answer.split(',');
    assert.ok(named.length === rows.length && named.every((id) => ids(options).includes(id)), where);
  } else if (kind === 'drill') {
    assert.ok(Number(p.answer) > 0 && Number(p.answer) <= max, where);
  } else if (kind === 'track') {
    assert.match(p.answer, new RegExp(`^[LR]{${length}}$`), where);
  } else if (kind === 'lift') {
    assert.ok(p.answer.length === length && [...p.answer].every((n) => Number(n) >= 1 && Number(n) <= levels), where);
  } else if (kind === 'tray') {
    assert.deepEqual(p.answer.split(',').sort(), ids(gems).sort(), where);
  } else assert.fail(`unknown lock ${kind}: ${where}`);
}
