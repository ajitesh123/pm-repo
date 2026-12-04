type QuestionIdentity = { id: string; q: string };

/** Keep the stable ID so punctuation changes and repeated wording never break lookup. */
export function questionSlug(question: QuestionIdentity) {
  const words = question.q.normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/&/g, " and ")
    .replace(/%/g, " percent ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const readable = words.length > 80 ? words.slice(0, 81).replace(/-[^-]*$/, "") : words;
  return `${readable.slice(0, 80) || "pm-interview-question"}-${question.id}`;
}

export const questionPath = (question: QuestionIdentity) => `/pm-interview-questions/${questionSlug(question)}`;

/** Accept both the original ID-only URL and a readable slug with that ID. */
export function questionIdFromSlug(slug: string) {
  return slug.match(/(?:^|-)(q-[a-f0-9]{16})$/)?.[1];
}
