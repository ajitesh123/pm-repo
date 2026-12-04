import data from "@/content/question-bank.json";

export type BankQuestion = {
  q: string;
  type: string;
  company?: string;
  /** Tough Tongue AI run ID for this exact question. Without it, Practice opens the round for its type. */
  run?: string;
  /** Path to a worked answer on this site. */
  answer?: string;
  /** How many candidates reported it, when more than one did. */
  reports?: number;
  /** Set by scripts/import-questions.mjs. Those rows are replaced on the next import. */
  source?: string;
};

export const QUESTIONS = data as BankQuestion[];

export type Facet = { name: string; count: number };

export function countBy(key: "type" | "company"): Facet[] {
  const counts = new Map<string, number>();
  for (const question of QUESTIONS) {
    const name = question[key];
    if (name) counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  return [...counts].map(([name, count]) => ({ name, count }));
}
