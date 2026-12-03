import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { limited } from "@/lib/rateLimit";
import { loadSession, sessionRoundCount } from "@/lib/sessions";
import { scoreGuess } from "@/lib/scoring";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const gate = await limited(request, "guess", 120, 60_000);
  if (!gate.ok) {
    return NextResponse.json(
      { error: "Too many guesses. Slow down." },
      { status: 429, headers: { "Retry-After": String(gate.retryAfterSec) } },
    );
  }

  const body = (await request.json()) as {
    sessionId?: string;
    token?: string;
    guess?: string;
  };

  if (!body.sessionId || !body.token || typeof body.guess !== "string") {
    return NextResponse.json({ error: "Missing session credentials" }, { status: 400 });
  }

  const session = await loadSession(body.sessionId, body.token);
  if (!session) {
    return NextResponse.json({ error: "Invalid session" }, { status: 401 });
  }
  if (session.status !== "active") {
    return NextResponse.json({ error: "Session already submitted" }, { status: 409 });
  }

  const roundIndex = await sessionRoundCount(session.id);
  if (roundIndex >= session.questionIds.length) {
    return NextResponse.json({ error: "Game complete" }, { status: 409 });
  }

  const questionId = session.questionIds[roundIndex]!;
  const result = await scoreGuess(questionId, body.guess);
  if (!result.ok) {
    return NextResponse.json({ correct: false, reason: result.reason });
  }

  await sql(
    `insert into game_session_rounds
       (session_id, round_index, question_id, answer_key, answer, rarity, points)
     values ($1, $2, $3, $4, $5, $6, $7)`,
    [
      session.id,
      roundIndex,
      questionId,
      result.scored.key,
      result.scored.answer,
      result.scored.rarityLabel,
      result.scored.points,
    ],
  );

  return NextResponse.json({
    correct: true,
    scored: result.scored,
    roundIndex,
  });
}
