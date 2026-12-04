"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { BankQuestion, Facet } from "@/lib/question-bank";
import { practiceLink } from "@/lib/site";
import { PAGE_SIZE } from "./page-size";

type Filters = { q: string; type: string; company: string };

const EMPTY: Filters = { q: "", type: "", company: "" };

type Props = {
  /** First page of questions, so the list is in the HTML. The rest load in the browser. */
  initial: BankQuestion[];
  total: number;
  types: Facet[];
  companies: Facet[];
  /** Practice round for each question type. */
  rounds: Record<string, string>;
};

export function QuestionBank({ initial, total, types, companies, rounds }: Props) {
  const [questions, setQuestions] = useState(initial);
  const [filters, setFilters] = useState(EMPTY);
  const [limit, setLimit] = useState(PAGE_SIZE);

  useEffect(() => {
    import("@/content/question-bank.json").then((m) => setQuestions(m.default as BankQuestion[]));
    const params = new URLSearchParams(window.location.search);
    setFilters({
      q: params.get("q") ?? "",
      type: params.get("type") ?? "",
      company: params.get("company") ?? "",
    });
  }, []);

  function update(change: Partial<Filters>) {
    const next = { ...filters, ...change };
    setFilters(next);
    setLimit(PAGE_SIZE);
    const params = new URLSearchParams(Object.entries(next).filter(([, value]) => value));
    window.history.replaceState(null, "", params.size ? `?${params}` : window.location.pathname);
  }

  const results = useMemo(() => {
    const words = filters.q.toLowerCase().split(/\s+/).filter(Boolean);
    return questions.filter((item) => {
      if (filters.type && item.type !== filters.type) return false;
      if (filters.company && item.company !== filters.company) return false;
      const text = `${item.q} ${item.type} ${item.company ?? ""}`.toLowerCase();
      return words.every((word) => text.includes(word));
    });
  }, [questions, filters]);

  const filtered = Boolean(filters.q || filters.type || filters.company);
  const count = filtered ? results.length : total;

  return (
    <div className="mt-10">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="search"
          value={filters.q}
          onChange={(e) => update({ q: e.target.value })}
          placeholder="Search questions"
          aria-label="Search questions"
          className="h-12 min-w-0 rounded-full border-2 border-ink/15 bg-card px-5 text-base placeholder:text-muted focus:border-ink focus:outline-none sm:flex-1"
        />
        <div className="relative sm:w-56">
          <select
            value={filters.company}
            onChange={(e) => update({ company: e.target.value })}
            aria-label="Company"
            className="h-12 w-full appearance-none rounded-full border-2 border-ink/15 bg-card pr-10 pl-5 text-base focus:border-ink focus:outline-none"
          >
            <option value="">All companies</option>
            {companies.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name} ({c.count})
              </option>
            ))}
          </select>
          <span aria-hidden className="pointer-events-none absolute top-1/2 right-5 -translate-y-1/2">
            ▾
          </span>
        </div>
      </div>

      <div role="group" aria-label="Question type" className="mt-4 flex flex-wrap gap-2">
        {[{ name: "", count: total }, ...types].map((t) => {
          const active = filters.type === t.name;
          return (
            <button
              key={t.name}
              type="button"
              aria-pressed={active}
              onClick={() => update({ type: t.name })}
              className={`min-h-10 rounded-full border-2 px-4 text-sm font-semibold transition ${
                active ? "border-ink bg-ink text-paper" : "border-ink/15 bg-card text-ink hover:border-ink"
              }`}
            >
              {t.name || "All"} <span className={active ? "text-paper/70" : "text-muted"}>{t.count}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex items-baseline justify-between text-sm text-muted">
        <p aria-live="polite">
          {count.toLocaleString("en-US")} {count === 1 ? "question" : "questions"}
        </p>
        {filtered && (
          <button type="button" onClick={() => update(EMPTY)} className="font-semibold text-ink underline underline-offset-4">
            Clear filters
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <ul className="mt-3 divide-y divide-ink/10 rounded-3xl border-2 border-ink/10 bg-card">
          {results.slice(0, limit).map((item) => (
            <li key={item.q} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <div className="min-w-0">
                <h2 className="text-lg leading-snug font-semibold break-words text-ink">{item.q}</h2>
                <p className="mt-1 text-sm text-muted">
                  {[item.type, item.company, item.reports && item.reports > 1 ? `Reported ${item.reports} times` : ""]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-4 text-sm font-semibold">
                {item.answer && (
                  <Link href={item.answer} className="underline decoration-accent decoration-2 underline-offset-4">
                    See answer
                  </Link>
                )}
                <a
                  href={practiceLink("question-bank", undefined, item.run ?? rounds[item.type])}
                  rel="noopener"
                  aria-label={item.run ? `Practice: ${item.q}` : `Practice this type: ${item.type}`}
                  className="rounded-full border-2 border-ink px-4 py-2 transition hover:bg-ink hover:text-paper"
                >
                  {item.run ? "Practice" : "Practice this type"}
                </a>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 rounded-3xl border-2 border-ink/10 bg-card p-8 text-center text-ink-soft">
          No questions match. Try fewer words or clear the filters.
        </p>
      )}

      {results.length > limit && (
        <button
          type="button"
          onClick={() => setLimit(limit + PAGE_SIZE)}
          className="mx-auto mt-6 block rounded-full border-2 border-ink/15 bg-card px-6 py-3 font-semibold hover:border-ink"
        >
          Show more
        </button>
      )}
    </div>
  );
}
