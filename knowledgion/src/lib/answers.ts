import { getQuestion, type Question } from "../data/questions";
import { fuzzyResolve, type FuzzyCandidate } from "./fuzzy";
import { normalizeAnswer } from "./rarity";

export type ResolvedAnswer = {
  key: string;
  label: string;
};

/** Build lookup of normalized alias → canonical key/label for a question. */
export function buildAnswerIndex(question: Question): Map<string, ResolvedAnswer> {
  const map = new Map<string, ResolvedAnswer>();
  for (const answer of question.answers) {
    const key = normalizeAnswer(answer.label);
    const resolved = { key, label: answer.label };
    map.set(key, resolved);
    for (const alias of answer.aliases ?? []) {
      map.set(normalizeAnswer(alias), resolved);
    }
  }
  return map;
}

function fuzzyCandidates(question: Question): FuzzyCandidate[] {
  return question.answers.map((answer) => {
    const key = normalizeAnswer(answer.label);
    const variants = [
      answer.label,
      ...(answer.aliases ?? []),
      // Also try last-name-only for multi-word labels
      ...answer.label.split(/\s+/).slice(-1),
    ];
    return { key, label: answer.label, variants };
  });
}

export function matchGuess(
  question: Question,
  guess: string,
): ResolvedAnswer | null {
  const index = buildAnswerIndex(question);
  const key = normalizeAnswer(guess);
  if (!key) return null;

  const exact = index.get(key);
  if (exact) return exact;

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
