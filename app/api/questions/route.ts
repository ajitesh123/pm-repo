import { EMPTY_FILTERS, LEWIS_LIN, QUESTIONS, filterQuestions, questionCompanies, questionPath, questionTags, sourceUrl, type QuestionFilters } from "@/lib/question-bank";
import { absoluteUrl } from "@/lib/site";
import report from "@/content/lewis-lin-import-report.json";

/** Public, bounded, read-only retrieval for AI assistants. No generated answers or private comments. */
export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const filters = Object.fromEntries(Object.keys(EMPTY_FILTERS).map((key) => [key, params.get(key) ?? ""])) as QuestionFilters;
  const integer = (name: string, fallback: number, max: number) => {
    const value = params.get(name);
    return value !== null && /^\d+$/.test(value) ? Math.min(max, Number(value)) : fallback;
  };
  const limit = Math.max(1, integer("limit", 50, 100));
  const offset = integer("offset", 0, QUESTIONS.length);
  const results = filterQuestions(QUESTIONS, filters);
  const nextOffset = offset + limit < results.length ? offset + limit : null;
  const next = new URLSearchParams(params);
  next.set("offset", String(nextOffset)); next.set("limit", String(limit));
  return Response.json({
    schemaVersion: 1, total: results.length, limit, offset,
    next: nextOffset === null ? null : absoluteUrl(`/api/questions?${next}`),
    importedOn: report.importedOn,
    attribution: { name: LEWIS_LIN.title, url: LEWIS_LIN.url, note: "Community-reported prompts, not official company questions or Lewis Lin model answers. Retain question-level attribution when quoting." },
    questions: results.slice(offset, offset + limit).map((q) => ({
      id: q.id, question: q.q, type: q.type, companies: questionCompanies(q), tags: questionTags(q), url: absoluteUrl(questionPath(q)),
      ...(q.answer ? { answerUrl: absoluteUrl(q.answer) } : {}),
      sources: [ ...(q.source !== LEWIS_LIN.id ? [{ id: "pm-interview-prep", name: "PM Interview Prep", url: absoluteUrl(questionPath(q)) }] : []), ...(q.lewisLin ? [{ id: LEWIS_LIN.id, name: LEWIS_LIN.title, url: LEWIS_LIN.url, submissions: q.lewisLin.rows.map((row) => ({ row, url: sourceUrl(row) })), originalQuestionTypes: q.lewisLin.questionTypes, interviewTypes: q.lewisLin.interviewTypes }] : []) ],
    })),
  }, { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400", "X-Content-Type-Options": "nosniff" } });
}
