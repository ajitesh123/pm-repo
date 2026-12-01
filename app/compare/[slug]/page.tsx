import type { Metadata } from "next";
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
  Sources,
  Toc,
  ToolCard,
} from "@/components/compare/parts";
import { PracticeCTA } from "@/components/mdx/PracticeCTA";
import { Differentiators } from "@/components/differentiators/Differentiators";
import { Reveal } from "@/components/site/Reveal";
import { JsonLd, breadcrumbLd, faqLd } from "@/lib/jsonld";
import { COMPARISONS, checkedLabel, getComparison } from "@/lib/comparisons";
import { TOOLS, getTool } from "@/lib/tools";
import { absoluteUrl, site } from "@/lib/site";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return COMPARISONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getComparison(slug);
  if (!c) return {};
  return {
    title: { absolute: c.seoTitle ?? c.title },
    description: c.description,
    alternates: { canonical: `/compare/${c.slug}` },
    openGraph: { url: `/compare/${c.slug}`, title: c.title, description: c.description, type: "article" },
  };
}

export default async function ComparisonPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const c = getComparison(slug);
  if (!c) notFound();
  const tools = c.tools.map((s) => getTool(s)).filter((t): t is NonNullable<typeof t> => Boolean(t));
  const checked = checkedLabel(c.checked);
  const alternatives = TOOLS.filter((t) => !c.tools.includes(t.slug)).slice(0, 6);
  const related = COMPARISONS.filter((o) => o.slug !== c.slug && o.tools.some((t) => c.tools.includes(t))).slice(0, 3);

  const toc = [
    { id: "short-answer", label: "Short answer" },
    { id: "at-a-glance", label: "At a glance" },
    ...c.sections.map((s) => ({ id: s.id, label: s.heading })),
    { id: "features", label: "Features" },
    { id: "pricing", label: "Pricing" },
    { id: "pros-cons", label: "Pros and cons" },
    { id: "rubric", label: "Scored on our rubric" },
    { id: "how-to-choose", label: "How to choose" },
    { id: "alternatives", label: "Alternatives" },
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
            { name: c.shortTitle ?? c.title, path: `/compare/${c.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: c.title,
            description: c.description,
            dateModified: c.checked,
            mainEntityOfPage: absoluteUrl(`/compare/${c.slug}`),
            author: { "@type": "Person", name: "Ajitesh Abhishek" },
            publisher: { "@type": "Organization", name: site.publisher.name, url: site.publisher.url },
          },
          faqLd(c.faq),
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
          <p className="text-xs font-semibold tracking-[0.16em] text-accent-deep uppercase">{c.eyebrow}</p>
          <h1 className="display mt-3 text-[2.2rem] leading-[1.08] font-semibold text-balance sm:text-[3rem]">{c.title}</h1>
          <p className="mt-4 font-serif text-lg leading-relaxed text-ink-soft sm:text-xl">{c.description}</p>
          <p className="mt-4 text-sm text-muted">
            By Ajitesh Abhishek · Updated <time dateTime={c.checked}>{checked}</time> · {tools.length} tools compared
          </p>
        </Reveal>
      </header>

      <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div className="min-w-0 space-y-16">
          <section id="short-answer" className="scroll-mt-24">
            <Reveal>
              <div className="rounded-3xl border-2 border-ink bg-butter-soft p-6 shadow-[var(--shadow-pop)] sm:p-8">
                <p className="font-mono text-xs font-semibold tracking-wider text-accent-deep uppercase">Short answer</p>
                <p className="display mt-2 text-xl leading-snug font-semibold sm:text-2xl">{c.verdict}</p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {c.choose.map((ch) => {
                    const t = getTool(ch.tool);
                    return (
                      <li key={ch.tool + ch.when} className="rounded-2xl border-2 border-ink/10 bg-card p-4 text-[15px] leading-relaxed">
                        <span className="font-semibold">Choose {t?.name ?? ch.tool}</span>{" "}
                        <span className="text-ink-soft">{ch.when}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          </section>

          <section className="space-y-6">
            <SectionHeading id="at-a-glance" eyebrow="Side by side">
              At a glance
            </SectionHeading>
            <AtAGlance tools={tools} />
          </section>

          {c.sections.map((s) => (
            <section key={s.id} className="space-y-4">
              <SectionHeading id={s.id}>{s.heading}</SectionHeading>
              <div className="prose-pm max-w-[42rem]">
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}

          <section className="space-y-6">
            <SectionHeading id="features">Features compared</SectionHeading>
            <div className={`grid gap-4 ${tools.length > 1 ? "md:grid-cols-2" : ""}`}>
              {tools.map((t) => (
                <div key={t.slug} className={`rounded-3xl border-2 bg-card p-6 ${t.ours ? "border-accent" : "border-ink/10"}`}>
                  <h3 className="display text-xl font-semibold">{t.name}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{t.summary}</p>
                  <ul className="mt-4 space-y-2">
                    {t.features.map((f) => (
                      <li key={f} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                        <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/compare/reviews/${t.slug}`} className="mt-4 inline-block text-sm font-semibold underline decoration-accent decoration-2 underline-offset-4">
                    Full {t.name} review →
                  </Link>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <SectionHeading id="pricing">Pricing</SectionHeading>
            <div className={`grid gap-4 ${tools.length > 1 ? "md:grid-cols-2" : ""}`}>
              {tools.map((t) => (
                <PricingTable key={t.slug} tool={t} checked={checked} />
              ))}
            </div>
            <p className="text-sm text-muted">Prices change often. We list what each vendor showed on the date above; check their site before you buy.</p>
          </section>

          <section className="space-y-6">
            <SectionHeading id="pros-cons">Pros and cons</SectionHeading>
            {tools.map((t) => (
              <ProsCons key={t.slug} tool={t} />
            ))}
          </section>

          <section className="space-y-6">
            <SectionHeading id="rubric">Scored on our rubric</SectionHeading>
            <RubricGrid tools={tools} />
          </section>

          <Differentiators title="Three things only Tough Tongue AI does" table />

          <section className="space-y-4">
            <SectionHeading id="how-to-choose">How to choose</SectionHeading>
            <ol className="space-y-3">
              {c.howToChoose.map((h, i) => (
                <li key={h} className="flex gap-4 rounded-2xl border-2 border-ink/10 bg-card p-4 text-[15px] leading-relaxed text-ink-soft">
                  <span className="display grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink bg-butter text-sm font-semibold text-ink">{i + 1}</span>
                  {h}
                </li>
              ))}
            </ol>
            <div className="prose-pm max-w-[42rem]">
              <PracticeCTA campaign={`compare-${c.slug}`} to="collection" />
            </div>
          </section>

          <section className="space-y-6">
            <SectionHeading id="alternatives">Alternatives worth a look</SectionHeading>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {alternatives.map((t, i) => (
                <ToolCard key={t.slug} tool={t} index={i} />
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <SectionHeading id="faq">Frequently asked questions</SectionHeading>
            <FaqList faq={c.faq} />
          </section>

          <section className="space-y-4">
            <SectionHeading id="sources">Sources</SectionHeading>
            <Sources tools={tools} />
            <Disclosure />
          </section>

          {related.length > 0 && (
            <section className="space-y-4">
              <h2 className="display text-2xl font-semibold">Related comparisons</h2>
              <ul className="grid gap-3 sm:grid-cols-3">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/compare/${r.slug}`} className="block h-full rounded-2xl border-2 border-ink/10 bg-card p-4 font-semibold hover:border-ink">
                      {r.shortTitle ?? r.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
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
