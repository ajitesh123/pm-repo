import data from "@/content/question-bank.json";

export type BankQuestion = {
  id: string;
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
  tags?: string[];
  /** Candidate submissions to Lewis Lin's bank, not a claim of authorship or company verification. */
  lewisLin?: {
    rows: number[];
    companies: string[];
    questionTypes: string[];
    interviewTypes: string[];
    tags: string[];
  };
};

export const QUESTIONS = data as BankQuestion[];
export const LEWIS_LIN = {
  id: "lewis-lin",
  name: "Lewis Lin",
  title: "Lewis Lin’s PM Question Bank",
  path: "/pm-interview-questions/lewis-lin",
  url: "https://docs.google.com/spreadsheets/d/1rz10oEeLx-eGnilahKczYPhGfCUzIEKL-xRnjoQ-SX4/edit#gid=1024620532",
} as const;

export const questionPath = (q: BankQuestion) => `/pm-interview-questions/${q.id}`;
export const questionCompanies = (q: BankQuestion) => [...new Set([q.company, ...(q.lewisLin?.companies ?? [])].filter((s): s is string => Boolean(s)))];
export const questionTags = (q: BankQuestion) => [...new Set([q.type, ...(q.tags ?? []), ...(q.lewisLin?.tags ?? [])])];
export const sourceUrl = (row: number) => `${LEWIS_LIN.url}&range=C${row}`;
export const LEWIS_QUESTIONS = QUESTIONS.filter((q) => q.lewisLin);

export type QuestionFilters = { q: string; type: string; company: string; source: string; tag: string };
export const EMPTY_FILTERS: QuestionFilters = { q: "", type: "", company: "", source: "", tag: "" };
export function searchText(text: string) {
  return text.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\bfacebook\b|\bfb\b/g, "meta").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}
export function filterQuestions(questions: BankQuestion[], filters: QuestionFilters) {
  const words = searchText(filters.q).split(/\s+/).filter(Boolean);
  return questions.filter((item) => {
    if (filters.type && item.type !== filters.type) return false;
    if (filters.company && !questionCompanies(item).includes(filters.company)) return false;
    if (filters.source && (filters.source !== LEWIS_LIN.id || !item.lewisLin)) return false;
    if (filters.tag && !questionTags(item).includes(filters.tag)) return false;
    const text = searchText([item.q, ...questionTags(item), ...questionCompanies(item), ...(item.lewisLin?.questionTypes ?? []), item.lewisLin ? "Lewis C Lin Lewis Lin community question bank" : ""].join(" "));
    return words.every((word) => text.includes(word));
  });
}

export type Facet = { name: string; count: number };

export function countBy(key: "type" | "company" | "tag", questions = QUESTIONS): Facet[] {
  const counts = new Map<string, number>();
  for (const question of questions) {
    const names = key === "company" ? questionCompanies(question) : key === "tag" ? questionTags(question) : [question.type];
    for (const name of names) counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  return [...counts].map(([name, count]) => ({ name, count }));
}
