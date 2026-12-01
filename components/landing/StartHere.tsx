"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useMascotMotion } from "@/components/mascot/MascotMotion";

/** True while the card is on screen, motion is allowed and the shared pause is off. */
function useLive(ref: React.RefObject<Element | null>) {
  const inView = useInView(ref, { margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const { paused } = useMascotMotion();
  return inView && !reduce && !paused;
}

const loop = (duration: number, delay = 0) => ({ duration, delay, repeat: Infinity, repeatDelay: 1.6, ease: "easeInOut" as const });

/** Guides: three question-type tabs, the active one slides across. */
function GuidesMotion({ live }: { live: boolean }) {
  const types = ["Design", "Metrics", "Strategy"];
  return (
    <div className="relative w-full max-w-[240px]">
      <div className="relative grid grid-cols-3 rounded-full border-2 border-ink bg-card p-1 font-mono text-[11px]">
        <motion.span
          className="absolute inset-y-1 left-1 w-[calc((100%-8px)/3)] rounded-full bg-ink"
          animate={live ? { x: ["0%", "100%", "200%", "200%", "0%"] } : { x: "0%" }}
          transition={live ? { duration: 5, times: [0, 0.25, 0.5, 0.8, 1], repeat: Infinity, ease: "easeInOut" } : undefined}
        />
        {types.map((f) => (
          <span key={f} className="relative z-10 py-1 text-center mix-blend-difference text-paper">
            {f}
          </span>
        ))}
      </div>
      <div className="mt-3 space-y-1.5">
        {[88, 64, 76].map((w, i) => (
          <motion.span
            key={i}
            className="block h-2 rounded-full bg-ink/15"
            style={{ width: `${w}%`, originX: 0 }}
            animate={live ? { scaleX: [0.3, 1, 1, 0.3] } : { scaleX: 1 }}
            transition={live ? loop(5, i * 0.15) : undefined}
          />
        ))}
      </div>
    </div>
  );
}

/** Worked answers: a metric tree draws itself, then the guardrail lights up. */
function TreeMotion({ live }: { live: boolean }) {
  const branch = (d: string, i: number) => (
    <motion.path
      key={d}
      d={d}
      fill="none"
      stroke="#14213d"
      strokeWidth="2"
      strokeLinecap="round"
      initial={false}
      animate={live ? { pathLength: [0, 1, 1, 0] } : { pathLength: 1 }}
      transition={live ? { duration: 5, times: [0, 0.3, 0.85, 1], delay: i * 0.12, repeat: Infinity, repeatDelay: 0.6 } : undefined}
    />
  );
  return (
    <svg viewBox="0 0 220 90" className="h-full w-full max-w-[240px]" aria-hidden>
      <rect x="2" y="34" width="60" height="22" rx="6" fill="#fffcf5" stroke="#14213d" strokeWidth="2" />
      <text x="32" y="49" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-jetbrains)" fill="#14213d">
        North star
      </text>
      {branch("M62 45 C 80 45 80 18 98 18", 0)}
      {branch("M62 45 C 80 45 80 72 98 72", 1)}
      <rect x="98" y="8" width="60" height="20" rx="6" fill="#fffcf5" stroke="#14213d" strokeWidth="2" />
      <text x="128" y="22" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-jetbrains)" fill="#14213d">
        Inputs
      </text>
      <motion.rect
        x="98"
        y="62"
        width="60"
        height="20"
        rx="6"
        stroke="#14213d"
        strokeWidth="2"
        animate={live ? { fill: ["#fffcf5", "#fffcf5", "#5b5bd6", "#5b5bd6", "#fffcf5"] } : { fill: "#5b5bd6" }}
        transition={live ? { duration: 5.6, times: [0, 0.45, 0.55, 0.85, 1], repeat: Infinity } : undefined}
      />
      <text x="128" y="76" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-jetbrains)" fill="#14213d">
        Guardrail
      </text>
      {branch("M158 18 L 180 8", 2)}
      {branch("M158 18 L 180 30", 3)}
      <circle cx="188" cy="7" r="5" fill="#f2c94c" stroke="#14213d" strokeWidth="1.5" />
      <circle cx="188" cy="31" r="5" fill="#f2c94c" stroke="#14213d" strokeWidth="1.5" />
    </svg>
  );
}

/** Comparisons: five tools scored on one rubric, bars race and settle. */
function CompareMotion({ live }: { live: boolean }) {
  const bars = [
    { h: 52, c: "bg-ink/25" },
    { h: 70, c: "bg-ink/25" },
    { h: 44, c: "bg-ink/25" },
    { h: 82, c: "bg-accent" },
    { h: 64, c: "bg-ink/25" },
  ];
  return (
    <div className="flex h-16 items-end gap-2.5">
      {bars.map((b, i) => (
        <motion.span
          key={i}
          className={`w-6 rounded-t-md border-2 border-b-0 border-ink ${b.c}`}
          style={{ height: `${b.h}%`, originY: 1 }}
          animate={live ? { scaleY: [0.15, 1, 1, 0.15] } : { scaleY: 1 }}
          transition={live ? { duration: 4.6, times: [0, 0.35, 0.85, 1], delay: i * 0.1, repeat: Infinity, repeatDelay: 0.8, ease: [0.22, 1, 0.36, 1] } : undefined}
        />
      ))}
    </div>
  );
}

const CARDS = [
  {
    href: "/product-sense-interview",
    eyebrow: "Question guides",
    title: "What each question type checks",
    body: "Product sense, metrics, root cause, A/B tests, strategy, estimation and behavioral each test something different. Learn the signal before you practise it.",
    cta: "Read the guides",
    Visual: GuidesMotion,
  },
  {
    href: "/blog",
    eyebrow: "Worked answers",
    title: "Real questions, answered in full",
    body: "The prompt, the follow-ups, the data the interviewer held back and a strong answer. Then run the same question live.",
    cta: "Browse answers",
    Visual: TreeMotion,
  },
  {
    href: "/compare",
    eyebrow: "Comparisons",
    title: "Which PM prep tools are worth it",
    body: "Exponent, HelloPM, Product Alliance, coaches and AI interviewers, scored on one honest rubric.",
    cta: "Compare tools",
    Visual: CompareMotion,
  },
];

function StartCard({ card, index }: { card: (typeof CARDS)[number]; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const live = useLive(ref);
  const reduce = useReducedMotion();
  const { Visual } = card;
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        ref={ref}
        href={card.href}
        className="group flex h-full flex-col rounded-3xl border-2 border-ink/10 bg-card p-6 shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:border-ink"
      >
        <div className="graph-paper flex h-32 items-center justify-center rounded-2xl border border-ink/10 bg-paper px-5">
          <Visual live={live} />
        </div>
        <p className="mt-5 text-xs font-semibold tracking-[0.14em] text-accent-deep uppercase">{card.eyebrow}</p>
        <h3 className="display mt-1 text-2xl font-semibold">{card.title}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{card.body}</p>
        <span className="mt-auto pt-5 font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4">
          {card.cta} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
        </span>
      </Link>
    </motion.div>
  );
}

export function StartHere() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16" aria-labelledby="start-here">
      <p className="text-xs font-semibold tracking-[0.16em] text-accent-deep uppercase">Start here</p>
      <h2 id="start-here" className="display mt-3 max-w-2xl text-4xl font-semibold sm:text-5xl">
        Learn the question, see it answered, then practise it.
      </h2>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {CARDS.map((card, i) => (
          <StartCard key={card.href} card={card} index={i} />
        ))}
      </div>
    </section>
  );
}
