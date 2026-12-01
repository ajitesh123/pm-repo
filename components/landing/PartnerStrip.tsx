import Link from "next/link";
import { ClubCrest } from "@/components/partners/ClubCrest";
import { Reveal } from "@/components/site/Reveal";
import { ALL_PARTNERS } from "@/lib/partners";

export function PartnerStrip() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16" aria-labelledby="partners-strip">
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-accent-deep uppercase">Partners</p>
          <h2 id="partners-strip" className="display mt-3 max-w-xl text-4xl font-semibold sm:text-5xl">
            MBA programs and schools we work with.
          </h2>
        </div>
        <Link href="/partners" className="font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4">
          All partners →
        </Link>
      </Reveal>
      <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {ALL_PARTNERS.map((p, i) => (
          <li key={p.slug}>
            <Reveal delay={i * 0.06} className="h-full">
              <Link
                href={p.kind === "practice" ? "/partners#practice-partner" : `/partners/${p.slug}`}
                className="group flex h-full flex-col items-center rounded-3xl border-2 border-ink/10 bg-card px-4 py-6 text-center transition hover:-translate-y-1 hover:border-ink"
              >
                <ClubCrest partner={p} delay={i * 0.15} className="h-20 w-20 transition-transform duration-300 group-hover:-rotate-3" />
                <span className="display mt-3 text-[17px] leading-tight font-semibold">{p.name}</span>
                <span className="mt-1 text-xs text-muted">{p.kind === "practice" ? "Practice partner" : p.region}</span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
