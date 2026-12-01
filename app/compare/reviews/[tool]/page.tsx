import type { Metadata } from "next";
import { Differentiators } from "@/components/differentiators/Differentiators";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AtAGlance,
  Disclosure,
  FaqList,
  PricingTable,
  ProsCons,
  RubricGrid,
  SectionHeading,
  Sentiment,
  Sources,
  Toc,
  ToolCard,
} from "@/components/compare/parts";
import { PracticeCTA } from "@/components/mdx/PracticeCTA";
import { Reveal } from "@/components/site/Reveal";
import { JsonLd, breadcrumbLd, faqLd } from "@/lib/jsonld";
import { CHECKED, checkedLabel, comparisonsFor } from "@/lib/comparisons";
import { TOOLS, alternativesFor, getTool, reviewFaq } from "@/lib/tools";
import { absoluteUrl, site } from "@/lib/site";

type Params = { tool: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return TOOLS.map((t) => ({ tool: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { tool } = await params;
  const t = getTool(tool);
  if (!t) return {};
  const title = `${t.name} Review (2026): Features, Pricing, Pros & Cons`;
  const description = `${t.name} review for PM interview prep: what it is, features, current pricing, pros and cons, what users say, and the best ${t.name} alternatives.`;
  return {
    title: { absolute: title.length > 60 ? `${t.name} Review (2026): Pricing, Pros & Cons` : title },
    description,
    alternates: { canonical: `/compare/reviews/${t.slug}` },
    openGraph: { url: `/compare/reviews/${t.slug}`, title, description, type: "article" },
  };
}

export default async function ReviewPage({ params }: { params: Promise<Params> }) {
  const { tool } = await params;
  const t = getTool(tool);
  if (!t) notFound();
  const checked = checkedLabel(CHECKED);
  const alternatives = alternativesFor(t);
  const headToHeads = comparisonsFor(t.slug);
  const faq = reviewFaq(t);

  const toc = [
    { id: "verdict", label: "Verdict" },
    { id: "at-a-glance", label: "At a glance" },
    { id: "features", label: "Features" },
    { id: "pricing", label: "Pricing" },
    { id: "pros-cons", label: "Pros and cons" },
    { id: "rubric", label: "Scored on our rubric" },
    ...(t.sentiment.length ? [{ id: "what-users-say", label: "What users say" }] : []),
    { id: "who", label: "Who it's for" },
    { id: "alternatives", label: `${t.name} alternatives` },
    { id: "faq", label: "FAQ" },
    { id: "sources", label: "Sources" },
  ];

  return (
    <article className="mx-auto max-w-6xl px-5 pt-10">
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Compare", path: "/compare" },
            { name: `${t.name} review`, path: `/compare/reviews/${t.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Review",
            name: `${t.name} review`,
            reviewBody: t.summary,
            dateModified: CHECKED,
            url: absoluteUrl(`/compare/reviews/${t.slug}`),
            author: { "@type": "Person", name: "Ajitesh Abhishek" },
            publisher: { "@type": "Organization", name: site.publisher.name, url: site.publisher.url },
            itemReviewed: { "@type": "Product", name: t.name, url: t.url, category: t.type },
          },
          faqLd(faq),
        ]}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
        <Link href="/" className="hover:text-ink">
          Home
        </Link>
        <span className="mx-2 text-ink/30">/</span>
        <Link href="/compare" className="hover:text-ink">
          Compare
        </Link>
      </nav>

      <header className="mt-6 max-w-3xl">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.16em] text-accent-deep uppercase">
            Review · {t.type}
            {t.ours && " · Our product"}
          </p>
          <h1 className="display mt-3 text-[2.2rem] leading-[1.08] font-semibold text-balance sm:text-[3rem]">
            {t.name} review: is it worth it for PM interview prep?
          </h1>
          <p className="mt-4 font-serif text-lg leading-relaxed text-ink-soft sm:text-xl">{t.summary}</p>
          <p className="mt-4 text-sm text-muted">
            By Ajitesh Abhishek · Updated <time dateTime={CHECKED}>{checked}</time> ·{" "}
            <a href={t.url} rel="noopener nofollow" className="underline underline-offset-2 hover:text-ink">
              {t.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")} ↗
            </a>
          </p>
        </Reveal>
      </header>

      <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div className="min-w-0 space-y-16">
          <section id="verdict" className="scroll-mt-24">
            <Reveal>
              <div className="rounded-3xl border-2 border-ink bg-butter-soft p-6 shadow-[var(--shadow-pop)] sm:p-8">
                <p className="font-mono text-xs font-semibold tracking-wider text-accent-deep uppercase">Verdict</p>
                <p className="display mt-2 text-xl leading-snug font-semibold sm:text-2xl">Best for: {t.bestFor}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
                  <span className="font-semibold text-ink">Skip it if:</span> {t.skipIf}
                </p>
              </div>
            </Reveal>
          </section>

          <section className="space-y-6">
            <SectionHeading id="at-a-glance">{t.name} at a glance</SectionHeading>
            <AtAGlance tools={[t]} />
          </section>

          <section className="space-y-4">
            <SectionHeading id="features">What you get</SectionHeading>
            <ul className="grid gap-3 sm:grid-cols-2">
              {t.features.map((f) => (
                <li key={f} className="flex gap-3 rounded-2xl border-2 border-ink/10 bg-card p-4 text-[15px] leading-relaxed text-ink-soft">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {f}
                </li>
              ))}
            </ul>
            {t.claims && t.claims.length > 0 && (
              <p className="text-sm text-muted">Vendor claims: {t.claims.join(" · ")}</p>
            )}
          </section>

          <section className="space-y-4">
            <SectionHeading id="pricing">{t.name} pricing</SectionHeading>
            <PricingTable tool={t} checked={checked} />
          </section>

          <section className="space-y-6">
            <SectionHeading id="pros-cons">Pros and cons</SectionHeading>
            <ProsCons tool={t} />
          </section>

          <section className="space-y-6">
            <SectionHeading id="rubric">Scored on our rubric</SectionHeading>
            <RubricGrid tools={[t]} />
          </section>

          <Differentiators
            title={t.ours ? "Three things only Tough Tongue AI does" : `Compared with ${t.name}: three things only Tough Tongue AI does`}
            table
          />

          {t.sentiment.length > 0 && (
            <section className="space-y-6">
              <SectionHeading id="what-users-say">What users say</SectionHeading>
              <Sentiment tool={t} />
            </section>
          )}

          <section className="space-y-4">
            <SectionHeading id="who">Who {t.name} is for</SectionHeading>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border-2 border-ink/10 bg-card p-6">
                <h3 className="display text-lg font-semibold">Use it if</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{t.bestFor}</p>
              </div>
              <div className="rounded-3xl border-2 border-ink/10 bg-card p-6">
                <h3 className="display text-lg font-semibold">Skip it if</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{t.skipIf}</p>
              </div>
            </div>
            <div className="prose-pm max-w-[42rem]">
              <PracticeCTA campaign={`review-${t.slug}`} to="collection" />
            </div>
          </section>

          <section className="space-y-6">
            <SectionHeading id="alternatives">{t.name} alternatives</SectionHeading>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {alternatives.map((a, i) => (
                <ToolCard key={a.slug} tool={a} index={i} />
              ))}
            </div>
            {headToHeads.length > 0 && (
              <ul className="flex flex-wrap gap-2">
                {headToHeads.map((h) => (
                  <li key={h.slug}>
                    <Link href={`/compare/${h.slug}`} className="inline-block rounded-full border-2 border-ink/15 bg-card px-4 py-2 text-sm font-semibold hover:border-ink">
                      {h.shortTitle ?? h.title} →
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="space-y-6">
            <SectionHeading id="faq">Frequently asked questions</SectionHeading>
            <FaqList faq={faq} />
          </section>

          <section className="space-y-4">
            <SectionHeading id="sources">Sources</SectionHeading>
            <Sources tools={[t]} />
            <Disclosure />
          </section>
        </div>
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <Toc items={toc} />
          </div>
        </aside>
      </div>
    </article>
  );
}
