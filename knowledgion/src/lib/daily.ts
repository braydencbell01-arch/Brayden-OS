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

function shufflePick(seedKey: string, count: number): Question[] {
  const rand = mulberry32(hashString(seedKey));
  const pool = [...QUESTIONS];
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [pool[i], pool[j]] = [pool[j]!, pool[i]!];
  }
  const picked = pool.slice(0, Math.min(count, pool.length));
  while (picked.length < count) {
    picked.push(pool[picked.length % pool.length]!);
  }
  return picked;
}

/** Same 10 questions for every player on a given UTC day. */
export function pickDailyQuestions(count = 10): Question[] {
  return shufflePick(`ballknowledgion:daily:${dayKey()}`, count);
}

/** Fresh random set for each party lobby / rematch. */
export function pickPartyQuestions(count = 10): Question[] {
  const entropy = `${Date.now()}:${Math.random()}:${Math.random()}`;
  return shufflePick(`ballknowledgion:party:${entropy}`, count);
}

/** @deprecated use pickDailyQuestions() or pickPartyQuestions() */
export function pickQuestionsBySeed(seedKey: string, count = 10): Question[] {
  return shufflePick(seedKey, count);
}

export function partyCode(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 6; i += 1) {
    out += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return out;
}
