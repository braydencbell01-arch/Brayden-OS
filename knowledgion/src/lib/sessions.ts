import { dayKey, pickDailyQuestions } from "./daily";
import { sql } from "./db";
import { hashToken, mintId, mintToken } from "./tokens";

export type GameSession = {
  id: string;
  tokenHash: string;
  dayKey: string;
  playerName: string;
  ownerSub: string | null;
  questionIds: string[];
  status: string;
};

export async function hasPlayedToday(playerName: string, day = dayKey()) {
  const rows = await sql<{ id: number }>(
    `select id from daily_scores where day_key = $1 and player_name = $2 limit 1`,
    [day, playerName],
  );
  return rows.length > 0;
}

export async function createDailySession(
  playerName: string,
): Promise<
  | { ok: true; session: GameSession; token: string; questions: Array<{ id: string; prompt: string }> }
  | { ok: false; error: "name_required" | "already_played" }
> {
  const name = playerName.trim().slice(0, 18);
  if (!name) return { ok: false, error: "name_required" };

  const day = dayKey();
  if (await hasPlayedToday(name, day)) {
    return { ok: false, error: "already_played" };
  }

  const picked = pickDailyQuestions(`daily:${day}`);
  const id = mintId("gs");
  const token = mintToken();

  await sql(
    `insert into game_sessions (id, token_hash, day_key, player_name, owner_sub, question_ids, status)
     values ($1, $2, $3, $4, $5, $6, 'active')`,
    [id, hashToken(token), day, name, null, JSON.stringify(picked.map((q) => q.id))],
  );

  return {
    ok: true,
    session: {
      id,
      tokenHash: hashToken(token),
      dayKey: day,
      playerName: name,
      ownerSub: null,
      questionIds: picked.map((q) => q.id),
      status: "active",
    },
    token,
    questions: picked.map((q) => ({ id: q.id, prompt: q.prompt })),
  };
}

export async function loadSession(
  sessionId: string,
  token: string,
): Promise<GameSession | null> {
  const rows = await sql<{
    id: string;
    token_hash: string;
    day_key: string;
    player_name: string;
    owner_sub: string | null;
    question_ids: string;
    status: string;
  }>(`select * from game_sessions where id = $1`, [sessionId]);
  const row = rows[0];
  if (!row) return null;
  if (row.token_hash !== hashToken(token)) return null;
  return {
    id: row.id,
    tokenHash: row.token_hash,
    dayKey: row.day_key,
    playerName: row.player_name,
    ownerSub: row.owner_sub,
    questionIds: JSON.parse(row.question_ids) as string[],
    status: row.status,
  };
}

export async function sessionRoundCount(sessionId: string): Promise<number> {
  const rows = await sql<{ c: string }>(
    `select count(*)::text as c from game_session_rounds where session_id = $1`,
    [sessionId],
  );
  return Number(rows[0]?.c ?? 0);
}

export async function listSessionRounds(sessionId: string) {
  return sql<{
    round_index: number;
    question_id: string;
    answer_key: string | null;
    answer: string;
    rarity: string;
    points: number;
  }>(
    `select round_index, question_id, answer_key, answer, rarity, points
     from game_session_rounds
     where session_id = $1
     order by round_index asc`,
    [sessionId],
  );
}
