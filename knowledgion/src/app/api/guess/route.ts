import { NextResponse } from "next/server";
import { scoreGuess } from "@/lib/scoring";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = (await request.json()) as { questionId?: string; guess?: string };
  if (!body.questionId || typeof body.guess !== "string") {
    return NextResponse.json({ error: "Missing guess" }, { status: 400 });
  }
  const result = await scoreGuess(body.questionId, body.guess);
  if (!result.ok) {
    return NextResponse.json({ correct: false, reason: result.reason });
  }
  return NextResponse.json({ correct: true, scored: result.scored });
}
