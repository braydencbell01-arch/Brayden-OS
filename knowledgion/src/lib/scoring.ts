import { getQuestion } from "../data/questions";
import { matchGuessById, seedCounts } from "./answers";
import { sql } from "./db";
import { emptyMiss, scoreAnswerAmongPool, type ScoredAnswer } from "./rarity";

async function frequencyPool(questionId: string) {
  const question = getQuestion(questionId);
  if (!question) return [] as Array<{ key: string; count: number }>;

  const seeded = seedCounts(question);
  const rows = await sql<{ answer_key: string; count: number }>(
    `select answer_key, count from answer_stats where question_id = $1`,
    [questionId],
  );
  for (const row of rows) {
    const prev = seeded.get(row.answer_key) ?? 0;
    seeded.set(row.answer_key, prev + Number(row.count));
  }
  return [...seeded.entries()].map(([key, count]) => ({ key, count }));
}

export async function scoreGuess(
  questionId: string,
  guess: string,
): Promise<{ ok: true; scored: ScoredAnswer } | { ok: false; reason: "incorrect" | "unknown" }> {
  const matched = matchGuessById(questionId, guess);
  if (!matched) return { ok: false, reason: "incorrect" };

  const pool = await frequencyPool(questionId);
  const scored = scoreAnswerAmongPool(matched.key, pool);
  if (!scored) return { ok: false, reason: "unknown" };

  return {
    ok: true,
    scored: {
      ...scored,
      answer: matched.label,
    },
  };
}

export async function recordAnswerStat(questionId: string, answerKey: string) {
  await sql(
    `insert into answer_stats (question_id, answer_key, count)
     values ($1, $2, 1)
     on conflict (question_id, answer_key)
     do update set count = answer_stats.count + 1`,
    [questionId, answerKey],
  );
}

export function missResult(): ScoredAnswer {
  return { answer: "", ...emptyMiss() };
}
