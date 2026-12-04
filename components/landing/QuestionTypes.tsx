import Link from "next/link";
import { Reveal } from "@/components/site/Reveal";
import { practiceLink } from "@/lib/site";

/** The eight PM question families, each with a live round on Tough Tongue AI. */
export const TYPES = [
  {
    name: "Product sense",
    example: "Design a product for group travel.",
    checks: "One user and one pain before features, solutions that really differ, deliberate scope cuts.",
    run: "6ae784f8e530882fff00f165",
    tone: "bg-ink text-paper",
  },
  {
    name: "Metrics",
    example: "How would you measure a redesigned notification bell?",
    checks: "A north star tied to the goal, input metrics you can move, and a guardrail.",
    run: "6ae785f4e530882fff00f189",
    tone: "bg-accent text-white",
  },
  {
    name: "Root cause",
    example: "Weekly feed impressions are down 8%. Why?",
    checks: "The order of your cuts, and proof that the cause explains the whole drop.",
    run: "6ae785cf15fb46c3b6c09287",
    tone: "bg-accent text-white",
  },
  {
    name: "A/B tests",
    example: "What test would you run before launching a new payment option?",
    checks: "Randomization unit, test length, and reading past the headline number.",
    run: "6ae7861d622e61dd05f1b26d",
    tone: "bg-accent text-white",
  },
  {
    name: "Strategy & pricing",
    example: "Should Google enter online grocery?",
    checks: "The goal, the forces, a call you can stage, and a number you can defend.",
    run: "6ae784e0e530882fff00f15d",
    tone: "bg-sage text-white",
  },
  {
    name: "Estimation",
    example: "How much does the Play Store make in a year?",
    checks: "A spoken structure, a number with a range, and the assumption that moves it most.",
    run: "6ae70752622e61dd05f19728",
    tone: "bg-sage text-white",
  },
  {
    name: "Technical & AI",
    example: "Design a push notification system for a delivery app.",
    checks: "Explaining a system plainly, knowing what to ask engineers, judging an AI feature.",
    run: "6ae7840115fb46c3b6c09262",
    tone: "bg-butter text-ink",
  },
  {
    name: "Behavioral",
    example: "Tell me about a time you disagreed on a product call.",
    checks: "One real story held six or seven layers deep, with your own role clear.",
    run: "6ae78455622e61dd05f1b235",
    tone: "bg-butter text-ink",
  },
];

export function QuestionTypes() {
  return (
    <section id="question-types" className="mx-auto max-w-6xl px-5 py-16">
      <Reveal>
        <p className="text-xs font-semibold tracking-[0.16em] text-accent-deep uppercase">Know the loop</p>
        <h2 className="display mt-3 max-w-3xl text-4xl font-semibold sm:text-5xl">
          Eight question types, and what each one checks.
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-ink-soft">
          Running every type once teaches less than running your weakest one twice. Find the signal you lose points on,
          learn that type, then put it in full rounds.
        </p>
        <Link
          href="/pm-interview-questions"
          className="mt-5 inline-block font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4"
        >
          Browse the question bank →
        </Link>
      </Reveal>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {TYPES.map((t, i) => (
          <Reveal key={t.name} delay={(i % 4) * 0.06}>
            <article className="group flex h-full flex-col rounded-3xl border-2 border-ink/10 bg-card p-5 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-ink">
              <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${t.tone}`}>{t.name}</span>
              <p className="display mt-4 text-[19px] leading-snug font-semibold">“{t.example}”</p>
              <p className="mt-3 text-[14px] leading-relaxed text-ink-soft">
                <span className="font-semibold text-ink">Checks: </span>
                {t.checks}
              </p>
              <a
                href={practiceLink("landing", `type-${t.name.toLowerCase().replace(/[^a-z]+/g, "-")}`, t.run)}
                className="mt-auto pt-4 text-sm font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4"
              >
                Run this round <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
