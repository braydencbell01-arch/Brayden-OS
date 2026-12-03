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

  // Bind score to player_id so renames always update this row.
  // Clear any legacy same-day name-only duplicate first.
  await sql(
    `delete from daily_scores
     where day_key = $1 and player_name = $2
       and (player_id is null or player_id <> $3)`,
    [session.dayKey, session.playerName, session.playerId],
  );

  const existing = await sql<{ id: number }>(
    `select id from daily_scores where day_key = $1 and player_id = $2 limit 1`,
    [session.dayKey, session.playerId],
  );

  if (existing[0]) {
    await sql(
      `update daily_scores
       set player_name = $2,
           score = greatest(score, $3),
           answers_json = case when $3 >= score then $4 else answers_json end,
           created_at = case when $3 >= score then now() else created_at end
       where id = $1`,
      [existing[0].id, session.playerName, score, JSON.stringify(payload)],
    );
  } else {
    await sql(
      `insert into daily_scores (day_key, player_name, player_id, score, answers_json)
       values ($1, $2, $3, $4, $5)
       on conflict (day_key, player_name)
       do update set
         player_id = excluded.player_id,
         score = greatest(daily_scores.score, excluded.score),
         answers_json = case
           when excluded.score >= daily_scores.score then excluded.answers_json
           else daily_scores.answers_json
         end,
         created_at = case
           when excluded.score >= daily_scores.score then now()
           else daily_scores.created_at
         end`,
      [
        session.dayKey,
        session.playerName,
        session.playerId,
        score,
        JSON.stringify(payload),
      ],
    );
  }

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
