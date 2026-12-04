import { NextResponse } from "next/server";
import { dayKey } from "@/lib/daily";
import { limited } from "@/lib/rateLimit";
import { createDailySession } from "@/lib/sessions";

export const dynamic = "force-dynamic";

/** Start a verified daily game session and return today's questions. */
export async function POST(request: Request) {
  const gate = await limited(request, "daily-start", 8, 10 * 60_000);
  if (!gate.ok) {
    return NextResponse.json(
      { error: "Too many games started. Try again shortly." },
      { status: 429, headers: { "Retry-After": String(gate.retryAfterSec) } },
    );
  }

  const body = (await request.json().catch(() => ({}))) as {
    playerId?: string;
    token?: string;
  };

  const created = await createDailySession({
    playerId: body.playerId,
    token: body.token,
  });

  if (!created.ok) {
    if (created.error === "already_played") {
      return NextResponse.json(
        { error: "You already played today's Ballknowledgion." },
        { status: 409 },
      );
    }
    if (created.error === "invalid_player" || created.error === "auth_required") {
      return NextResponse.json(
        { error: "Claim a name before playing today." },
        { status: 401 },
      );
    }
    return NextResponse.json({ error: "Could not start game." }, { status: 400 });
  }

  return NextResponse.json({
    sessionId: created.session.id,
    token: created.token,
    dayKey: created.session.dayKey,
    playerName: created.session.playerName,
    questions: created.questions,
    roundEndsAt: created.roundEndsAt,
  });
}

/** Day metadata only — questions require starting a session via POST. */
export async function GET() {
  return NextResponse.json({ dayKey: dayKey() });
}
