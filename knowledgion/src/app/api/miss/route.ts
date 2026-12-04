import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { limited } from "@/lib/rateLimit";
import {
  clearRoundClock,
  ensureRoundClock,
  loadSession,
  sessionRoundCount,
} from "@/lib/sessions";

export const dynamic = "force-dynamic";

/** Record a timed-out miss for the current session round. */
export async function POST(request: Request) {
  const gate = await limited(request, "miss", 40, 60_000);
  if (!gate.ok) {
    return NextResponse.json(
      { error: "Too many requests." },
      { status: 429, headers: { "Retry-After": String(gate.retryAfterSec) } },
    );
  }

  const body = (await request.json()) as { sessionId?: string; token?: string };
  if (!body.sessionId || !body.token) {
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

  const clock = await ensureRoundClock(session.id);
  if (!clock.expired) {
    return NextResponse.json(
      {
        error: "Round still active",
        roundEndsAt: clock.roundEndsAt,
      },
      { status: 409 },
    );
  }

  const questionId = session.questionIds[roundIndex]!;
  await sql(
    `insert into game_session_rounds
       (session_id, round_index, question_id, answer_key, answer, rarity, points)
     values ($1, $2, $3, null, '', 'MISS', 0)
     on conflict do nothing`,
    [session.id, roundIndex, questionId],
  );

  await clearRoundClock(session.id);
  let roundEndsAt: string | null = null;
  if (roundIndex + 1 < session.questionIds.length) {
    roundEndsAt = (await ensureRoundClock(session.id)).roundEndsAt;
  }

  return NextResponse.json({
    ok: true,
    roundIndex,
    points: 0,
    rarity: "MISS",
    roundEndsAt,
  });
}
