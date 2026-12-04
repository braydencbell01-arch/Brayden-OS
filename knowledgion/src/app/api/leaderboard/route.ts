import { NextResponse } from "next/server";
import { dayKey } from "@/lib/daily";
import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const scope = searchParams.get("scope") === "alltime" ? "alltime" : "daily";
  const day = searchParams.get("day") || dayKey();
  // Daily + all-time boards are hard-capped at a top 10.
  const limit = Math.min(10, Math.max(1, Number(searchParams.get("limit") || 10)));

  if (scope === "alltime") {
    const rows = await sql<{
      player_name: string;
      score: number;
      day_key: string;
      created_at: string;
    }>(
      `select player_name, score, day_key, created_at
       from daily_scores
       order by score desc, created_at asc
       limit $1`,
      [limit],
    );
    return NextResponse.json({
      scope,
      entries: rows.map((row, index) => ({
        rank: index + 1,
        name: row.player_name,
        score: row.score,
        day: row.day_key,
      })),
    });
  }

  const rows = await sql<{
    player_name: string;
    score: number;
    created_at: string;
  }>(
    `select player_name, score, created_at
     from daily_scores
     where day_key = $1
     order by score desc, created_at asc
     limit $2`,
    [day, limit],
  );

  return NextResponse.json({
    scope,
    dayKey: day,
    entries: rows.map((row, index) => ({
      rank: index + 1,
      name: row.player_name,
      score: row.score,
    })),
  });
}
