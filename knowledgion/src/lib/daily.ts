import { randomBytes } from "node:crypto";
import { QUESTIONS, type Question } from "../data/questions";

/** UTC calendar day key YYYY-MM-DD — shared by every player (Wordle-style). */
export function dayKey(date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  return function next() {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function promptKey(prompt: string): string {
  return prompt.trim().toLowerCase().replace(/\s+/g, " ");
}

/** Unique questions only — never repeats the same id or same prompt wording. */
function uniqueQuestions(list: Question[]): Question[] {
  const seenIds = new Set<string>();
  const seenPrompts = new Set<string>();
  const out: Question[] = [];
  for (const q of list) {
    const key = promptKey(q.prompt);
    if (seenIds.has(q.id) || seenPrompts.has(key)) continue;
    seenIds.add(q.id);
    seenPrompts.add(key);
    out.push(q);
  }
  return out;
}

function shuffleInPlace<T>(list: T[], rand: () => number): void {
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [list[i], list[j]] = [list[j]!, list[i]!];
  }
}

/**
 * Bias the bank toward Premier League + Europe's biggest leagues + majors.
 * Deep-pull "played for / scored in" prompts sit in the PL/major buckets.
 */
export type QuestionFocus = "pl" | "major" | "other";

const PL_DEEP =
  /^deep-(everton|arsenal|chelsea|liverpool|man-utd|man-city|spurs|newcastle|west-ham|villa|leicester|southampton|crystal-palace|fulham|brighton|wolves|leeds|nottingham|pl-|england-cap|fa-cup)/;

const PL_SIGNAL =
  /premier league|\bpl-|invincibles?|\bpremier league golden boot\b|\bfa cup\b|\bleague cup\b|\befl\b|england men|england's 1966|england cap|played for (everton|arsenal|chelsea|liverpool|manchester|tottenham|newcastle|west ham|aston villa|leicester|southampton|crystal palace|fulham|brighton|wolverhampton|leeds|nottingham)|\b(everton|arsenal|chelsea|liverpool|manchester united|manchester city|tottenham|newcastle united|west ham|aston villa|brighton|wolves|crystal palace|fulham|leicester city|southampton|nottingham forest|leeds united)\b/;

const MAJOR_SIGNAL =
  /champions league|european cup|\bucl\b|europa league|uefa cup|la liga|serie a|bundesliga|ligue 1|world cup|european championship|ballon d|copa del rey|dfb-pokal|coppa italia|coupe de france|transfer record|played for (real madrid|barcelona|bayern|juventus|paris|inter|ac milan)/;

export function questionFocus(q: Question): QuestionFocus {
  const t = `${q.id} ${q.prompt}`.toLowerCase();

  if (PL_DEEP.test(q.id) || PL_SIGNAL.test(t)) return "pl";
  if (/^deep-/.test(q.id) || MAJOR_SIGNAL.test(t)) return "major";
  return "other";
}

/**
 * Target mix for a 10-question game: mostly PL, then big Europe / majors,
 * with a small allowance for everything else.
 */
function takeMix(
  pl: Question[],
  major: Question[],
  other: Question[],
  count: number,
): Question[] {
  // ~6 PL, ~3 major Europe/international, ~1 everything else for a 10-q game.
  const wantPl = Math.min(pl.length, Math.round(count * 0.6));
  const wantMajor = Math.min(major.length, Math.round(count * 0.3));
  let wantOther = Math.min(other.length, count - wantPl - wantMajor);
  if (wantOther < 0) wantOther = 0;

  const picked = [
    ...pl.slice(0, wantPl),
    ...major.slice(0, wantMajor),
    ...other.slice(0, wantOther),
  ];

  // Top up from remaining PL → major → other if short.
  const used = new Set(picked.map((q) => q.id));
  for (const pool of [pl, major, other]) {
    for (const q of pool) {
      if (picked.length >= count) break;
      if (used.has(q.id)) continue;
      picked.push(q);
      used.add(q.id);
    }
  }

  return uniqueQuestions(picked).slice(0, Math.min(count, picked.length));
}

function shufflePick(
  seedKey: string,
  count: number,
  excludeIds: Set<string> = new Set(),
): Question[] {
  const rand = mulberry32(hashString(seedKey));
  const preferred = uniqueQuestions(
    QUESTIONS.filter((q) => !excludeIds.has(q.id)),
  );
  // Prefer fresh questions; only fall back to recently seen ids if the bank is short.
  const fallback = uniqueQuestions(
    QUESTIONS.filter((q) => excludeIds.has(q.id)),
  ).filter((q) => !preferred.some((p) => promptKey(p.prompt) === promptKey(q.prompt)));

  const pool =
    preferred.length >= count ? [...preferred] : [...preferred, ...fallback];

  const pl: Question[] = [];
  const major: Question[] = [];
  const other: Question[] = [];
  for (const q of pool) {
    const focus = questionFocus(q);
    if (focus === "pl") pl.push(q);
    else if (focus === "major") major.push(q);
    else other.push(q);
  }

  shuffleInPlace(pl, rand);
  shuffleInPlace(major, rand);
  shuffleInPlace(other, rand);

  const mixed = takeMix(pl, major, other, count);
  shuffleInPlace(mixed, rand);
  return mixed;
}

/** Same 10 questions for every player on a given UTC day. */
export function pickDailyQuestions(count = 10): Question[] {
  return shufflePick(`ballknowledgion:daily:${dayKey()}`, count);
}

/**
 * Fresh random set for each party lobby / rematch.
 * Pass recent question ids to avoid immediate repeats across games.
 */
export function pickPartyQuestions(
  count = 10,
  excludeIds: string[] = [],
): Question[] {
  const entropy = `${Date.now()}:${randomBytes(16).toString("hex")}`;
  return shufflePick(
    `ballknowledgion:party:${entropy}`,
    count,
    new Set(excludeIds),
  );
}

/** @deprecated use pickDailyQuestions() or pickPartyQuestions() */
export function pickQuestionsBySeed(seedKey: string, count = 10): Question[] {
  return shufflePick(seedKey, count);
}

export function partyCode(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = randomBytes(6);
  let out = "";
  for (let i = 0; i < 6; i += 1) {
    out += alphabet[bytes[i]! % alphabet.length];
  }
  return out;
}
