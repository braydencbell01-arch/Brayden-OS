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

/**
 * Rename only rows already owned by this player (player_id match) plus party
 * display strings that still use the old name. Never attach unbound
 * leaderboard rows for a newly claimed name — that lets squatters steal scores.
 */
async function rewritePlayerName(
  oldName: string,
  newName: string,
  playerId: string,
) {
  await sql(`update daily_scores set player_name = $2 where player_id = $1`, [
    playerId,
    newName,
  ]);
  await sql(`update game_sessions set player_name = $2 where player_id = $1`, [
    playerId,
    newName,
  ]);
  await sql(
    `update parties set host_name = $2 where lower(host_name) = lower($1)`,
    [oldName, newName],
  );

  const memberConflicts = await sql<{ party_code: string }>(
    `select o.party_code
     from party_members o
     join party_members n
       on n.party_code = o.party_code and lower(n.player_name) = lower($2)
     where lower(o.player_name) = lower($1)`,
    [oldName, newName],
  );
  const blocked = new Set(memberConflicts.map((r) => r.party_code));
  const memberships = await sql<{ party_code: string }>(
    `select party_code from party_members where lower(player_name) = lower($1)`,
    [oldName],
  );
  for (const m of memberships) {
    if (blocked.has(m.party_code)) continue;
    await sql(
      `update party_members set player_name = $3
       where party_code = $1 and lower(player_name) = lower($2)`,
      [m.party_code, oldName, newName],
    );
    await sql(
      `update party_answers set player_name = $3
       where party_code = $1 and lower(player_name) = lower($2)`,
      [m.party_code, oldName, newName],
    );
  }
}

/**
 * Claim a new name or rename an existing player.
 * Renames cascade to leaderboards and party rows.
 */
export async function claimOrRenameName(input: {
  name: string;
  playerId?: string;
  token?: string;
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

  return { ok: true, playerId, token, name };
}
