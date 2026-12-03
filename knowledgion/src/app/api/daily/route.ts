import { NextResponse } from "next/server";
import { dayKey } from "@/lib/daily";
import { limited } from "@/lib/rateLimit";
import { createDailySession } from "@/lib/sessions";

export const dynamic = "force-dynamic";

/** Start a verified daily game session and return today's questions. */
export async function POST(request: Request) {
  const gate = limited(request, "daily-start", 8, 10 * 60_000);
  if (!gate.ok) {
    return NextResponse.json(
      { error: "Too many games started. Try again shortly." },
      { status: 429, headers: { "Retry-After": String(gate.retryAfterSec) } },
    );
  }

  const body = (await request.json().catch(() => ({}))) as { playerName?: string };
  const created = await createDailySession(body.playerName || "");
  if (!created.ok) {
    if (created.error === "already_played") {
      return NextResponse.json(
        { error: "You already played today's Ballknowledgion." },
        { status: 409 },
      );
    }
    return NextResponse.json({ error: "Enter a name to play." }, { status: 400 });
  }

  return NextResponse.json({
    sessionId: created.session.id,
    token: created.token,
    dayKey: created.session.dayKey,
    playerName: created.session.playerName,
    questions: created.questions,
  });
}

/** Day metadata only — questions require starting a session via POST. */
export async function GET() {
  return NextResponse.json({ dayKey: dayKey() });
}
