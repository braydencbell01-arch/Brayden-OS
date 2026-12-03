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

  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [pool[i], pool[j]] = [pool[j]!, pool[i]!];
  }

  // Never pad with repeats — a game gets distinct questions only.
  return uniqueQuestions(pool).slice(0, Math.min(count, pool.length));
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
