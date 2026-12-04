import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { limited } from "@/lib/rateLimit";
import {
  bumpWrongGuess,
  clearRoundClock,
  ensureRoundClock,
  loadSession,
  MAX_WRONG_GUESSES_PER_ROUND,
  sessionRoundCount,
} from "@/lib/sessions";
import { scoreGuess } from "@/lib/scoring";

export const dynamic = "force-dynamic";

async function armNextRoundClock(
  sessionId: string,
  completedRoundIndex: number,
  totalRounds: number,
) {
  await clearRoundClock(sessionId);
  if (completedRoundIndex + 1 >= totalRounds) {
    return null;
  }
  // Fresh 30s window for the next prompt (starts after this response).
  const clock = await ensureRoundClock(sessionId);
  return clock.roundEndsAt;
}

async function forceMiss(
  sessionId: string,
  roundIndex: number,
  questionId: string,
  totalRounds: number,
  reason: "timeout" | "guess_limit",
) {
  await sql(
    `insert into game_session_rounds
       (session_id, round_index, question_id, answer_key, answer, rarity, points)
     values ($1, $2, $3, null, '', 'MISS', 0)
     on conflict do nothing`,
    [sessionId, roundIndex, questionId],
  );
  const roundEndsAt = await armNextRoundClock(sessionId, roundIndex, totalRounds);
  return NextResponse.json({
    correct: false,
    timedOut: reason === "timeout",
    guessLimit: reason === "guess_limit",
    miss: true,
    roundIndex,
    roundEndsAt,
  });
}

export async function POST(request: Request) {
  const gate = await limited(request, "guess", 40, 60_000);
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
  const clock = await ensureRoundClock(session.id);

  if (clock.expired) {
    return forceMiss(
      session.id,
      roundIndex,
      questionId,
      session.questionIds.length,
      "timeout",
    );
  }
  if (clock.wrongGuesses >= MAX_WRONG_GUESSES_PER_ROUND) {
    return forceMiss(
      session.id,
      roundIndex,
      questionId,
      session.questionIds.length,
      "guess_limit",
    );
  }

  const result = await scoreGuess(questionId, body.guess);
  if (!result.ok) {
    const wrong = await bumpWrongGuess(session.id);
    if (wrong >= MAX_WRONG_GUESSES_PER_ROUND) {
      return forceMiss(
        session.id,
        roundIndex,
        questionId,
        session.questionIds.length,
        "guess_limit",
      );
    }
    return NextResponse.json({
      correct: false,
      reason: result.reason,
      wrongGuesses: wrong,
      wrongGuessesLeft: Math.max(0, MAX_WRONG_GUESSES_PER_ROUND - wrong),
      roundEndsAt: clock.roundEndsAt,
    });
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

  const roundEndsAt = await armNextRoundClock(
    session.id,
    roundIndex,
    session.questionIds.length,
  );
  return NextResponse.json({
    correct: true,
    scored: result.scored,
    roundIndex,
    roundEndsAt,
  });
}
