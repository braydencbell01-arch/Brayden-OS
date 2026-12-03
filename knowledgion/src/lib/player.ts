const NAME_KEY = "ballknowledgion-player-name";
const LEGACY_NAME_KEY = "knowledgion-player-name";
const PRIOR_NAME_KEY = "ballknowledgion-prior-name";
const ID_KEY = "ballknowledgion-player-id";
const TOKEN_KEY = "ballknowledgion-player-token";
const STATS_KEY = "ballknowledgion-personal-stats";
const LEGACY_STATS_KEY = "knowledgion-personal-stats";
const PLAYED_KEY = "ballknowledgion-played-days";
const LEGACY_PLAYED_KEY = "knowledgion-played-days";

export type PersonalStats = {
  gamesPlayed: number;
  partyGames: number;
  totalScore: number;
  bestScore: number;
  totalPuskas: number;
  totalMisses: number;
  lastScore: number;
  lastDay: string | null;
};

const EMPTY_STATS: PersonalStats = {
  gamesPlayed: 0,
  partyGames: 0,
  totalScore: 0,
  bestScore: 0,
  totalPuskas: 0,
  totalMisses: 0,
  lastScore: 0,
  lastDay: null,
};

function migrateKey(from: string, to: string) {
  if (typeof window === "undefined") return;
  if (!localStorage.getItem(to) && localStorage.getItem(from)) {
    localStorage.setItem(to, localStorage.getItem(from)!);
  }
}

export function loadPlayerName(): string {
  if (typeof window === "undefined") return "";
  migrateKey(LEGACY_NAME_KEY, NAME_KEY);
  const name = localStorage.getItem(NAME_KEY) || "";
  // Freeze the first known name as prior so later draft edits can still adopt LB rows.
  if (name && !localStorage.getItem(PRIOR_NAME_KEY)) {
    localStorage.setItem(PRIOR_NAME_KEY, name);
  }
  return name;
}

export function loadPriorName(): string {
  if (typeof window === "undefined") return "";
  loadPlayerName();
  return localStorage.getItem(PRIOR_NAME_KEY) || "";
}

export function loadPlayerId(): string {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(ID_KEY) || "";
}

export function loadPlayerToken(): string {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(TOKEN_KEY) || "";
}

/** Draft-only local save — does not overwrite the last synced/prior name. */
export function savePlayerName(name: string) {
  const trimmed = name.trim().slice(0, 18);
  if (!trimmed) {
    localStorage.removeItem(NAME_KEY);
    return;
  }
  localStorage.setItem(NAME_KEY, trimmed);
}

function savePlayerIdentity(playerId: string, token: string, name: string) {
  localStorage.setItem(ID_KEY, playerId);
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(NAME_KEY, name);
  localStorage.setItem(PRIOR_NAME_KEY, name);
}

/** Require a real name for daily play — no silent guest assignment. */
export function requirePlayerName(raw: string): string | null {
  const trimmed = raw.trim().slice(0, 18);
  return trimmed || null;
}

async function postNameClaim(input: {
  name: string;
  playerId?: string;
  token?: string;
}): Promise<
  | { ok: true; playerId: string; token: string; name: string }
  | { ok: false; status: number; error: string }
> {
  const res = await fetch("/api/name", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  let data: {
    playerId?: string;
    token?: string;
    name?: string;
    error?: string;
  } = {};
  try {
    data = (await res.json()) as typeof data;
  } catch {
    return { ok: false, status: res.status, error: "Could not save name. Try again." };
  }

  if (!res.ok || !data.playerId || !data.token || !data.name) {
    return {
      ok: false,
      status: res.status,
      error: data.error || "Could not save name.",
    };
  }
  return {
    ok: true,
    playerId: data.playerId,
    token: data.token,
    name: data.name,
  };
}

/**
 * Claim or rename on the server. Updates leaderboards when renaming.
 * If localStorage still has an old name but no player id (pre-auth drafts),
 * claim that prior name first so orphan scores bind, then rename.
 */
export async function syncPlayerName(
  raw: string,
): Promise<{ ok: true; name: string } | { ok: false; error: string }> {
  const name = requirePlayerName(raw);
  if (!name) return { ok: false, error: "Enter a name." };

  let playerId = loadPlayerId() || undefined;
  let token = loadPlayerToken() || undefined;
  const prior = loadPriorName();

  // Recover orphan scores: claim the previous local name, then rename.
  if (!playerId && prior && prior !== name) {
    const adopt = await postNameClaim({ name: prior });
    if (adopt.ok) {
      savePlayerIdentity(adopt.playerId, adopt.token, adopt.name);
      playerId = adopt.playerId;
      token = adopt.token;
    }
    // If prior is taken, fall through and claim the new name fresh.
  }

  const result = await postNameClaim({ name, playerId, token });
  if (!result.ok) {
    return { ok: false, error: result.error };
  }
  savePlayerIdentity(result.playerId, result.token, result.name);
  return { ok: true, name: result.name };
}

export function loadPersonalStats(): PersonalStats {
  if (typeof window === "undefined") return EMPTY_STATS;
  migrateKey(LEGACY_STATS_KEY, STATS_KEY);
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) return EMPTY_STATS;
    return { ...EMPTY_STATS, ...(JSON.parse(raw) as PersonalStats) };
  } catch {
    return EMPTY_STATS;
  }
}

export function recordPersonalGame(input: {
  dayKey: string;
  score: number;
  puskas: number;
  misses: number;
  party?: boolean;
}) {
  const current = loadPersonalStats();
  const next: PersonalStats = {
    gamesPlayed: current.gamesPlayed + (input.party ? 0 : 1),
    partyGames: current.partyGames + (input.party ? 1 : 0),
    totalScore: current.totalScore + input.score,
    bestScore: Math.max(current.bestScore, input.score),
    totalPuskas: current.totalPuskas + input.puskas,
    totalMisses: current.totalMisses + input.misses,
    lastScore: input.score,
    lastDay: input.dayKey,
  };
  localStorage.setItem(STATS_KEY, JSON.stringify(next));
  if (!input.party) {
    const played = loadPlayedDays();
    if (!played.includes(input.dayKey)) {
      played.push(input.dayKey);
      localStorage.setItem(PLAYED_KEY, JSON.stringify(played));
    }
  }
  return next;
}

export function loadPlayedDays(): string[] {
  if (typeof window === "undefined") return [];
  migrateKey(LEGACY_PLAYED_KEY, PLAYED_KEY);
  try {
    const raw = localStorage.getItem(PLAYED_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function hasPlayedDay(day: string): boolean {
  return loadPlayedDays().includes(day);
}

/**
 * Ball-knowledge level 0–100% from prior daily + party play.
 * Weights average score, Puskas rate, and miss rate.
 */
export function ballKnowledgeLevel(stats: PersonalStats): number {
  const contests = stats.gamesPlayed + stats.partyGames;
  if (contests <= 0) return 0;

  const avg = stats.totalScore / contests;
  // Strong daily ~4500–6500 feels elite; soft-cap around there.
  const scorePart = Math.min(68, (avg / 6200) * 68);
  const rounds = Math.max(1, contests * 10);
  const puskasRate = stats.totalPuskas / rounds;
  const puskasPart = Math.min(22, puskasRate * 180);
  const missRate = stats.totalMisses / rounds;
  const missPart = Math.max(0, 10 * (1 - missRate * 1.4));
  const experience = Math.min(5, contests * 0.35);

  return Math.round(
    Math.min(100, Math.max(0, scorePart + puskasPart + missPart + experience)),
  );
}
