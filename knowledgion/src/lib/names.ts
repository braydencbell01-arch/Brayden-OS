import { sql } from "./db";
import { hashToken, mintId, mintToken } from "./tokens";
import { normalizeAnswer } from "./rarity";

export function nameKey(name: string): string {
  return normalizeAnswer(name);
}

export async function findPlayerByCredentials(id: string, token: string) {
  const rows = await sql<{
    id: string;
    token_hash: string;
    name: string;
    name_key: string;
  }>(`select id, token_hash, name, name_key from players where id = $1`, [id]);
  const row = rows[0];
  if (!row || row.token_hash !== hashToken(token)) return null;
  return row;
}

export async function isNameTaken(key: string, exceptPlayerId?: string) {
  const rows = await sql<{ id: string }>(
    exceptPlayerId
      ? `select id from players where name_key = $1 and id <> $2 limit 1`
      : `select id from players where name_key = $1 limit 1`,
    exceptPlayerId ? [key, exceptPlayerId] : [key],
  );
  return rows.length > 0;
}

async function rewritePlayerName(
  oldName: string,
  newName: string,
  playerId?: string,
) {
  // Prefer player_id updates when scores are bound to a registered player.
  if (playerId) {
    await sql(
      `update daily_scores set player_name = $2 where player_id = $1`,
      [playerId, newName],
    );
    await sql(
      `update game_sessions set player_name = $2 where player_id = $1`,
      [playerId, newName],
    );
  }

  // Also rewrite any legacy rows that only know the old display name.
  const overlaps = await sql<{
    day_key: string;
    old_id: number;
    new_id: number;
    old_score: number;
    new_score: number;
  }>(
    `select o.day_key, o.id as old_id, n.id as new_id, o.score as old_score, n.score as new_score
     from daily_scores o
     join daily_scores n
       on n.day_key = o.day_key and n.player_name = $2
     where o.player_name = $1`,
    [oldName, newName],
  );
  for (const row of overlaps) {
    if (Number(row.old_score) > Number(row.new_score)) {
      await sql(
        `update daily_scores set score = $2, answers_json = (
           select answers_json from daily_scores where id = $3
         ), created_at = now() where id = $1`,
        [row.new_id, row.old_score, row.old_id],
      );
    }
    await sql(`delete from daily_scores where id = $1`, [row.old_id]);
  }

  await sql(`update daily_scores set player_name = $2 where player_name = $1`, [
    oldName,
    newName,
  ]);
  await sql(`update game_sessions set player_name = $2 where player_name = $1`, [
    oldName,
    newName,
  ]);
  await sql(`update parties set host_name = $2 where host_name = $1`, [
    oldName,
    newName,
  ]);

  const memberConflicts = await sql<{ party_code: string }>(
    `select o.party_code
     from party_members o
     join party_members n
       on n.party_code = o.party_code and n.player_name = $2
     where o.player_name = $1`,
    [oldName, newName],
  );
  const blocked = new Set(memberConflicts.map((r) => r.party_code));
  const memberships = await sql<{ party_code: string }>(
    `select party_code from party_members where player_name = $1`,
    [oldName],
  );
  for (const m of memberships) {
    if (blocked.has(m.party_code)) continue;
    await sql(
      `update party_members set player_name = $3
       where party_code = $1 and player_name = $2`,
      [m.party_code, oldName, newName],
    );
    await sql(
      `update party_answers set player_name = $3
       where party_code = $1 and player_name = $2`,
      [m.party_code, oldName, newName],
    );
  }
}

/**
 * Claim orphan leaderboard rows that still use a prior display name and are
 * not owned by another registered player.
 */
async function adoptOrphanScores(priorName: string, playerId: string, newName: string) {
  const prior = priorName.trim().slice(0, 18);
  if (!prior || nameKey(prior) === nameKey(newName)) return;
  if (await isNameTaken(nameKey(prior), playerId)) return;

  await sql(
    `update daily_scores
     set player_name = $2, player_id = $3
     where player_name = $1
       and (player_id is null or player_id = $3)`,
    [prior, newName, playerId],
  );
  await sql(
    `update game_sessions
     set player_name = $2, player_id = coalesce(player_id, $3)
     where player_name = $1
       and (player_id is null or player_id = $3)`,
    [prior, newName, playerId],
  );
}

/**
 * Claim a new name or rename an existing player.
 * Renames cascade to leaderboards and party rows.
 */
export async function claimOrRenameName(input: {
  name: string;
  playerId?: string;
  token?: string;
  priorName?: string;
}): Promise<
  | { ok: true; playerId: string; token: string; name: string }
  | { ok: false; error: "name_required" | "name_taken" | "invalid_player" }
> {
  const name = input.name.trim().slice(0, 18);
  if (!name) return { ok: false, error: "name_required" };
  const key = nameKey(name);
  if (!key) return { ok: false, error: "name_required" };

  if (input.playerId && input.token) {
    const player = await findPlayerByCredentials(input.playerId, input.token);
    if (!player) return { ok: false, error: "invalid_player" };

    if (player.name_key === key) {
      if (player.name !== name) {
        await sql(
          `update players set name = $2, updated_at = now() where id = $1`,
          [player.id, name],
        );
        await rewritePlayerName(player.name, name, player.id);
      }
      return { ok: true, playerId: player.id, token: input.token, name };
    }

    if (await isNameTaken(key, player.id)) {
      return { ok: false, error: "name_taken" };
    }

    const oldName = player.name;
    await sql(
      `update players set name = $2, name_key = $3, updated_at = now() where id = $1`,
      [player.id, name, key],
    );
    await rewritePlayerName(oldName, name, player.id);
    return { ok: true, playerId: player.id, token: input.token, name };
  }

  if (await isNameTaken(key)) {
    return { ok: false, error: "name_taken" };
  }

  const playerId = mintId("pl");
  const token = mintToken();
  await sql(
    `insert into players (id, token_hash, name, name_key)
     values ($1, $2, $3, $4)`,
    [playerId, hashToken(token), name, key],
  );

  // First-time claim after typing a new local name: pull orphan LB rows along.
  if (input.priorName) {
    await adoptOrphanScores(input.priorName, playerId, name);
  }

  return { ok: true, playerId, token, name };
}
