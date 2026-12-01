import type { Metadata } from "next";
import Link from "next/link";
import { Disclosure, RatingPill } from "@/components/compare/parts";
import { PageHeader } from "@/components/site/PageHeader";
import { Differentiators } from "@/components/differentiators/Differentiators";
import { Reveal } from "@/components/site/Reveal";
import { JsonLd, breadcrumbLd, itemListLd } from "@/lib/jsonld";
import { CHECKED, COMPARISONS, RUBRIC, checkedLabel } from "@/lib/comparisons";
import { CATEGORY_LABELS, TOOLS } from "@/lib/tools";

export const metadata: Metadata = {
  title: { absolute: "PM Interview Prep Tools Compared (2026): Exponent, HelloPM & More" },
  description: `Every major PM interview prep tool, from Exponent and HelloPM to coaches and AI interviewers, reviewed on one rubric: ${TOOLS.length} tools, head-to-head comparisons, current pricing, pros and cons, and who each one suits.`,
  alternates: { canonical: "/compare" },
  openGraph: { url: "/compare" },
};

export default function CompareIndex() {
  const categories = Object.entries(CATEGORY_LABELS)
    .map(([key, label]) => ({ key, label, tools: TOOLS.filter((t) => t.category === key) }))
    .filter((c) => c.tools.length);

  return (
    <div className="mx-auto max-w-6xl px-5 pt-14">
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Compare", path: "/compare" },
          ]),
          itemListLd(
            "PM interview prep tool reviews",
            TOOLS.map((t) => ({ name: `${t.name} review`, path: `/compare/reviews/${t.slug}` })),
          ),
        ]}
      />
      <PageHeader eyebrow="Compare" title="PM interview prep tools, compared honestly.">
        <p>
          {TOOLS.length} tools, one rubric, current prices. Most comparison pages are written by a vendor that ranks itself
          first. We publish one too, so every tool, ours included, is scored the same way and every page is dated.
        </p>
      </PageHeader>
      <p className="mt-4 text-center text-sm text-muted">Updated {checkedLabel(CHECKED)}</p>

      <section aria-labelledby="head-to-head" className="mt-14">
        <Reveal>
          <h2 id="head-to-head" className="display text-3xl font-semibold sm:text-4xl">
            Head-to-head comparisons
          </h2>
        </Reveal>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COMPARISONS.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.05}>
              <Link
                href={`/compare/${c.slug}`}
                className="group flex h-full flex-col rounded-3xl border-2 border-ink/10 bg-card p-6 shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:border-ink"
              >
                <div className="flex -space-x-2">
                  {c.tools.map((slug) => {
                    const t = TOOLS.find((x) => x.slug === slug);
                    if (!t) return null;
                    return (
                      <span
                        key={slug}
                        title={t.name}
                        className={`grid h-11 w-11 place-items-center rounded-full border-2 border-ink font-mono text-[11px] font-semibold transition-transform duration-300 group-hover:-translate-y-1 ${
                          t.ours ? "bg-accent text-white" : "bg-paper text-ink"
                        }`}
                      >
                        {t.name
                          .replace(/[^A-Za-z ]/g, "")
                          .split(/\s+/)
                          .map((w) => w[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()}
                      </span>
                    );
                  })}
                </div>
                <p className="mt-5 text-xs font-semibold tracking-[0.14em] text-accent-deep uppercase">{c.eyebrow}</p>
                <h3 className="display mt-1 text-xl leading-snug font-semibold">{c.shortTitle ?? c.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{c.description}</p>
                <span className="mt-auto pt-5 font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4">
                  Read the comparison →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="mt-20">
        <Differentiators title="Three things you won't find in the other PM prep tools" table />
      </div>

      <section aria-labelledby="directory" className="mt-20">
        <Reveal>
          <h2 id="directory" className="display text-3xl font-semibold sm:text-4xl">
            Every tool at a glance
          </h2>
          <p className="mt-3 max-w-2xl text-ink-soft">
            Grouped by what they do. Most offer-holders combine three: one way to learn the method, one source of questions,
            and one way to run full mock interviews out loud. New to all this? Start with our{" "}
            <Link href="/blog/pm-interview-prep-tools" className="underline decoration-accent decoration-2 underline-offset-4">
              guide to prep tools and an 8-week plan
            </Link>
            .
          </p>
        </Reveal>
        <div className="mt-8 space-y-10">
          {categories.map((cat) => (
            <div key={cat.key}>
              <h3 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">{cat.label}</h3>
              <div className="mt-3 overflow-x-auto rounded-3xl border-2 border-ink/10 bg-card">
                <table className="w-full min-w-[900px] border-collapse text-left text-[15px]">
                  <thead>
                    <tr className="border-b-2 border-ink/80 text-xs tracking-wider text-muted uppercase">
                      <th scope="col" className="p-4 font-semibold">Tool</th>
                      <th scope="col" className="p-4 font-semibold">Best for</th>
                      <th scope="col" className="p-4 font-semibold">Price</th>
                      <th scope="col" className="p-4 font-semibold">Realism</th>
                      <th scope="col" className="p-4 font-semibold">Feedback</th>
                      <th scope="col" className="p-4 font-semibold">Own interview (MCP)</th>
                      <th scope="col" className="p-4 font-semibold">Exhibits</th>
                      <th scope="col" className="relative p-4 font-semibold">
                        <span className="sr-only">Review</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {cat.tools.map((t) => (
                      <tr key={t.slug} className={`border-b border-ink/10 last:border-0 ${t.ours ? "bg-accent-soft/40" : ""}`}>
                        <th scope="row" className="p-4 align-top">
                          <span className="display block text-lg font-semibold">{t.name}</span>
                          <span className="text-xs font-normal text-muted">{t.type}</span>
                          {t.ours && <span className="ml-1 rounded-full bg-ink px-2 py-0.5 text-[11px] font-normal text-paper">Our product</span>}
                        </th>
                        <td className="max-w-xs p-4 align-top text-ink-soft">{t.bestFor}</td>
                        <td className="p-4 align-top font-mono text-sm">{t.priceFrom}</td>
                        <td className="p-4 align-top">
                          <RatingPill rating={t.rubric.realism} />
                        </td>
                        <td className="p-4 align-top">
                          <RatingPill rating={t.rubric.feedback} />
                        </td>
                        <td className="p-4 align-top font-mono text-sm">{t.byoCase ? "✓ Yes" : "—"}</td>
                        <td className="p-4 align-top font-mono text-sm">
                          {t.ours ? "✓ Live, updated as you talk" : t.exhibits ? "Limited" : "—"}
                        </td>
                        <td className="p-4 text-right align-top">
                          <Link href={`/compare/reviews/${t.slug}`} className="font-semibold whitespace-nowrap underline decoration-accent decoration-2 underline-offset-4">
                            Review →
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="rubric" className="mt-20 rounded-[32px] bg-ink px-6 py-12 text-paper md:px-12">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.16em] text-butter uppercase">How we compare</p>
          <h2 id="rubric" className="display mt-2 text-3xl font-semibold sm:text-4xl">
            One rubric, five questions.
          </h2>
          <p className="mt-3 max-w-2xl text-paper/70">
            Each tool is rated Strong, Mixed or Limited on each question, from its published features, its pricing page and
            what users report in public reviews. Every page lists its sources.
          </p>
        </Reveal>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {RUBRIC.map((r, i) => (
            <Reveal key={r.key} as="li" delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-paper/15 p-5">
                <span className="font-mono text-xs text-butter">0{i + 1}</span>
                <h3 className="display mt-1 text-lg font-semibold">{r.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/70">{r.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <div className="mt-10">
        <Disclosure />
      </div>
    </div>
  );
}
