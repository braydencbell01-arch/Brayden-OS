import { NextResponse } from "next/server";
import { claimOrRenameName } from "@/lib/names";
import { limited } from "@/lib/rateLimit";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const gate = await limited(request, "name-claim", 30, 60 * 60_000);
  if (!gate.ok) {
    return NextResponse.json(
      { error: "Too many name changes. Try again later." },
      { status: 429, headers: { "Retry-After": String(gate.retryAfterSec) } },
    );
  }

  const body = (await request.json().catch(() => ({}))) as {
    name?: string;
    playerId?: string;
    token?: string;
    priorName?: string;
  };

  const result = await claimOrRenameName({
    name: body.name || "",
    playerId: body.playerId,
    token: body.token,
    priorName: body.priorName,
  });

  if (!result.ok) {
    if (result.error === "name_taken") {
      return NextResponse.json(
        { error: "That name is already taken. Choose another." },
        { status: 409 },
      );
    }
    if (result.error === "invalid_player") {
      return NextResponse.json(
        { error: "Session expired. Re-enter your name." },
        { status: 401 },
      );
    }
    return NextResponse.json({ error: "Enter a valid name." }, { status: 400 });
  }

  return NextResponse.json({
    playerId: result.playerId,
    token: result.token,
    name: result.name,
  });
}
