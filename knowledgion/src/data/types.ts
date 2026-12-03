export type QuestionAnswer = {
  /** Canonical display form */
  label: string;
  /** Extra accepted aliases (normalized separately) */
  aliases?: string[];
  /** Popularity seed — lower = more common guess before live data exists */
  weight: number;
};

export type Question = {
  id: string;
  prompt: string;
  answers: QuestionAnswer[];
};
