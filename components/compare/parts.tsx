import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/site/Reveal";
import { RUBRIC } from "@/lib/comparisons";
import type { Rating, Tool } from "@/lib/tool-types";

const RATING_STYLE: Record<Rating, string> = {
  Strong: "bg-sage-soft text-[#2f5138] border-sage",
  Mixed: "bg-butter-soft text-[#6b5310] border-butter",
  Limited: "bg-accent-soft text-accent-deep border-accent/50",
};
const RATING_WIDTH: Record<Rating, string> = { Strong: "w-full", Mixed: "w-2/3", Limited: "w-1/3" };

export function RatingPill({ rating }: { rating: Rating }) {
  return (
    <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold ${RATING_STYLE[rating]}`}>{rating}</span>
  );
}

export function SectionHeading({ id, children, eyebrow }: { id: string; children: ReactNode; eyebrow?: string }) {
  return (
    <div className="scroll-mt-24" id={id}>
      {eyebrow && <p className="text-xs font-semibold tracking-[0.14em] text-accent-deep uppercase">{eyebrow}</p>}
      <h2 className="display mt-1 text-[1.9rem] leading-tight font-semibold sm:text-4xl">{children}</h2>
    </div>
  );
}

const yes = (v: boolean) => (v ? "✓" : "—");

/** Category defaults where a tool's own page says nothing more specific. */
function exhibitsFor(t: Tool): string {
  if (t.exhibits) return t.exhibits;
  if (t.category === "ai") return "Not listed on its site";
  if (t.category === "peer") return "Whatever your partner shares, if anything";
  if (t.category === "coaching") return "Depends on the coach";
  return "In lessons and sample answers, no live interviewer";
}

const byoCaseFor = (t: Tool) => t.byoCase ?? "Not offered";

/** Key facts, one column per tool. Works for one tool (review) or several (head-to-head). */
export function AtAGlance({ tools }: { tools: Tool[] }) {
  const rows: { label: string; cell: (t: Tool) => ReactNode }[] = [
    { label: "What it is", cell: (t) => t.type },
    { label: "Made by", cell: (t) => t.madeBy ?? "—" },
    { label: "Founded", cell: (t) => t.founded ?? "—" },
    { label: "How you practise", cell: (t) => t.mode },
    { label: "Build your own interview (MCP)", cell: (t) => byoCaseFor(t) },
    { label: "Data and visuals mid-interview", cell: (t) => exhibitsFor(t) },
    { label: "Feedback", cell: (t) => t.feedback },
    { label: "Price", cell: (t) => t.priceFrom },
    { label: "Free option", cell: (t) => t.freeTier },
    { label: "Product sense and design", cell: (t) => yes(t.formats.productSense) },
    { label: "Metrics, root cause, A/B tests", cell: (t) => yes(t.formats.analytical) },
    { label: "Behavioral", cell: (t) => yes(t.formats.behavioral) },
    { label: "Google, Meta, Amazon loops", cell: (t) => yes(t.formats.companyLoops) },
    { label: "Best for", cell: (t) => t.bestFor },
  ];
  const single = tools.length === 1;
  return (
    <div className="overflow-x-auto rounded-3xl border-2 border-ink/10 bg-card">
      <table className={`w-full border-collapse text-left text-[15px] ${single ? "" : "min-w-[620px]"}`}>
        {!single && (
          <thead>
            <tr className="border-b-2 border-ink">
              <th scope="col" className="sticky left-0 z-10 bg-card p-4">
                <span className="sr-only">Criterion</span>
              </th>
              {tools.map((t) => (
                <th key={t.slug} scope="col" className={`p-4 align-bottom ${t.ours ? "bg-accent-soft/60" : ""}`}>
                  <span className="display block text-lg font-semibold">{t.name}</span>
                  {t.ours && <span className="mt-1 inline-block rounded-full bg-ink px-2 py-0.5 text-[11px] text-paper">Our product</span>}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-b border-ink/10 last:border-0">
              <th scope="row" className="sticky left-0 z-10 w-44 bg-card p-4 align-top text-sm font-semibold">
                {r.label}
              </th>
              {tools.map((t) => (
                <td key={t.slug} className={`p-4 align-top text-ink-soft ${t.ours && !single ? "bg-accent-soft/40" : ""}`}>
                  {r.cell(t)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function RubricGrid({ tools }: { tools: Tool[] }) {
  return (
    <div className="overflow-x-auto rounded-3xl border-2 border-ink/10 bg-card p-5 sm:p-6">
      <div className={`grid gap-y-4 ${tools.length > 1 ? "min-w-[560px]" : ""}`} style={{ gridTemplateColumns: `minmax(150px,1.1fr) repeat(${tools.length}, minmax(0,1fr))` }}>
        <span />
        {tools.map((t) => (
          <span key={t.slug} className="display text-base font-semibold">
            {tools.length > 1 ? t.name : "Our read"}
          </span>
        ))}
        {RUBRIC.map((r) => (
          <div key={r.key} className="contents">
            <span className="text-sm font-semibold">
              {r.label}
              <span className="block text-xs font-normal text-muted">{r.body}</span>
            </span>
            {tools.map((t) => (
              <span key={t.slug} className="flex flex-col justify-center gap-1.5 pr-4">
                <RatingPill rating={t.rubric[r.key]} />
                <span className="h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
                  <span className={`block h-full rounded-full bg-ink ${RATING_WIDTH[t.rubric[r.key]]}`} />
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProsCons({ tool }: { tool: Tool }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-3xl border-2 border-sage/50 bg-sage-soft/50 p-6">
        <h3 className="display text-xl font-semibold">What {tool.name} does well</h3>
        <ul className="mt-3 space-y-2.5">
          {tool.pros.map((p) => (
            <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
              <span aria-hidden className="mt-0.5 font-bold text-sage">+</span>
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-3xl border-2 border-accent/30 bg-accent-soft/40 p-6">
        <h3 className="display text-xl font-semibold">Where it falls short</h3>
        <ul className="mt-3 space-y-2.5">
          {tool.cons.map((c) => (
            <li key={c} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
              <span aria-hidden className="mt-0.5 font-bold text-accent-deep">−</span>
              {c}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function PricingTable({ tool, checked }: { tool: Tool; checked: string }) {
  return (
    <div className="rounded-3xl border-2 border-ink/10 bg-card p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="display text-xl font-semibold">{tool.name} pricing</h3>
        <span className="text-xs text-muted">Checked {checked}</span>
      </div>
      <table className="mt-4 w-full border-collapse text-[15px]">
        <tbody>
          {tool.pricing.map((p) => (
            <tr key={p.plan} className="border-b border-ink/10 last:border-0">
              <th scope="row" className="py-3 pr-4 text-left align-top font-semibold">
                {p.plan}
              </th>
              <td className="py-3 text-right align-top text-ink-soft">
                <span className="font-mono text-ink">{p.price}</span>
                {p.note && <span className="block text-xs text-muted">{p.note}</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {tool.pricingUrl && (
        <a href={tool.pricingUrl} rel="noopener nofollow" className="mt-4 inline-block text-sm text-ink-soft underline underline-offset-2 hover:text-ink">
          Current prices on {tool.name} ↗
        </a>
      )}
    </div>
  );
}

export function Sentiment({ tool }: { tool: Tool }) {
  if (!tool.sentiment.length) return null;
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {tool.sentiment.map((s) => (
        <li key={s.text} className="rounded-3xl border-2 border-ink/10 bg-card p-5">
          <p className="font-serif text-[17px] leading-relaxed text-ink">{s.text}</p>
          <a href={s.url} rel="noopener nofollow" className="mt-2 inline-block text-xs text-muted underline underline-offset-2 hover:text-ink">
            Source ↗
          </a>
        </li>
      ))}
    </ul>
  );
}

export function ToolCard({ tool, index = 0 }: { tool: Tool; index?: number }) {
  return (
    <Reveal delay={index * 0.05}>
      <Link
        href={`/compare/reviews/${tool.slug}`}
        className={`group flex h-full flex-col rounded-3xl border-2 bg-card p-5 transition hover:-translate-y-1 hover:border-ink ${tool.ours ? "border-accent" : "border-ink/10"}`}
      >
        <p className="font-mono text-[11px] tracking-wider text-muted uppercase">{tool.type}</p>
        <h3 className="display mt-1 text-xl font-semibold group-hover:text-accent-deep">{tool.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{tool.bestFor}</p>
        <p className="mt-auto pt-4 text-sm">
          <span className="font-mono text-ink">{tool.priceFrom}</span>
          {tool.ours && <span className="ml-2 rounded-full bg-ink px-2 py-0.5 text-[11px] text-paper">Our product</span>}
        </p>
      </Link>
    </Reveal>
  );
}

export function Sources({ tools }: { tools: Tool[] }) {
  const all = tools.flatMap((t) => t.sources.map((s) => ({ ...s, tool: t.name })));
  if (!all.length) return null;
  return (
    <ol className="list-decimal space-y-1.5 pl-5 text-sm text-ink-soft">
      {all.map((s) => (
        <li key={`${s.tool}-${s.url}`}>
          <a href={s.url} rel="noopener nofollow" className="underline underline-offset-2 hover:text-ink">
            {s.tool}: {s.label}
          </a>
        </li>
      ))}
    </ol>
  );
}

export function FaqList({ faq }: { faq: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-ink/10 rounded-3xl border-2 border-ink/10 bg-card">
      {faq.map((f) => (
        <details key={f.q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold">
            {f.q}
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink/15 transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-3 font-serif text-[17px] leading-relaxed text-ink-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Toc({ items }: { items: { id: string; label: string }[] }) {
  return (
    <nav aria-label="On this page" className="rounded-3xl border-2 border-ink/10 bg-card p-5">
      <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">On this page</p>
      <ol className="mt-3 space-y-1.5 text-sm">
        {items.map((i, n) => (
          <li key={i.id}>
            <a href={`#${i.id}`} className="flex gap-2 text-ink-soft hover:text-ink">
              <span className="font-mono text-xs text-muted">{String(n + 1).padStart(2, "0")}</span>
              {i.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Disclosure() {
  return (
    <p className="rounded-2xl border border-ink/10 bg-paper-deep/60 p-4 text-sm text-muted">
      Disclosure: this site is published by Tough Tongue AI, which makes one of the tools compared here and is marked
      &ldquo;Our product&rdquo;. Every tool is judged on the same rubric. Ratings are our read of each tool&rsquo;s features
      and public reviews. Read our{" "}
      <Link href="/editorial-policy" className="underline underline-offset-2">
        editorial policy
      </Link>{" "}
      or email a correction to support@toughtongueai.com.
    </p>
  );
}
