"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Facet, QuestionFilters } from "@/lib/question-bank";

type Props = { filters: QuestionFilters; types: Facet[]; companies: Facet[]; tags: Facet[]; total: number; lewisCount: number; basePath: string; fixedSource?: boolean };
export function BankFilters({ filters, types, companies, tags, total, lewisCount, basePath, fixedSource }: Props) {
  const router = useRouter();
  const [draft, setDraft] = useState(filters);
  const current = useRef(filters);
  const [pending, startTransition] = useTransition();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (timer.current === null && !pending) { current.current = filters; setDraft(filters); }
  }, [filters, pending]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  function navigate(change: Partial<QuestionFilters>) {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    const next = { ...current.current, ...change };
    current.current = next; setDraft(next);
    const params = new URLSearchParams(Object.entries(next).filter(([name, value]) => value && !(fixedSource && name === "source")));
    startTransition(() => router.replace(`${basePath}${params.size ? `?${params}` : ""}`, { scroll: false }));
  }
  const selectClass = "h-12 w-full min-w-0 rounded-full border-2 border-ink/15 bg-card px-4 text-sm focus:border-accent focus:outline-none";
  return (
    <form action={basePath} method="get" onSubmit={(e) => { e.preventDefault(); navigate({}); }} className="mt-6" aria-label="Filter questions" aria-busy={pending}>
      <div className="flex gap-2">
        <input type="search" name="q" value={draft.q} onChange={(e) => {
          const value = e.target.value;
          current.current = { ...current.current, q: value }; setDraft(current.current);
          if (timer.current) clearTimeout(timer.current);
          timer.current = setTimeout(() => navigate({ q: value }), 350);
        }} placeholder="Search questions, topics or Lewis Lin…" aria-label="Search questions" className="h-12 min-w-0 flex-1 rounded-full border-2 border-ink/15 bg-card px-5 text-base placeholder:text-muted focus:border-accent focus:outline-none" />
        <button className="rounded-full bg-ink px-5 text-sm font-semibold text-paper" type="submit">Search</button>
      </div>
      <div className={`mt-3 grid gap-3 sm:grid-cols-2 ${fixedSource ? "lg:grid-cols-2" : "lg:grid-cols-3"}`}>
        <select name="company" value={draft.company} onChange={(e) => navigate({ company: e.target.value })} aria-label="Company" className={selectClass}>
          <option value="">All companies</option>
          {companies.map((c) => <option key={c.name} value={c.name}>{c.name} ({c.count})</option>)}
        </select>
        {!fixedSource && <select name="source" value={draft.source} onChange={(e) => navigate({ source: e.target.value })} aria-label="Question source" className={selectClass}>
          <option value="">All sources</option><option value="lewis-lin">Lewis Lin ({lewisCount})</option>
        </select>}
        <select name="tag" value={draft.tag} onChange={(e) => navigate({ tag: e.target.value })} aria-label="Topic" className={selectClass}>
          <option value="">All topics</option>
          {tags.map((tag) => <option key={tag.name} value={tag.name}>{tag.name} ({tag.count})</option>)}
        </select>
        <select name="type" value={draft.type} onChange={(e) => navigate({ type: e.target.value })} aria-label="Question type" className={`${selectClass} sm:hidden`}>
          <option value="">All question types ({total.toLocaleString("en-US")})</option>
          {types.map((type) => <option key={type.name} value={type.name}>{type.name} ({type.count})</option>)}
        </select>
      </div>
      <div role="group" aria-label="Question type" className="mt-4 hidden flex-wrap gap-2 sm:flex">
        {[{ name: "", count: total }, ...types].map((t) => <button key={t.name} type="button" aria-pressed={draft.type === t.name} onClick={() => navigate({ type: t.name })} className={`min-h-10 rounded-full border-2 px-4 text-sm font-semibold transition ${draft.type === t.name ? "border-ink bg-ink text-paper" : "border-ink/15 bg-card text-ink hover:border-ink"}`}>
          {t.name || "All"} <span className={draft.type === t.name ? "text-paper/70" : "text-muted"}>{t.count.toLocaleString("en-US")}</span>
        </button>)}
      </div>
      <p role="status" aria-live="polite" className="sr-only">{pending ? "Updating questions…" : ""}</p>
    </form>
  );
}
