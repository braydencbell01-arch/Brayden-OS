import { NextResponse } from "next/server";
import { dayKey, pickDailyQuestions } from "@/lib/daily";

export const dynamic = "force-dynamic";

export async function GET() {
  const day = dayKey();
  const questions = pickDailyQuestions(`daily:${day}`).map((q) => ({
    id: q.id,
    prompt: q.prompt,
  }));
  return NextResponse.json({ dayKey: day, questions });
}
