import { NextResponse } from "next/server";
import { claimOrRenameName, findPlayerByCredentials, nameKey } from "@/lib/names";
import { limited } from "@/lib/rateLimit";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as {
    name?: string;
    playerId?: string;
    token?: string;
  };

  const requested = (body.name || "").trim().slice(0, 18);
  const key = nameKey(requested);

  // Same-name credential refresh must not burn the rename budget — party create
  // syncs the display name often and was hitting "Too many name changes".
  let isNoopSync = false;
  if (body.playerId && body.token && key) {
    const player = await findPlayerByCredentials(body.playerId, body.token);
    if (player && player.name_key === key) {
      isNoopSync = true;
    }
  }

  if (!isNoopSync) {
    // New claims / renames are scarce so squatters cannot spray popular names.
    const gate = await limited(request, "name-claim", 12, 60 * 60_000);
    if (!gate.ok) {
      return NextResponse.json(
        { error: "Too many name changes. Try again later." },
        { status: 429, headers: { "Retry-After": String(gate.retryAfterSec) } },
      );
    }
  }

  const result = await claimOrRenameName({
    name: requested,
    playerId: body.playerId,
    token: body.token,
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
