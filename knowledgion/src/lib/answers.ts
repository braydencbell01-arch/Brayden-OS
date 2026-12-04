import { getQuestion, type Question, type QuestionAnswer } from "../data/questions";
import { fuzzyResolve, type FuzzyCandidate } from "./fuzzy";
import { normalizeAnswer } from "./rarity";

export type ResolvedAnswer = {
  key: string;
  label: string;
};

/** Extra normalized keys people actually type for a label. */
export function expandAliasKeys(label: string, aliases: string[] = []): string[] {
  const raw = new Set<string>([label, ...aliases]);
  for (const value of [...raw]) {
    const lower = value.toLowerCase();
    raw.add(lower);
    if (lower.includes("-")) {
      raw.add(lower.replace(/-/g, " "));
      raw.add(lower.replace(/-/g, ""));
    }
    if (lower.includes("'")) {
      raw.add(lower.replace(/'/g, ""));
      raw.add(lower.replace(/'/g, " "));
    }
  }

  const keys = new Set<string>();
  for (const value of raw) {
    const norm = normalizeAnswer(value);
    if (!norm) continue;
    keys.add(norm);
    const parts = norm.split(" ").filter(Boolean);
    if (parts.length >= 2) {
      const last = parts[parts.length - 1]!;
      if (last.length >= 3) keys.add(last);
      // Double-barrel / compound surnames: "williams barnett", "van dijk"
      if (parts.length >= 3) {
        keys.add(parts.slice(-2).join(" "));
      }
      // First + last only (drop middle names)
      if (parts.length >= 3) {
        keys.add(`${parts[0]} ${last}`);
      }
    }
  }
  return [...keys];
}

/**
 * Build lookup of normalized alias → canonical key/label for a question.
 * When several answers share a surname key, keep the lowest-weight (most
 * common) player so a bare surname still scores.
 */
export function buildAnswerIndex(question: Question): Map<string, ResolvedAnswer> {
  const map = new Map<string, ResolvedAnswer>();
  const weightFor = new Map<string, number>();

  const ranked = [...question.answers].sort(
    (a, b) => (a.weight ?? 50) - (b.weight ?? 50) || a.label.localeCompare(b.label),
  );

  for (const answer of ranked) {
    const key = normalizeAnswer(answer.label);
    const resolved = { key, label: answer.label };
    const weight = answer.weight ?? 50;
    for (const aliasKey of expandAliasKeys(answer.label, answer.aliases ?? [])) {
      const existing = map.get(aliasKey);
      if (!existing) {
        map.set(aliasKey, resolved);
        weightFor.set(aliasKey, weight);
        continue;
      }
      // Prefer the more common (lower weight) answer for shared surnames.
      if (weight < (weightFor.get(aliasKey) ?? 999)) {
        map.set(aliasKey, resolved);
        weightFor.set(aliasKey, weight);
      }
    }
  }
  return map;
}

function fuzzyCandidates(question: Question): FuzzyCandidate[] {
  // Lower weight first so fuzzy ties break toward famous names.
  const ranked = [...question.answers].sort(
    (a, b) => (a.weight ?? 50) - (b.weight ?? 50) || a.label.localeCompare(b.label),
  );
  return ranked.map((answer) => {
    const key = normalizeAnswer(answer.label);
    const variants = [
      answer.label,
      ...(answer.aliases ?? []),
      ...expandAliasKeys(answer.label, answer.aliases ?? []),
    ];
    return { key, label: answer.label, variants };
  });
}

/** Try exact index hit, then first+last / last-token helpers, then fuzzy. */
export function matchGuess(
  question: Question,
  guess: string,
): ResolvedAnswer | null {
  const index = buildAnswerIndex(question);
  const key = normalizeAnswer(guess);
  if (!key) return null;

  const exact = index.get(key);
  if (exact) return exact;

  const parts = key.split(" ").filter(Boolean);
  if (parts.length >= 2) {
    const last = parts[parts.length - 1]!;
    const firstLast = `${parts[0]} ${last}`;
    const byFirstLast = index.get(firstLast);
    if (byFirstLast) return byFirstLast;
    // "william barnett" → compound surname key already in expandAliasKeys;
    // also try last two tokens alone.
    if (parts.length >= 2) {
      const lastTwo = parts.slice(-2).join(" ");
      const byLastTwo = index.get(lastTwo);
      if (byLastTwo) return byLastTwo;
    }
    const byLast = index.get(last);
    if (byLast && last.length >= 4) {
      // Only accept bare last-token fallback when unique enough: the index
      // already prefers the famous player for shared surnames.
      return byLast;
    }
  }

  const fuzzy = fuzzyResolve(guess, fuzzyCandidates(question));
  if (!fuzzy) return null;
  return { key: fuzzy.key, label: fuzzy.label };
}

export function matchGuessById(
  questionId: string,
  guess: string,
): ResolvedAnswer | null {
  const question = getQuestion(questionId);
  if (!question) return null;
  return matchGuess(question, guess);
}

/**
 * Seed frequency pool from question weights before live stats merge.
 * Authored `weight` is a popularity index: lower = more common guess.
 * We invert that into a frequency count so common answers land in tap-in.
 */
export function seedCounts(question: Question): Map<string, number> {
  const counts = new Map<string, number>();
  for (const answer of question.answers) {
    const key = normalizeAnswer(answer.label);
    const popularity = Math.max(1, Math.min(50, Math.round(answer.weight)));
    counts.set(key, Math.max(1, 55 - popularity));
  }
  return counts;
}

/** Merge extra answers into a question pack (for scripts / tests). */
export function mergeAnswers(
  existing: QuestionAnswer[],
  additions: QuestionAnswer[],
): QuestionAnswer[] {
  const byKey = new Map<string, QuestionAnswer>();
  for (const ans of [...existing, ...additions]) {
    const k = normalizeAnswer(ans.label);
    if (!k) continue;
    const prev = byKey.get(k);
    if (!prev) {
      byKey.set(k, {
        label: ans.label,
        aliases: [...new Set([...(ans.aliases ?? []), ans.label.toLowerCase()])],
        weight: ans.weight,
      });
      continue;
    }
    prev.aliases = [
      ...new Set([...(prev.aliases ?? []), ...(ans.aliases ?? []), ans.label.toLowerCase()]),
    ];
    prev.weight = Math.min(prev.weight, ans.weight);
    if (ans.label.length > prev.label.length) prev.label = ans.label;
  }
  return [...byKey.values()];
}
