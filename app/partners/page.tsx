import type { Metadata } from "next";
import Link from "next/link";
import { ClubCrest } from "@/components/partners/ClubCrest";
import { CtaButton } from "@/components/site/CtaButton";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { JsonLd, breadcrumbLd, itemListLd } from "@/lib/jsonld";
import { CLUB_PARTNERS, PRACTICE_PARTNER } from "@/lib/partners";
import { practiceLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Partners: MBA Programs, Schools and Practice Partner",
  description:
    "The MBA programs, schools and product clubs we work with on PM recruiting. Students get PM mock rounds and AI practice between live sessions.",
  alternates: { canonical: "/partners" },
  openGraph: { url: "/partners" },
};

const STEPS = [
  { n: "1", title: "Say hello", body: "Email us from your school or club address with your PM recruiting calendar." },
  { n: "2", title: "We build your page", body: "A program page, a students' practice link and mock rounds for the companies you recruit for, usually within a week." },
  { n: "3", title: "Members practise", body: "Students run full PM rounds between live sessions. You see new rounds first and help shape them." },
];

export default function PartnersPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-14">
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Partners", path: "/partners" },
          ]),
          itemListLd(
            "MBA program and school partners",
            CLUB_PARTNERS.map((p) => ({ name: p.name, path: `/partners/${p.slug}` })),
          ),
        ]}
      />
      <PageHeader eyebrow="Partners" title="Built with the MBA programs, schools and clubs that train future PMs.">
        <p>
          Schools bring the cohort and the recruiting calendar. We bring worked answers, comparisons and an AI PM
          interviewer students can use at 2am. Every partner gets its own page.
        </p>
      </PageHeader>

      <section aria-labelledby="clubs" className="mt-16">
        <h2 id="clubs" className="sr-only">
          MBA programs and schools
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CLUB_PARTNERS.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <Link
                href={`/partners/${p.slug}`}
                className="group flex h-full flex-col rounded-3xl border-2 border-ink/10 bg-card p-6 shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:border-ink"
              >
                <div className="graph-paper flex h-36 items-center justify-center rounded-2xl border border-ink/10 bg-paper">
                  <ClubCrest partner={p} delay={i * 0.12} className="h-28 w-28 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105" />
                </div>
                <p className="mt-5 font-mono text-[11px] tracking-wider text-muted uppercase">
                  {p.role} · {p.region}
                </p>
                <h3 className="display mt-1 text-2xl font-semibold">{p.name}</h3>
                <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-ink-soft">{p.summary}</p>
                <span className="mt-auto pt-5 font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4">
                  Partner page →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="practice-partner" className="mt-20">
        <Reveal>
          <div className="grid items-center gap-8 rounded-[32px] border-2 border-ink bg-ink p-8 text-paper md:grid-cols-[auto_1fr] md:p-12">
            <ClubCrest partner={PRACTICE_PARTNER} className="mx-auto h-32 w-32" />
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-butter uppercase">Practice partner</p>
              <h2 id="practice-partner" className="display mt-2 text-3xl font-semibold sm:text-4xl">
                {PRACTICE_PARTNER.name}
              </h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-paper/80">{PRACTICE_PARTNER.summary}</p>
              <p className="mt-3 max-w-2xl text-sm text-paper/60">
                This site is published by Tough Tongue AI. It is scored on the same rubric as every other tool in our{" "}
                <Link href="/compare" className="underline underline-offset-2 hover:text-butter">
                  comparisons
                </Link>
                .
              </p>
              <div className="mt-6">
                <CtaButton href={practiceLink("partners", "practice-partner")}>Try a free mock interview</CtaButton>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="join" className="mt-20">
        <Reveal>
          <h2 id="join" className="display text-center text-3xl font-semibold sm:text-4xl">
            Run an MBA program or product club? Join in three steps.
          </h2>
        </Reveal>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} as="li" delay={i * 0.08}>
              <div className="h-full rounded-3xl border-2 border-ink/10 bg-card p-6">
                <span className="display grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-butter text-lg font-semibold">
                  {s.n}
                </span>
                <h3 className="display mt-4 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <p className="mt-8 text-center">
          <a
            href="mailto:partners@toughtongueai.com?subject=PM%20prep%20partnership"
            className="font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4"
          >
            partners@toughtongueai.com
          </a>
        </p>
      </section>
    </div>
  );
}
