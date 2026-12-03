export const RARITY_TIERS = [
  { id: "tap-in", label: "TAP-IN", points: 25 },
  { id: "mid", label: "MID", points: 50 },
  { id: "decent", label: "DECENT", points: 85 },
  { id: "finesse", label: "FINESSE", points: 150 },
  { id: "top-bins", label: "TOP-BINS", points: 250 },
  { id: "banger", label: "BANGER", points: 375 },
  { id: "screamer", label: "SCREAMER", points: 515 },
  { id: "belter", label: "BELTER", points: 685 },
  { id: "worldie", label: "WORLDIE", points: 850 },
  { id: "puskas", label: "PUSKAS", points: 1000 },
] as const;

export type RarityId = (typeof RARITY_TIERS)[number]["id"];

export type ScoredAnswer = {
  answer: string;
  key: string;
  rarity: RarityId;
  rarityLabel: string;
  points: number;
  rank: number;
  totalAnswers: number;
};

export function normalizeAnswer(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

/**
 * Rank answers by observed frequency (rarer / lower count first).
 * Rarest 10% → PUSKAS … commonest 10% → TAP-IN.
 */
export function scoreAnswerAmongPool(
  answerKey: string,
  pool: Array<{ key: string; count: number }>,
): Omit<ScoredAnswer, "answer"> | null {
  if (pool.length === 0) return null;
  const sorted = [...pool].sort((a, b) => {
    if (a.count !== b.count) return a.count - b.count;
    return a.key.localeCompare(b.key);
  });
  const index = sorted.findIndex((row) => row.key === answerKey);
  if (index < 0) return null;

  const n = sorted.length;
  // index 0 = rarest → bucket 0 → PUSKAS (tier 9)
  const rareBucket = Math.min(9, Math.floor((index / n) * 10));
  const tier = RARITY_TIERS[9 - rareBucket]!;

  return {
    key: answerKey,
    rarity: tier.id,
    rarityLabel: tier.label,
    points: tier.points,
    rank: index + 1,
    totalAnswers: n,
  };
}

export function emptyMiss(): Omit<ScoredAnswer, "answer"> {
  return {
    key: "",
    rarity: "tap-in",
    rarityLabel: "MISS",
    points: 0,
    rank: 0,
    totalAnswers: 0,
  };
}
