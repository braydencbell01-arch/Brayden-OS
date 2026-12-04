import { DEEP_PULL_QUESTIONS } from "./deepPullQuestions";
import { EXTRA_QUESTIONS } from "./extraQuestions";
import type { Question } from "./types";

export type { Question, QuestionAnswer } from "./types";

/** Drop thin / trap prompts so daily + party only use wide answer pools. */
export const MIN_ANSWER_COUNT = 15;

/**
 * Small set of high-answer factual prompts. Prefer objective multi-answer
 * questions (squads, club winners, milestone lists). Subjective / gotcha
 * prompts (e.g. “sent off in a World Cup final”) are intentionally omitted.
 */
const CORE_QUESTIONS: Question[] = [
  {
    id: "ucl-winner-since-2020-core",
    prompt: "Name a player who has won the Champions League since 2020.",
    answers: [
      { label: "Vinicius Junior", aliases: ["vinicius jr", "vini jr", "vinicius"], weight: 12 },
      { label: "Karim Benzema", aliases: ["benzema"], weight: 14 },
      { label: "Luka Modric", aliases: ["modric"], weight: 16 },
      { label: "Toni Kroos", aliases: ["kroos"], weight: 18 },
      { label: "Thibaut Courtois", aliases: ["courtois"], weight: 20 },
      { label: "Federico Valverde", aliases: ["valverde"], weight: 28 },
      { label: "Rodri", aliases: ["rodrigo hernandez"], weight: 15 },
      { label: "Phil Foden", aliases: ["foden"], weight: 18 },
      { label: "Erling Haaland", aliases: ["haaland"], weight: 10 },
      { label: "Kevin De Bruyne", aliases: ["de bruyne", "kdb"], weight: 16 },
      { label: "Bernardo Silva", aliases: ["bernardo"], weight: 24 },
      { label: "Jude Bellingham", aliases: ["bellingham"], weight: 14 },
      { label: "Mohamed Salah", aliases: ["salah"], weight: 22 },
      { label: "Virgil van Dijk", aliases: ["van dijk", "vvd"], weight: 25 },
      { label: "Trent Alexander-Arnold", aliases: ["trent", "taa"], weight: 30 },
      { label: "Eduardo Camavinga", aliases: ["camavinga"], weight: 40 },
      { label: "Aurelien Tchouameni", aliases: ["tchouameni"], weight: 42 },
      { label: "Antonio Rudiger", aliases: ["rudiger"], weight: 35 },
      { label: "Ilkay Gundogan", aliases: ["gundogan"], weight: 32 },
      { label: "Jack Grealish", aliases: ["grealish"], weight: 38 },
      { label: "N'Golo Kante", aliases: ["kante", "ngolo kante"], weight: 27 },
      { label: "Thiago Silva", aliases: ["thiago silva"], weight: 36 },
      { label: "Ederson", weight: 33 },
      { label: "Alisson", aliases: ["alisson becker"], weight: 29 },
      { label: "Rodrygo", weight: 31 },
    ],
  },
  {
    id: "pl-25plus-assists",
    prompt: "Name a player who has 25 or more assists in the Premier League.",
    answers: [
      { label: "Ryan Giggs", aliases: ["giggs"], weight: 12 },
      { label: "Cesc Fabregas", aliases: ["fabregas"], weight: 16 },
      { label: "Kevin De Bruyne", aliases: ["de bruyne", "kdb"], weight: 10 },
      { label: "Wayne Rooney", aliases: ["rooney"], weight: 18 },
      { label: "Frank Lampard", aliases: ["lampard"], weight: 20 },
      { label: "Steven Gerrard", aliases: ["gerrard"], weight: 22 },
      { label: "David Silva", aliases: ["silva"], weight: 24 },
      { label: "Mesut Ozil", aliases: ["ozil", "özil", "mesut"], weight: 11 },
      { label: "Thierry Henry", aliases: ["henry"], weight: 26 },
      { label: "Dennis Bergkamp", aliases: ["bergkamp"], weight: 28 },
      { label: "Christian Eriksen", aliases: ["eriksen"], weight: 32 },
      { label: "James Ward-Prowse", aliases: ["ward prowse", "jwp"], weight: 38 },
      { label: "Mohamed Salah", aliases: ["salah"], weight: 30 },
      { label: "Bruno Fernandes", aliases: ["bruno"], weight: 25 },
      { label: "David Beckham", aliases: ["beckham"], weight: 21 },
      { label: "Teddy Sheringham", aliases: ["sheringham"], weight: 34 },
      { label: "Matthew Le Tissier", aliases: ["le tissier", "matt le tissier"], weight: 36 },
      { label: "Robert Pires", aliases: ["pires"], weight: 33 },
      { label: "Juan Mata", aliases: ["mata"], weight: 35 },
      { label: "Trent Alexander-Arnold", aliases: ["trent", "taa"], weight: 23 },
      { label: "Andrew Robertson", aliases: ["robertson"], weight: 29 },
      { label: "Paul Scholes", aliases: ["scholes"], weight: 27 },
      { label: "Gareth Barry", aliases: ["barry"], weight: 37 },
      { label: "James Milner", aliases: ["milner"], weight: 31 },
      { label: "Eden Hazard", aliases: ["hazard"], weight: 39 },
    ],
  },
  {
    id: "goalkeeper-ucl-core",
    prompt: "Name a goalkeeper who has won the Champions League.",
    answers: [
      { label: "Iker Casillas", aliases: ["casillas"], weight: 12 },
      { label: "Manuel Neuer", aliases: ["neuer"], weight: 14 },
      { label: "Thibaut Courtois", aliases: ["courtois"], weight: 16 },
      { label: "Keylor Navas", aliases: ["navas"], weight: 22 },
      { label: "Ederson", weight: 20 },
      { label: "Alisson", aliases: ["alisson becker"], weight: 18 },
      { label: "Petr Cech", aliases: ["cech"], weight: 24 },
      { label: "Oliver Kahn", aliases: ["kahn"], weight: 28 },
      { label: "Edwin van der Sar", aliases: ["van der sar"], weight: 26 },
      { label: "Dida", weight: 35 },
      { label: "Victor Valdes", aliases: ["valdes"], weight: 30 },
      { label: "Jerzy Dudek", aliases: ["dudek"], weight: 32 },
      { label: "Pepe Reina", aliases: ["reina"], weight: 34 },
      { label: "Santiago Canizares", aliases: ["canizares"], weight: 45 },
      { label: "Vitor Baia", aliases: ["baia"], weight: 36 },
      { label: "Fabien Barthez", aliases: ["barthez"], weight: 38 },
      { label: "Hans-Jorg Butt", aliases: ["butt"], weight: 40 },
    ],
  },
  {
    id: "transfer-record-breaker-core",
    prompt: "Name a player who broke the world transfer record.",
    answers: [
      { label: "Neymar", aliases: ["neymar jr"], weight: 10 },
      { label: "Kylian Mbappe", aliases: ["mbappe"], weight: 14 },
      { label: "Cristiano Ronaldo", aliases: ["ronaldo", "cr7"], weight: 16 },
      { label: "Gareth Bale", aliases: ["bale"], weight: 18 },
      { label: "Luis Figo", aliases: ["figo"], weight: 24 },
      { label: "Zinedine Zidane", aliases: ["zidane"], weight: 22 },
      { label: "Alan Shearer", aliases: ["shearer"], weight: 28 },
      { label: "Diego Maradona", aliases: ["maradona"], weight: 26 },
      { label: "Ronaldo", aliases: ["ronaldo nazario", "r9"], weight: 20 },
      { label: "Johan Cruyff", aliases: ["cruyff"], weight: 34 },
      { label: "Jean-Pierre Papin", aliases: ["papin"], weight: 36 },
      { label: "Denilson", weight: 38 },
      { label: "Hernan Crespo", aliases: ["crespo"], weight: 30 },
      { label: "Gianluigi Buffon", aliases: ["buffon"], weight: 40 },
      { label: "Pavel Nedved", aliases: ["nedved"], weight: 32 },
      { label: "Rio Ferdinand", aliases: ["ferdinand"], weight: 29 },
    ],
  },
  {
    id: "ball-color-kit",
    prompt: "Name a club famous for a red and white striped kit.",
    answers: [
      { label: "Atletico Madrid", aliases: ["atletico", "atleti"], weight: 10 },
      { label: "Athletic Club", aliases: ["athletic bilbao", "bilbao"], weight: 16 },
      { label: "Southampton", aliases: ["saints"], weight: 18 },
      { label: "Sunderland", aliases: ["sunderland afc"], weight: 22 },
      { label: "Sporting CP", aliases: ["sporting lisbon", "sporting"], weight: 24 },
      { label: "Stoke City", aliases: ["stoke"], weight: 30 },
      { label: "Sheffield United", aliases: ["sheffield utd", "blades"], weight: 28 },
      { label: "PSV Eindhoven", aliases: ["psv"], weight: 26 },
      { label: "River Plate", aliases: ["river"], weight: 20 },
      { label: "Bologna", aliases: ["bologna fc"], weight: 36 },
      { label: "Granada", weight: 34 },
      { label: "Girona", weight: 32 },
      { label: "Brentford", weight: 31 },
      { label: "Lincoln City", aliases: ["lincoln"], weight: 38 },
      { label: "Exeter City", aliases: ["exeter"], weight: 40 },
    ],
  },
];

function promptKey(prompt: string): string {
  return prompt.trim().toLowerCase().replace(/\s+/g, " ");
}

function mergeQuestions(...packs: Question[][]): Question[] {
  const byId = new Map<string, Question>();
  // Later packs win on id collision (core last).
  for (const pack of packs) {
    for (const q of pack) byId.set(q.id, q);
  }

  // One entry per prompt wording so a game never reuses the same question text.
  const byPrompt = new Map<string, Question>();
  for (const q of byId.values()) {
    if (q.answers.length < MIN_ANSWER_COUNT) continue;
    const key = promptKey(q.prompt);
    const existing = byPrompt.get(key);
    if (!existing || q.answers.length > existing.answers.length) {
      byPrompt.set(key, q);
    }
  }
  return [...byPrompt.values()];
}

export const QUESTIONS: Question[] = mergeQuestions(
  EXTRA_QUESTIONS,
  DEEP_PULL_QUESTIONS,
  CORE_QUESTIONS,
);

export function getQuestion(id: string): Question | undefined {
  return QUESTIONS.find((q) => q.id === id);
}
