import { Reveal } from "@/components/site/Reveal";
import { collectionLink, diagnosticLink, practiceLink } from "@/lib/site";

/** Where to start, by where you are in prep. Mirrors the course on Tough Tongue AI. */
export function PrepPath() {
  const steps = [
    {
      n: "01",
      when: "Not sure where you stand",
      title: "Run the Diagnostic",
      body: "20 minutes: design a product, say how you'd measure it, tell one short story. The report scores five PM signals and picks your first lessons.",
      cta: "Start the Diagnostic",
      href: diagnosticLink("landing", "path-diagnostic"),
    },
    {
      n: "02",
      when: "Learning the question types",
      title: "Take a coach lesson",
      body: "Coach Maya works one example on a live board, you drive a second, then a six-minute timed drill. One lesson per question type.",
      cta: "Open the lessons",
      href: collectionLink("landing", "path-lessons"),
    },
    {
      n: "03",
      when: "Ready for full rounds",
      title: "Run a mock round",
      body: "17 rounds of about 30 minutes, each with a curveball, a trade-off call and a written report. Redo the ones that scored lowest.",
      cta: "Browse the rounds",
      href: collectionLink("landing", "path-rounds"),
    },
    {
      n: "04",
      when: "Interview date set",
      title: "Rehearse the loop",
      body: "Google, Meta, Amazon and AI lab-style rooms, then the Full Loop: four interviewers in one sitting.",
      cta: "Run the Full Loop",
      href: practiceLink("landing", "path-loop", "6ae78586622e61dd05f1b261"),
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-5 py-16" aria-labelledby="prep-path">
      <Reveal>
        <p className="text-xs font-semibold tracking-[0.16em] text-accent-deep uppercase">Where to start</p>
        <h2 id="prep-path" className="display mt-3 max-w-3xl text-4xl font-semibold sm:text-5xl">
          Learn, practise, get feedback. Start from where you are.
        </h2>
      </Reveal>
      <ol className="relative mt-10 grid gap-5 md:grid-cols-4">
        <svg
          viewBox="0 0 1000 40"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-7 right-[8%] left-[8%] hidden h-8 md:block"
          aria-hidden
        >
          <path d="M0 22 C 160 4, 300 36, 500 18 S 840 6, 1000 22" fill="none" stroke="#5b5bd6" strokeWidth="2.5" strokeDasharray="6 9" strokeLinecap="round" />
        </svg>
        {steps.map((s, i) => (
          <li key={s.n} className="relative">
            <Reveal delay={i * 0.08} className="h-full">
              <a
                href={s.href}
                className="group flex h-full flex-col rounded-3xl border-2 border-ink/10 bg-card p-5 shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:border-ink"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full border-2 border-ink bg-butter font-mono text-sm font-semibold">
                  {s.n}
                </span>
                <p className="mt-4 text-xs font-semibold tracking-[0.12em] text-muted uppercase">{s.when}</p>
                <h3 className="display mt-1 text-2xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">{s.body}</p>
                <span className="mt-auto pt-4 text-sm font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4">
                  {s.cta} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </span>
              </a>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
