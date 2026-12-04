import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { TYPES } from "@/components/landing/QuestionTypes";
import { PageHeader } from "@/components/site/PageHeader";
import { JsonLd, breadcrumbLd } from "@/lib/jsonld";
import { absoluteUrl } from "@/lib/site";
import { EMPTY_FILTERS, LEWIS_LIN, LEWIS_QUESTIONS, QUESTIONS, countBy, filterQuestions, questionPath, type QuestionFilters } from "@/lib/question-bank";
import { BankFilters } from "./BankFilters";
import { QuestionList } from "./QuestionList";
import { PAGE_SIZE } from "./page-size";

export type BankSearchParams = Record<string, string | string[] | undefined>;
function parse(params: BankSearchParams, lewisOnly: boolean) {
  const get = (key: string) => typeof params[key] === "string" ? params[key] as string : "";
  const filters = Object.fromEntries(Object.keys(EMPTY_FILTERS).map((key) => [key, get(key)])) as QuestionFilters;
  if (lewisOnly) filters.source = LEWIS_LIN.id;
  return { filters, page: /^\d+$/.test(get("page")) ? Math.max(1, Math.min(10000, Number(get("page")))) : 1 };
}
export function bankMetadata(params: BankSearchParams, lewisOnly = false): Metadata {
  const { filters, page } = parse(params, lewisOnly);
  const filtered = Boolean(filters.q || filters.type || filters.company || filters.tag || (!lewisOnly && filters.source));
  const path = lewisOnly ? LEWIS_LIN.path : "/pm-interview-questions";
  const title = `${lewisOnly ? "Lewis Lin PM Interview Question Bank" : "PM Interview Questions: Searchable Question Bank"}${page > 1 ? ` – Page ${page}` : ""}`;
  const description = "Explore PM interview questions including Lewis Lin’s community question bank. Filter by company, interview type and topic, then practice with AI.";
  const canonical = `${path}${page > 1 && !filtered ? `?page=${page}` : ""}`;
  return { title: { absolute: title }, description, alternates: { canonical }, openGraph: { title, description, url: canonical }, ...(filtered ? { robots: { index: false, follow: true } } : {}) };
}
export function BankPage({ params, lewisOnly = false }: { params: BankSearchParams; lewisOnly?: boolean }) {
  const { filters, page: requestedPage } = parse(params, lewisOnly);
  const collection = lewisOnly ? LEWIS_QUESTIONS : QUESTIONS;
  const results = filterQuestions(collection, filters);
  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const page = Math.min(requestedPage, pageCount);
  const visible = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const basePath = lewisOnly ? LEWIS_LIN.path : "/pm-interview-questions";
  const counts = new Map(countBy("type", collection).map((t) => [t.name, t.count]));
  const types = [...TYPES.map((t) => t.name), "Other"].map((name) => ({ name, count: counts.get(name) ?? 0 })).filter((t) => t.count > 0);
  const hasFilters = Boolean(filters.q || filters.type || filters.company || filters.tag || (!lewisOnly && filters.source));
  const pageHref = (n: number) => {
    const query = new URLSearchParams(Object.entries(filters).filter(([key, value]) => value && !(lewisOnly && key === "source")));
    if (n > 1) query.set("page", String(n));
    return `${basePath}${query.size ? `?${query}` : ""}`;
  };
  if (requestedPage !== page) redirect(pageHref(page));
  return (
    <div className="mx-auto max-w-4xl px-5 pt-8 pb-10">
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "PM interview questions", path: "/pm-interview-questions" }, ...(lewisOnly ? [{ name: "Lewis Lin", path: basePath }] : [])])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: lewisOnly ? LEWIS_LIN.title : "PM interview questions", url: absoluteUrl(pageHref(page)), mainEntity: { "@type": "ItemList", numberOfItems: results.length, itemListElement: visible.map((q, i) => ({ "@type": "ListItem", position: (page - 1) * PAGE_SIZE + i + 1, name: q.q, url: absoluteUrl(questionPath(q)) })) } }} />
      <PageHeader eyebrow={lewisOnly ? "Lewis Lin collection" : "Question bank"} title={lewisOnly ? "Lewis Lin’s PM question bank" : "PM interview questions"}>
        <p>{lewisOnly ? "Explore the community question bank. Find your next question and practice it with AI." : "Find questions by company, topic or source, then practice with AI."}</p>
      </PageHeader>
      <BankFilters filters={filters} types={types} companies={countBy("company", collection).sort((a, b) => a.name.localeCompare(b.name))} tags={countBy("tag", collection).sort((a, b) => a.name.localeCompare(b.name))} total={collection.length} lewisCount={LEWIS_QUESTIONS.length} basePath={basePath} fixedSource={lewisOnly} />
      <div className="mt-4 flex items-baseline justify-between gap-3 text-sm text-muted">
        <p aria-live="polite">{results.length.toLocaleString("en-US")} {results.length === 1 ? "question" : "questions"}{results.length > PAGE_SIZE ? ` · ${(page - 1) * PAGE_SIZE + 1}–${Math.min(page * PAGE_SIZE, results.length)} shown` : ""}</p>
        {hasFilters && <Link href={basePath} scroll={false} className="font-semibold text-ink underline underline-offset-4">Clear filters</Link>}
      </div>
      {visible.length ? <QuestionList questions={visible} /> : <p className="mt-3 rounded-3xl border-2 border-ink/10 bg-card p-8 text-center">No questions match. Try fewer words or clear the filters.</p>}
      {pageCount > 1 && <nav aria-label="Question pages" className="mt-6 flex items-center justify-between gap-3 text-sm font-semibold">
        {page > 1 ? <Link href={pageHref(page - 1)} prefetch={false} className="rounded-full border-2 border-ink/15 px-5 py-3 hover:border-ink">← Previous</Link> : <span />}
        <span className="text-muted">Page {page} of {pageCount}</span>
        {page < pageCount ? <Link href={pageHref(page + 1)} prefetch={false} className="rounded-full border-2 border-ink/15 px-5 py-3 hover:border-ink">Next →</Link> : <span />}
      </nav>}
    </div>
  );
}
