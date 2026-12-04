import { normalizeAnswer } from "./rarity";

/** Levenshtein distance between two strings. */
export function editDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const rows = a.length + 1;
  const cols = b.length + 1;
  const prev = new Array<number>(cols);
  const curr = new Array<number>(cols);
  for (let j = 0; j < cols; j += 1) prev[j] = j;
  for (let i = 1; i < rows; i += 1) {
    curr[0] = i;
    for (let j = 1; j < cols; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(
        (prev[j] ?? 0) + 1,
        (curr[j - 1] ?? 0) + 1,
        (prev[j - 1] ?? 0) + cost,
      );
    }
    for (let j = 0; j < cols; j += 1) prev[j] = curr[j] ?? 0;
  }
  return prev[b.length] ?? b.length;
}

/** Max allowed typos for a candidate of this length. */
export function typoBudget(len: number): number {
  if (len <= 3) return 0;
  if (len <= 5) return 1;
  if (len <= 8) return 2;
  if (len <= 12) return 3;
  return 4;
}

export type FuzzyCandidate = {
  key: string;
  label: string;
  variants: string[];
};

/**
 * Score how likely `guess` intends `variant`.
 * Lower score = better. Infinity = reject.
 */
export function variantDistance(guess: string, variant: string): number {
  const g = normalizeAnswer(guess);
  const v = normalizeAnswer(variant);
  if (!g || !v) return Number.POSITIVE_INFINITY;
  if (g === v) return 0;

  // Prefix / containment for longer names ("vinicius" → "vinicius junior")
  if (v.startsWith(g) && g.length >= 4) {
    return Math.max(0, (v.length - g.length) * 0.35);
  }
  if (g.startsWith(v) && v.length >= 4) {
    return Math.max(0, (g.length - v.length) * 0.45);
  }
  if (v.includes(` ${g}`) || v.includes(`${g} `)) {
    if (g.length >= 4) return 0.5;
  }

  // Token overlap: surname-only guesses.
  // Keep this strict — loose edit distance made "barco" match "Marcos" (Acuna).
  const gTokens = g.split(" ");
  const vTokens = v.split(" ");
  if (gTokens.length === 1 && gTokens[0]!.length >= 4) {
    const gTok = gTokens[0]!;
    const hits = vTokens.filter((t) => {
      if (t === gTok) return true;
      // Typos must keep the same first letter and stay within 1 edit for
      // short/medium tokens (2 only when both sides are long).
      if (!t || t[0] !== gTok[0]) return false;
      if (t.length < 4) return false;
      const dist = editDistance(t, gTok);
      const maxDist = Math.min(t.length, gTok.length) >= 8 ? 2 : 1;
      return dist <= maxDist;
    });
    if (hits.length === 1 && vTokens.some((t) => t === hits[0])) {
      const exact = vTokens.includes(gTok);
      return exact ? 0.25 : 0.75;
    }
  }

  const dist = editDistance(g, v);
  // Single-token vs single-token: require same first letter and a tight
  // budget so "barnett" cannot become "barnes".
  if (!g.includes(" ") && !v.includes(" ")) {
    if (g[0] !== v[0]) return Number.POSITIVE_INFINITY;
    const maxDist = Math.min(g.length, v.length) >= 9 ? 2 : 1;
    if (dist <= maxDist) return dist;
    return Number.POSITIVE_INFINITY;
  }

  const budget = typoBudget(Math.min(g.length, v.length));
  // Also allow slightly looser budget vs the longer string
  const loose = typoBudget(Math.max(g.length, v.length));
  if (dist <= budget || dist <= loose) return dist;

  // Relative similarity for near-miss longer strings
  const maxLen = Math.max(g.length, v.length);
  if (maxLen >= 8 && dist / maxLen <= 0.22) return dist;

  return Number.POSITIVE_INFINITY;
}

/**
 * Pick the best answer for a fuzzy guess. Requires a clear winner so
 * ambiguous near-ties stay incorrect.
 */
export function fuzzyResolve(
  guess: string,
  candidates: FuzzyCandidate[],
): { key: string; label: string } | null {
  const g = normalizeAnswer(guess);
  if (!g) return null;

  type Scored = { key: string; label: string; score: number };
  const scored: Scored[] = [];

  for (const candidate of candidates) {
    let best = Number.POSITIVE_INFINITY;
    for (const variant of candidate.variants) {
      best = Math.min(best, variantDistance(g, variant));
    }
    if (Number.isFinite(best)) {
      scored.push({ key: candidate.key, label: candidate.label, score: best });
    }
  }

  if (!scored.length) return null;
  // Keep candidate input order on ties so callers can put famous names first.
  scored.sort((a, b) => a.score - b.score);
  const top = scored[0]!;
  const runner = scored[1];

  // Exact / near-exact always win (including unique surnames).
  if (top.score <= 0.5) return { key: top.key, label: top.label };

  // Need clear separation from the next-best match for weaker fuzzy hits.
  if (runner && runner.score - top.score < 0.6 && top.score > 0) {
    return null;
  }

  // Accept reasonable typos
  if (top.score <= 3) return { key: top.key, label: top.label };
  return null;
}
