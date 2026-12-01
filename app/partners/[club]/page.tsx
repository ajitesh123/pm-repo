import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClubCrest } from "@/components/partners/ClubCrest";
import { CtaButton } from "@/components/site/CtaButton";
import { Reveal } from "@/components/site/Reveal";
import { JsonLd, breadcrumbLd } from "@/lib/jsonld";
import { CLUB_PARTNERS, getPartner } from "@/lib/partners";
import { collectionLink } from "@/lib/site";

type Params = { club: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return CLUB_PARTNERS.map((p) => ({ club: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { club } = await params;
  const p = getPartner(club);
  if (!p) return {};
  return {
    title: `${p.name}: PM Interview Practice for Members`,
    description: `${p.name} members get branded PM mock interviews, worked answers and AI PM interview practice between live sessions.`,
    alternates: { canonical: `/partners/${p.slug}` },
    openGraph: { url: `/partners/${p.slug}` },
  };
}

export default async function PartnerPage({ params }: { params: Promise<Params> }) {
  const { club } = await params;
  const p = getPartner(club);
  if (!p) notFound();
  const campaign = `partner-${p.slug}`;

  return (
    <div className="mx-auto max-w-5xl px-5 pt-10">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Partners", path: "/partners" },
          { name: p.name, path: `/partners/${p.slug}` },
        ])}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
        <Link href="/partners" className="hover:text-ink">
          ← All partners
        </Link>
      </nav>

      <header className="mt-8 grid items-center gap-8 md:grid-cols-[auto_1fr]">
        <Reveal>
          <div className="graph-paper mx-auto grid h-44 w-44 place-items-center rounded-[28px] border-2 border-ink bg-card shadow-[var(--shadow-pop)]">
            <ClubCrest partner={p} className="h-32 w-32" />
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="font-mono text-xs tracking-wider text-muted uppercase">
            {p.role} · {p.region}
          </p>
          <h1 className="display mt-2 text-[2.3rem] leading-[1.06] font-semibold sm:text-[3rem]">{p.name}</h1>
          <p className="mt-4 max-w-2xl font-serif text-lg leading-relaxed text-ink-soft sm:text-xl">{p.summary}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <CtaButton href={collectionLink(campaign, "hero")}>Practise as a member</CtaButton>
            <CtaButton href="/blog" variant="ghost">
              Worked answers
            </CtaButton>
          </div>
        </Reveal>
      </header>

      <section className="mt-16 grid gap-5 md:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-3xl border-2 border-ink/10 bg-card p-7">
            <h2 className="display text-2xl font-semibold">What students get</h2>
            <ul className="mt-4 space-y-3">
              {p.perks.map((perk) => (
                <li key={perk} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                  <span aria-hidden className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-accent" />
                  {perk}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="h-full rounded-3xl border-2 border-ink/10 bg-sage-soft/60 p-7">
            <h2 className="display text-2xl font-semibold">What the partner gives back</h2>
            <ul className="mt-4 space-y-3">
              {p.asks.map((ask) => (
                <li key={ask} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                  <span aria-hidden className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-sage" />
                  {ask}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {p.extra && (
        <section className="mt-12">
          <Reveal>
            <div className="rounded-3xl border-2 border-ink bg-butter-soft p-7 md:p-10">
              <h2 className="display text-2xl font-semibold sm:text-3xl">{p.extra.title}</h2>
              <ol className="mt-5 space-y-3">
                {p.extra.points.map((pt, i) => (
                  <li key={pt} className="flex gap-4 text-[15px] leading-relaxed text-ink-soft">
                    <span className="font-mono text-sm font-semibold text-accent-deep">0{i + 1}</span>
                    {pt}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </section>
      )}

      <p className="mt-12 text-sm text-muted">
        Partner names are shown with permission. School names and marks belong to their owners; this site is
        not affiliated with the universities.
      </p>
    </div>
  );
}
