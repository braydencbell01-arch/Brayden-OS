import { EXTRA_QUESTIONS } from "./extraQuestions";
import type { Question } from "./types";

export type { Question, QuestionAnswer } from "./types";

/**
 * Core factual prompts kept for variety. Prefer objective, multi-answer questions.
 * Subjective “famous X” prompts are limited.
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
    id: "world-cup-winning-nation-core",
    prompt: "Name a nation that has won the FIFA World Cup.",
    answers: [
      { label: "Brazil", aliases: ["brasil"], weight: 8 },
      { label: "Germany", aliases: ["west germany", "dfb"], weight: 10 },
      { label: "Italy", aliases: ["italia"], weight: 12 },
      { label: "Argentina", weight: 14 },
      { label: "France", aliases: ["les bleus"], weight: 16 },
      { label: "Uruguay", weight: 22 },
      { label: "England", aliases: ["three lions"], weight: 18 },
      { label: "Spain", aliases: ["la roja"], weight: 20 },
    ],
  },
  {
    id: "conference-league-winner-core",
    prompt: "Name a club that has won the UEFA Conference League.",
    answers: [
      { label: "Roma", aliases: ["as roma", "a s roma"], weight: 12 },
      { label: "West Ham United", aliases: ["west ham", "west ham united"], weight: 14 },
      { label: "Olympiacos", aliases: ["olympiakos"], weight: 18 },
      { label: "Chelsea", aliases: ["chelsea fc"], weight: 10 },
    ],
  },
  {
    id: "ballon-dor-since-2015-core",
    prompt: "Name a Ballon d'Or winner since 2015.",
    answers: [
      { label: "Lionel Messi", aliases: ["messi"], weight: 8 },
      { label: "Cristiano Ronaldo", aliases: ["ronaldo", "cr7"], weight: 10 },
      { label: "Luka Modric", aliases: ["modric"], weight: 16 },
      { label: "Karim Benzema", aliases: ["benzema"], weight: 14 },
      { label: "Rodri", aliases: ["rodrigo hernandez"], weight: 18 },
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
    ],
  },
  // A few light subjective prompts kept intentionally scarce
  {
    id: "free-kick-specialist",
    prompt: "Name a player with 20 or more career free-kick goals at senior level.",
    answers: [
      { label: "Juninho Pernambucano", aliases: ["juninho"], weight: 12 },
      { label: "Cristiano Ronaldo", aliases: ["ronaldo", "cr7"], weight: 10 },
      { label: "Lionel Messi", aliases: ["messi"], weight: 14 },
      { label: "David Beckham", aliases: ["beckham"], weight: 16 },
      { label: "Ronaldinho", aliases: ["ronaldinho gaucho"], weight: 18 },
      { label: "Andrea Pirlo", aliases: ["pirlo"], weight: 20 },
      { label: "Roberto Carlos", aliases: ["roberto carlos"], weight: 22 },
      { label: "Zico", weight: 24 },
      { label: "Pele", aliases: ["pelé"], weight: 26 },
      { label: "Shunsuke Nakamura", aliases: ["nakamura"], weight: 34 },
    ],
  },
];

function mergeQuestions(core: Question[], extra: Question[]): Question[] {
  const byId = new Map<string, Question>();
  for (const q of extra) byId.set(q.id, q);
  for (const q of core) byId.set(q.id, q); // core wins on id collision
  return [...byId.values()].filter((q) => q.answers.length >= 1);
}

export const QUESTIONS: Question[] = mergeQuestions(CORE_QUESTIONS, EXTRA_QUESTIONS);

export function getQuestion(id: string): Question | undefined {
  return QUESTIONS.find((q) => q.id === id);
}
