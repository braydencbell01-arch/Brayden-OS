import { NextResponse } from "next/server";
import { dayKey } from "@/lib/daily";
import { sql } from "@/lib/db";
import { recordAnswerStat } from "@/lib/scoring";

export const dynamic = "force-dynamic";

type RoundPayload = {
  questionId: string;
  answerKey?: string;
  points: number;
  rarity: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as {
    playerName?: string;
    score?: number;
    rounds?: RoundPayload[];
    day?: string;
  };

  const name = (body.playerName || "").trim().slice(0, 18) || "guest-99";
  const score = Number(body.score);
  const day = body.day || dayKey();
  const rounds = Array.isArray(body.rounds) ? body.rounds : [];

  if (!Number.isFinite(score)) {
    return NextResponse.json({ error: "Invalid score" }, { status: 400 });
  }

  for (const round of rounds) {
    if (round.answerKey && round.points > 0) {
      await recordAnswerStat(round.questionId, round.answerKey);
    }
  }

  await sql(
    `insert into daily_scores (day_key, player_name, score, answers_json)
     values ($1, $2, $3, $4)`,
    [day, name, Math.round(score), JSON.stringify(rounds)],
  );

  return NextResponse.json({ ok: true });
}
