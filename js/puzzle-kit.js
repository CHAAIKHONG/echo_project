// Shared tools for the puzzle generators: seeded randomness, bilingual text, dealing exactly one document to each player.

export function makeRng(seed) {
  let h = 2166136261;
  for (const c of String(seed)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  let a = h >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = (n) => Math.floor(next() * n);
  const shuffle = (list) => {
    const a2 = [...list];
    for (let i = a2.length - 1; i > 0; i--) {
      const j = int(i + 1);
      [a2[i], a2[j]] = [a2[j], a2[i]];
    }
    return a2;
  };
  return { next, int, shuffle, pick: (l) => l[int(l.length)], sample: (l, k) => shuffle(l).slice(0, k) };
}

export const L = (zh, en) => ({ zh, en });
export const same = (x) => L(String(x), String(x));
export const I = (id, zh, en) => ({ id, zh, en });

const join = (lines, head) => L(
  [head?.zh, ...lines.map((l) => l.zh)].filter(Boolean).join('\n'),
  [head?.en, ...lines.map((l) => l.en)].filter(Boolean).join('\n'),
);

/** One document: a title, plain text (tests, screen readers) and optional `art`, drawn by docs.js. */
const sheet = (title, head, { lines, art }) => ({ title, head, lines, body: join(lines, head), art });

/** Several documents on one sheet, for small teams. */
const together = (parts) => ({
  title: L(parts.map((p) => p.title.zh).join('、'), parts.map((p) => p.title.en).join(', ')),
  head: null,
  lines: parts.flatMap((p) => [p.head, ...p.lines].filter(Boolean)),
  body: join(parts.map((p) => p.body)),
  art: { k: 'stack', parts },
});

/** Splits a list into k piles, one after the other like dealing cards. */
export function chunk(list, k) {
  const count = Math.max(1, Math.min(k, list.length));
  const out = Array.from({ length: count }, () => []);
  list.forEach((x, i) => out[i % count].push(x));
  return out;
}

/**
 * Turns the material of a puzzle into exactly n documents, one for each player.
 * A group is { title, head, rows, make(rows) => { lines, art }, max, weight }: it can be spread over up to `max`
 * documents (as many as it has rows by default). Heavier groups are split first. With fewer players than groups,
 * several groups share a sheet. Returns the documents and `at(row)`, the quoted title of the sheet a row is on.
 */
export function deal(rng, groups, n) {
  const plan = groups.map((g) => ({ g, k: 1 }));
  const size = ({ g, k }) => (g.rows.length / k) * (g.weight ?? 1);
  for (let total = groups.length; total < n; total++) {
    const open = plan.filter(({ g, k }) => k < Math.min(g.max ?? Infinity, g.rows.length));
    if (!open.length) throw new Error(`not enough material for ${n} players: ${groups.map((g) => g.title.en).join(', ')}`);
    open.reduce((a, b) => (size(b) > size(a) ? b : a)).k++;
  }
  const sheets = plan.flatMap(({ g, k }) => chunk(g.rows, k).map((rows, i) => ({
    rows,
    doc: sheet(k > 1 ? L(`${g.title.zh} ${i + 1}`, `${g.title.en} ${i + 1}`) : g.title, g.head, g.make(rows)),
  })));
  const piles = chunk(sheets, n).map((pile) => ({ rows: pile.flatMap((x) => x.rows), doc: pile.length > 1 ? together(pile.map((x) => x.doc)) : pile[0].doc }));
  const at = (row) => {
    const { title } = sheets.find((x) => x.rows.includes(row)).doc;
    return L(`「${title.zh}」`, `"${title.en}"`);
  };
  return { fragments: rng.shuffle(piles.map((p) => p.doc)), at };
}

/** A group whose rows are plain sentences: { l }. */
export const notes = (title, rows, head = null, more = {}) => ({ title, head, rows, make: (part) => ({ lines: part.map((r) => r.l) }), ...more });
/** A group with one row that cannot be split. */
export const single = (title, head, lines, art) => ({ title, head, rows: [art || title], make: () => ({ lines, art }) });

export const names = (list) => L(list.map((x) => x.zh).join('、'), list.map((x) => x.en).join(', '));

export function permutations(list) {
  if (list.length <= 1) return [list];
  return list.flatMap((x, i) => permutations([...list.slice(0, i), ...list.slice(i + 1)]).map((p) => [x, ...p]));
}

/**
 * Picks true statements from `pool` until one candidate is left, drops the ones nobody needs, and returns
 * at least `min` of them. Null if even the whole pool leaves more than one candidate.
 */
export function pickClues(rng, candidates, pool, min) {
  let best = null;
  for (let attempt = 0; attempt < 12; attempt++) {
    let left = candidates;
    let clues = [];
    for (const c of rng.shuffle(pool)) {
      const now = left.filter(c.test);
      if (now.length < left.length) { clues.push(c); left = now; }
      if (left.length === 1) break;
    }
    if (left.length !== 1) return null;
    for (const c of [...clues]) {
      const without = clues.filter((x) => x !== c);
      if (!candidates.some((x, i) => i !== candidates.indexOf(left[0]) && without.every((k) => k.test(x)))) clues = without;
    }
    if (!best || clues.length > best.length) best = clues;
    if (best.length >= min) return best;
  }
  // every statement in the pool is true, so extra ones only help
  return [...best, ...rng.shuffle(pool.filter((c) => !best.includes(c))).slice(0, min - best.length)];
}

/** Applies clues one after the other and lists who is left after each. */
export function narrow(candidates, clues) {
  let left = candidates;
  return clues.map((c) => (left = left.filter(c.test)));
}

export const COLORS = [
  { id: 'red', e: '🔴', zh: '红', en: 'Red' },
  { id: 'blue', e: '🔵', zh: '蓝', en: 'Blue' },
  { id: 'yellow', e: '🟡', zh: '黄', en: 'Yellow' },
  { id: 'green', e: '🟢', zh: '绿', en: 'Green' },
  { id: 'white', e: '⚪', zh: '白', en: 'White' },
  { id: 'purple', e: '🟣', zh: '紫', en: 'Purple' },
];
export const GLYPHS = ['▲', '■', '●', '◆', '★', '✚', '☾', '♠', '♣', '☀'];
