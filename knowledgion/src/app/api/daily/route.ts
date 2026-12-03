import { NextResponse } from "next/server";
import { createDailySession } from "@/lib/sessions";

export const dynamic = "force-dynamic";

/** Start a verified daily game session and return today's questions. */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { playerName?: string };
  const created = await createDailySession(body.playerName || "");
  return NextResponse.json({
    sessionId: created.session.id,
    token: created.token,
    dayKey: created.session.dayKey,
    playerName: created.session.playerName,
    questions: created.questions,
  });
}

/** Read-only day key + prompts without opening a scoring session. */
export async function GET() {
  const { dayKey, pickDailyQuestions } = await import("@/lib/daily");
  const day = dayKey();
  const questions = pickDailyQuestions(`daily:${day}`).map((q) => ({
    id: q.id,
    prompt: q.prompt,
  }));
  return NextResponse.json({ dayKey: day, questions });
}
