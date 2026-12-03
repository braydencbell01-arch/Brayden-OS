const NAME_KEY = "knowledgion-player-name";
const STATS_KEY = "knowledgion-personal-stats";
const PLAYED_KEY = "knowledgion-played-days";

export type PersonalStats = {
  gamesPlayed: number;
  totalScore: number;
  bestScore: number;
  totalPuskas: number;
  totalMisses: number;
  lastScore: number;
  lastDay: string | null;
};

const EMPTY_STATS: PersonalStats = {
  gamesPlayed: 0,
  totalScore: 0,
  bestScore: 0,
  totalPuskas: 0,
  totalMisses: 0,
  lastScore: 0,
  lastDay: null,
};

export function randomGuestName(): string {
  const n = Math.floor(Math.random() * 99) + 1;
  return `guest-${String(n).padStart(2, "0")}`;
}

export function loadPlayerName(): string {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(NAME_KEY) || "";
}

export function savePlayerName(name: string) {
  const trimmed = name.trim().slice(0, 18);
  if (!trimmed) {
    localStorage.removeItem(NAME_KEY);
    return;
  }
  localStorage.setItem(NAME_KEY, trimmed);
}

export function effectivePlayerName(raw: string): string {
  const trimmed = raw.trim();
  return trimmed || randomGuestName();
}

export function loadPersonalStats(): PersonalStats {
  if (typeof window === "undefined") return EMPTY_STATS;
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
}) {
  const current = loadPersonalStats();
  const next: PersonalStats = {
    gamesPlayed: current.gamesPlayed + 1,
    totalScore: current.totalScore + input.score,
    bestScore: Math.max(current.bestScore, input.score),
    totalPuskas: current.totalPuskas + input.puskas,
    totalMisses: current.totalMisses + input.misses,
    lastScore: input.score,
    lastDay: input.dayKey,
  };
  localStorage.setItem(STATS_KEY, JSON.stringify(next));
  const played = loadPlayedDays();
  if (!played.includes(input.dayKey)) {
    played.push(input.dayKey);
    localStorage.setItem(PLAYED_KEY, JSON.stringify(played));
  }
  return next;
}

export function loadPlayedDays(): string[] {
  if (typeof window === "undefined") return [];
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
