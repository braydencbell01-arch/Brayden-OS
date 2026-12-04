import { getQuestion } from "../data/questions";
import { dayKey, pickDailyQuestions } from "./daily";
import { sql } from "./db";
import { findPlayerByCredentials } from "./names";
import { hashToken, mintId, mintToken } from "./tokens";

/** Intended client timer; also enforced server-side on guess/miss. */
export const ROUND_DURATION_MS = 30_000;
/** Caps scripted answer farming within a single round. */
export const MAX_WRONG_GUESSES_PER_ROUND = 25;

export type GameSession = {
  id: string;
  tokenHash: string;
  dayKey: string;
  playerName: string;
  playerId: string | null;
  ownerSub: string | null;
  questionIds: string[];
  status: string;
  roundStartedAt: string | null;
  roundWrongGuesses: number;
};

export async function hasPlayedToday(
  playerName: string,
  day = dayKey(),
  playerId?: string | null,
) {
  if (playerId) {
    const byId = await sql<{ id: number }>(
      `select id from daily_scores where day_key = $1 and player_id = $2 limit 1`,
      [day, playerId],
    );
    if (byId.length > 0) return true;
  }
  const rows = await sql<{ id: number }>(
    `select id from daily_scores where day_key = $1 and player_name = $2 limit 1`,
    [day, playerName],
  );
  return rows.length > 0;
}

/**
 * Start today's daily game. Requires a registered players id + token from
 * POST /api/name. The leaderboard name always comes from that player row.
 */
export async function createDailySession(input: {
  playerId?: string;
  token?: string;
}): Promise<
  | {
      ok: true;
      session: GameSession;
      token: string;
      questions: Array<{ id: string; prompt: string }>;
      roundEndsAt: string | null;
    }
  | {
      ok: false;
      error: "auth_required" | "invalid_player" | "already_played";
    }
> {
  if (!input.playerId || !input.token) {
    return { ok: false, error: "auth_required" };
  }

  const player = await findPlayerByCredentials(input.playerId, input.token);
  if (!player) return { ok: false, error: "invalid_player" };

  const name = player.name;
  const day = dayKey();
  if (await hasPlayedToday(name, day, player.id)) {
    return { ok: false, error: "already_played" };
  }

  const existing = await sql<{ id: string; question_ids: string }>(
    `select id, question_ids from game_sessions
     where player_id = $1 and day_key = $2 and status = 'active'
     order by created_at desc
     limit 1`,
    [player.id, day],
  );

  if (existing[0]) {
    const roundCount = await sessionRoundCount(existing[0].id);
    if (roundCount > 0) {
      // Already progressed today — do not let another client reset or spoof.
      return { ok: false, error: "already_played" };
    }
    const resumeToken = mintToken();
    await sql(
      `update game_sessions
       set token_hash = $2,
           player_name = $3,
           round_started_at = now(),
           round_wrong_guesses = 0
       where id = $1`,
      [existing[0].id, hashToken(resumeToken), name],
    );
    const questionIds = JSON.parse(existing[0].question_ids) as string[];
    const clock = await getRoundClock(existing[0].id);
    return {
      ok: true,
      session: {
        id: existing[0].id,
        tokenHash: hashToken(resumeToken),
        dayKey: day,
        playerName: name,
        playerId: player.id,
        ownerSub: null,
        questionIds,
        status: "active",
        roundStartedAt: clock.roundStartedAt,
        roundWrongGuesses: 0,
      },
      token: resumeToken,
      questions: questionIds.map((id) => ({
        id,
        prompt: getQuestion(id)?.prompt || id,
      })),
      roundEndsAt: clock.roundEndsAt,
    };
  }

  const picked = pickDailyQuestions();
  const id = mintId("gs");
  const token = mintToken();

  await sql(
    `insert into game_sessions
       (id, token_hash, day_key, player_name, player_id, owner_sub, question_ids, status,
        round_started_at, round_wrong_guesses)
     values ($1, $2, $3, $4, $5, $6, $7, 'active', now(), 0)`,
    [
      id,
      hashToken(token),
      day,
      name,
      player.id,
      null,
      JSON.stringify(picked.map((q) => q.id)),
    ],
  );

  const clock = await getRoundClock(id);
  return {
    ok: true,
    session: {
      id,
      tokenHash: hashToken(token),
      dayKey: day,
      playerName: name,
      playerId: player.id,
      ownerSub: null,
      questionIds: picked.map((q) => q.id),
      status: "active",
      roundStartedAt: clock.roundStartedAt,
      roundWrongGuesses: 0,
    },
    token,
    questions: picked.map((q) => ({ id: q.id, prompt: q.prompt })),
    roundEndsAt: clock.roundEndsAt,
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
    player_id: string | null;
    owner_sub: string | null;
    question_ids: string;
    status: string;
    round_started_at: string | null;
    round_wrong_guesses: number | null;
  }>(`select * from game_sessions where id = $1`, [sessionId]);
  const row = rows[0];
  if (!row) return null;
  if (row.token_hash !== hashToken(token)) return null;
  // Sessions created before player auth are not trusted for leaderboard writes.
  if (!row.player_id) return null;
  return {
    id: row.id,
    tokenHash: row.token_hash,
    dayKey: row.day_key,
    playerName: row.player_name,
    playerId: row.player_id,
    ownerSub: row.owner_sub,
    questionIds: JSON.parse(row.question_ids) as string[],
    status: row.status,
    roundStartedAt: row.round_started_at,
    roundWrongGuesses: Number(row.round_wrong_guesses ?? 0),
  };
}

export async function getRoundClock(sessionId: string): Promise<{
  roundStartedAt: string | null;
  roundEndsAt: string | null;
  wrongGuesses: number;
  expired: boolean;
}> {
  const rows = await sql<{
    round_started_at: string | null;
    round_wrong_guesses: number | null;
  }>(
    `select round_started_at, round_wrong_guesses from game_sessions where id = $1`,
    [sessionId],
  );
  const row = rows[0];
  const started = row?.round_started_at ? new Date(row.round_started_at).getTime() : NaN;
  const wrongGuesses = Number(row?.round_wrong_guesses ?? 0);
  if (!Number.isFinite(started)) {
    return {
      roundStartedAt: null,
      roundEndsAt: null,
      wrongGuesses,
      expired: true,
    };
  }
  const ends = started + ROUND_DURATION_MS;
  return {
    roundStartedAt: row?.round_started_at ?? null,
    roundEndsAt: new Date(ends).toISOString(),
    wrongGuesses,
    expired: Date.now() > ends,
  };
}

/** Clear the clock between rounds; next guess/miss starts a fresh 30s window. */
export async function clearRoundClock(sessionId: string) {
  await sql(
    `update game_sessions
     set round_started_at = null, round_wrong_guesses = 0
     where id = $1`,
    [sessionId],
  );
}

/** Begin the current round timer if it is not already running. */
export async function ensureRoundClock(sessionId: string) {
  await sql(
    `update game_sessions
     set round_started_at = coalesce(round_started_at, now()),
         round_wrong_guesses = coalesce(round_wrong_guesses, 0)
     where id = $1`,
    [sessionId],
  );
  return getRoundClock(sessionId);
}

export async function bumpWrongGuess(sessionId: string): Promise<number> {
  const rows = await sql<{ round_wrong_guesses: number }>(
    `update game_sessions
     set round_wrong_guesses = coalesce(round_wrong_guesses, 0) + 1
     where id = $1
     returning round_wrong_guesses`,
    [sessionId],
  );
  return Number(rows[0]?.round_wrong_guesses ?? 0);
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
