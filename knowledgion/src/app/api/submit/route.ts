import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { limited } from "@/lib/rateLimit";
import { listSessionRounds, loadSession } from "@/lib/sessions";
import { recordAnswerStat } from "@/lib/scoring";

export const dynamic = "force-dynamic";

/**
 * Finalize a daily session. Score and rounds are recomputed from server-stored
 * session rounds — client-supplied scores are ignored.
 */
export async function POST(request: Request) {
  const gate = await limited(request, "daily-submit", 12, 60 * 60_000);
  if (!gate.ok) {
    return NextResponse.json(
      { error: "Too many score submissions. Try again later." },
      { status: 429, headers: { "Retry-After": String(gate.retryAfterSec) } },
    );
  }

  const body = (await request.json()) as { sessionId?: string; token?: string };
  if (!body.sessionId || !body.token) {
    return NextResponse.json({ error: "Missing session credentials" }, { status: 400 });
  }

  const session = await loadSession(body.sessionId, body.token);
  if (!session || !session.playerId) {
    return NextResponse.json({ error: "Invalid session" }, { status: 401 });
  }
  if (session.status === "submitted") {
    return NextResponse.json({ error: "Already submitted" }, { status: 409 });
  }

  const rounds = await listSessionRounds(session.id);
  if (rounds.length !== session.questionIds.length) {
    return NextResponse.json(
      { error: "Finish all rounds before submitting" },
      { status: 409 },
    );
  }

  const score = rounds.reduce((sum, r) => sum + Number(r.points), 0);
  const payload = rounds.map((r) => ({
    questionId: r.question_id,
    answerKey: r.answer_key ?? undefined,
    answer: r.answer,
    rarity: r.rarity,
    points: r.points,
  }));

  for (const round of rounds) {
    if (round.answer_key && Number(round.points) > 0) {
      await recordAnswerStat(round.question_id, round.answer_key);
    }
  }

  // One board row per player per day; keep the better score.
  await sql(
    `insert into daily_scores (day_key, player_name, score, answers_json)
     values ($1, $2, $3, $4)
     on conflict (day_key, player_name)
     do update set
       score = greatest(daily_scores.score, excluded.score),
       answers_json = case
         when excluded.score >= daily_scores.score then excluded.answers_json
         else daily_scores.answers_json
       end,
       created_at = case
         when excluded.score >= daily_scores.score then now()
         else daily_scores.created_at
       end`,
    [session.dayKey, session.playerName, score, JSON.stringify(payload)],
  );

  await sql(`update game_sessions set status = 'submitted' where id = $1`, [
    session.id,
  ]);

  return NextResponse.json({
    ok: true,
    score,
    rounds: payload,
    playerName: session.playerName,
    dayKey: session.dayKey,
  });
}
