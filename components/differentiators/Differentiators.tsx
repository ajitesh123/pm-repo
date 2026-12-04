"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useMascotMotion } from "@/components/mascot/MascotMotion";

/**
 * The three things the Tough Tongue AI PM interviewer does that the other PM prep tools we
 * reviewed don't: build your own interview from a job description through MCP, a live board
 * that holds the data until you ask for it, and a report with a hire band that quotes the
 * line that decided it. Each panel is a short looping drawing that plays only while on
 * screen, stops for reduced motion and follows the shared pause control.
 * Reduced motion and paused states show the finished frame.
 */

const ease = [0.22, 1, 0.36, 1] as const;

/** Steps 0..count-1 on a loop while live; the last step (finished frame) otherwise. */
function useSteps(count: number, ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const { paused } = useMascotMotion();
  const live = inView && !reduce && !paused;
  const [step, setStep] = useState(count - 1);

  useEffect(() => {
    if (!live) return;
    setStep(0);
    const id = window.setInterval(() => setStep((s) => (s + 1) % (count + 1)), ms);
    return () => window.clearInterval(id);
  }, [live, count, ms]);

  // One extra tick holds the finished frame before the loop restarts.
  return { ref, step: live ? Math.min(step, count - 1) : count - 1, live };
}

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border-2 border-ink bg-card shadow-[var(--shadow-card)]">
      <div className="flex items-center gap-1.5 border-b-2 border-ink bg-paper px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full border border-ink/50 bg-accent/80" />
        <span className="h-2.5 w-2.5 rounded-full border border-ink/50 bg-butter" />
        <span className="h-2.5 w-2.5 rounded-full border border-ink/50 bg-sage" />
        <span className="ml-2 truncate font-mono text-[10px] tracking-wider text-muted uppercase">{label}</span>
      </div>
      {children}
    </div>
  );
}

const pop = {
  initial: { opacity: 0, y: 8, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.45, ease },
};

/* 1 · Bring your own interview ------------------------------------------------------- */

const HOSTS = ["Claude", "ChatGPT", "Cursor", "Codex"];
const CALLS = [
  { name: "get_schema", detail: "interview template" },
  { name: "create_scenario", detail: "interviewer, follow-ups, rubric" },
  { name: "create_token", detail: "private practice link" },
];

export function BringYourOwnCase() {
  const { ref, step, live } = useSteps(6, 1300);
  const [host, setHost] = useState(0);
  useEffect(() => {
    if (live && step === 0) setHost((h) => (h + 1) % HOSTS.length);
  }, [live, step]);

  return (
    <div ref={ref}>
      <Frame label="Connected via Tough Tongue MCP">
        <div className="flex gap-1 border-b border-ink/10 px-3 pt-2 font-mono text-[10px]">
          {HOSTS.map((h, i) => (
            <span
              key={h}
              className={`rounded-t-md px-2 py-1 transition-colors ${i === host ? "bg-ink text-paper" : "text-muted"}`}
            >
              {h}
            </span>
          ))}
        </div>
        <div className="min-h-[248px] space-y-2 p-3 text-[12px] leading-snug">
          <div className="ml-auto max-w-[88%] rounded-xl rounded-br-sm bg-paper-deep px-3 py-2">
            <span className="mb-1.5 inline-flex items-center gap-1.5 rounded-md border border-ink/20 bg-card px-1.5 py-0.5 font-mono text-[10px]">
              <span className="rounded-sm bg-accent px-1 text-[8px] font-bold text-white">PDF</span>
              pm-job-description.pdf
            </span>
            <p>Build me the product sense round for this role. Follow up hard, and score me like the hiring panel would.</p>
          </div>
          {CALLS.map((c, i) => (
            <AnimatePresence key={c.name}>
              {step >= i + 1 && (
                <motion.div
                  {...pop}
                  className="flex items-center justify-between gap-2 rounded-lg border border-ink/15 bg-card px-2.5 py-1.5 font-mono text-[10.5px]"
                >
                  <span>
                    <span className="text-accent-deep">{c.name}</span> <span className="text-muted">· {c.detail}</span>
                  </span>
                  <span className="text-[#2f5138]">✓</span>
                </motion.div>
              )}
            </AnimatePresence>
          ))}
          <AnimatePresence>
            {step >= 4 && (
              <motion.div {...pop} className="rounded-xl border-2 border-ink bg-butter-soft px-3 py-2">
                <p className="font-semibold">Senior PM, Payments · product sense round</p>
                <p className="font-mono text-[10px] text-ink-soft">6 weighted skills · curveball · hire band</p>
                <motion.span
                  className="mt-2 inline-block rounded-full bg-ink px-3 py-1 text-[11px] font-semibold text-paper"
                  animate={step >= 5 ? { scale: [1, 1.08, 1] } : { scale: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  Start the interview by voice →
                </motion.span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Frame>
    </div>
  );
}

/* 2 · Live board: the data stays hidden until you ask ---------------------------------- */

const BARS = [
  { label: "iOS", v: 1 },
  { label: "Web", v: 1 },
  { label: "Android", v: 19 },
];
const SAYS = [
  { who: "Interviewer", text: "Weekly feed impressions are down 8%. Why?" },
  { who: "You", text: "Is it one platform or all of them?" },
  { who: "Interviewer", text: "Here's the cut by platform." },
  { who: "You", text: "Android only. What shipped on Android that week?" },
  { who: "Interviewer", text: "Release 7.4, Tuesday. Does that explain all of it?" },
];

export function LiveExhibit() {
  const { ref, step } = useSteps(5, 1700);
  const line = SAYS[step];

  return (
    <div ref={ref}>
      <Frame label="Root cause round · voice · live board">
        <div className="min-h-[248px] p-3">
          <AnimatePresence mode="wait">
            <motion.p
              key={step + line.who}
              {...pop}
              className={`mb-2 w-fit max-w-full rounded-xl px-3 py-1.5 text-[12px] leading-snug ${
                line.who === "You" ? "ml-auto rounded-br-sm bg-paper-deep" : "rounded-bl-sm border border-ink/15 bg-card"
              }`}
            >
              <span className="font-mono text-[10px] text-muted">{line.who} · </span>
              {line.text}
            </motion.p>
          </AnimatePresence>

          <div className="rounded-xl border-2 border-ink bg-paper p-3">
            <p className="font-mono text-[10px] font-semibold tracking-wider text-accent-deep uppercase">
              Data sheet · drop in impressions, by platform
            </p>
            <div className="relative mt-2 flex h-[92px] items-end gap-3">
              {step < 2 && (
                <p className="absolute inset-0 grid place-items-center font-mono text-[11px] text-muted">
                  ▒▒ held until you ask ▒▒
                </p>
              )}
              {BARS.map((b, i) => {
                const hot = step >= 3 && b.label === "Android";
                return (
                  <div key={b.label} className="flex flex-1 flex-col items-center justify-end">
                    <span className="font-mono text-[10px]">{step >= 2 ? `−${b.v}%` : ""}</span>
                    <motion.span
                      className={`block w-full max-w-[34px] rounded-t-md border-2 border-b-0 border-ink ${hot ? "bg-accent" : "bg-ink/15"}`}
                      style={{ height: 8 + b.v * 3.6, originY: 1 }}
                      initial={false}
                      animate={{ scaleY: step >= 2 ? 1 : 0.05, opacity: step >= 2 ? 1 : 0 }}
                      transition={{ duration: 0.6, delay: step === 2 ? i * 0.1 : 0, ease }}
                    />
                    <span className="mt-1 font-mono text-[10px] text-muted">{b.label}</span>
                  </div>
                );
              })}
            </div>
            <div className="mt-2 min-h-[44px] border-t border-dashed border-ink/25 pt-2 font-mono text-[11px]">
              <AnimatePresence>
                {step >= 3 && (
                  <motion.p {...pop}>
                    Android is 40% of impressions × −19% ≈{" "}
                    <span className="rounded bg-butter-soft px-1 font-semibold text-accent-deep">−7.6 of the −8 pts</span>
                  </motion.p>
                )}
              </AnimatePresence>
              <AnimatePresence>
                {step >= 4 && (
                  <motion.p {...pop} className="mt-1 text-ink">
                    <span className="text-muted">Board ›</span> Suspect: Android 7.4 feed change
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Frame>
    </div>
  );
}

/* 3 · Report with a hire band -------------------------------------------------------- */

const SCORES = [
  { label: "Users & pain", score: 8 },
  { label: "Solutions", score: 6 },
  { label: "Metrics", score: 7 },
  { label: "Trade-off call", score: 5 },
];

export function CalibratedReport() {
  const { ref, step } = useSteps(4, 1500);

  return (
    <div ref={ref}>
      <Frame label="Your report · after the round">
        <div className="min-h-[248px] space-y-3 p-3 text-[12px]">
          <div className="space-y-1.5">
            {SCORES.map((s, i) => (
              <div key={s.label} className="grid grid-cols-[92px_1fr_32px] items-center gap-2">
                <span className="text-ink-soft">{s.label}</span>
                <span className="relative h-2.5 overflow-hidden rounded-full bg-ink/10">
                  <motion.span
                    className="absolute inset-y-0 left-0 rounded-full bg-sage"
                    initial={false}
                    animate={{ width: step >= 1 ? `${(s.score / 10) * 100}%` : "0%" }}
                    transition={{ duration: 0.7, delay: step === 1 ? i * 0.1 : 0, ease }}
                  />
                </span>
                <span className="font-mono text-[11px]">{step >= 1 ? `${s.score}/10` : "–"}</span>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-ink/15 bg-paper px-2.5 py-2">
            <div className="flex items-center justify-between font-mono text-[9.5px] tracking-wider text-muted uppercase">
              <span>Hire band</span>
              <span>weighted 6.6 / 10</span>
            </div>
            <div className="mt-1.5 grid grid-cols-4 gap-1 font-mono text-[9.5px]">
              {["No hire", "Lean no", "Lean hire", "Strong hire"].map((band, i) => (
                <motion.span
                  key={band}
                  initial={false}
                  animate={{
                    backgroundColor: step >= 2 && i === 2 ? "#5b5bd6" : "rgba(20,33,61,0.06)",
                    color: step >= 2 && i === 2 ? "#ffffff" : "#3d4a66",
                  }}
                  className="rounded-md px-1 py-1 text-center"
                >
                  {band}
                </motion.span>
              ))}
            </div>
          </div>

          <AnimatePresence>
            {step >= 3 && (
              <motion.div {...pop} className="rounded-xl border-2 border-ink bg-butter-soft px-3 py-2">
                <p className="font-mono text-[10px] font-semibold tracking-wider text-accent-deep uppercase">The line that decided it</p>
                <p className="mt-0.5 leading-snug">
                  “Let&apos;s just wait for the full launch.” You never named what shipping small would teach you. Call the
                  trade-off, then say what you&apos;d learn.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Frame>
    </div>
  );
}

/* Section ------------------------------------------------------------------------------ */

type Key = "build" | "board" | "report" | "conversation";

const ITEMS: { key: Key; tag: string; title: string; body: string; Visual: () => ReactNode }[] = [
  {
    key: "build",
    tag: "Only here",
    title: "Build your own interview from Claude or ChatGPT",
    body: "Connect Tough Tongue AI to Claude, ChatGPT, Cursor or Codex through MCP, drop in the job description or the question you dread, and it becomes a voice interview with its own follow-ups, curveball and weighted rubric.",
    Visual: BringYourOwnCase,
  },
  {
    key: "board",
    tag: "Only here",
    title: "A live board that holds the data until you ask",
    body: "In analytical rounds the interviewer keeps the data sheet and hands over one cut at a time, on your screen. The order of your questions is your answer, just like a real metrics or root cause round.",
    Visual: LiveExhibit,
  },
  {
    key: "report",
    tag: "Graded, not guessed",
    title: "A report with a hire band, and the line that decided it",
    body: "Five or six skills scored 1 to 10 with fixed weights, a band from No hire to Strong hire, and the transcript line that moved it, so you know exactly what to say next time.",
    Visual: CalibratedReport,
  },
];

type Props = {
  /** "full" adds the intro and the comparison table (landing page); "compact" is for posts and compare pages. */
  variant?: "full" | "compact";
  title?: string;
  /** Show the capability table under the panels. */
  table?: boolean;
  /** Panels and table rows to leave out, for posts where one doesn't apply. Pass a matching `title`. */
  omit?: Key[];
};

export function Differentiators({ variant = "compact", title, table = variant === "full", omit = [] }: Props) {
  const full = variant === "full";
  return (
    <section
      aria-labelledby="differentiators"
      className={full ? "mx-auto max-w-6xl px-5 py-20" : "not-prose my-12"}
    >
      <p className="text-xs font-semibold tracking-[0.16em] text-accent-deep uppercase">What other PM prep tools don&apos;t do</p>
      <h2
        id="differentiators"
        className={`display mt-3! pt-0! font-semibold ${full ? "max-w-3xl text-4xl sm:text-5xl" : "text-[1.7rem]! leading-tight sm:text-3xl!"}`}
      >
        {title ?? "A real follow-up interviewer, plus three things no other PM prep tool does."}
      </h2>
      {full && (
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
          Every round runs by voice with an interviewer who asks one follow-up at a time, never hints, and changes a
          constraint halfway through. On top of that, three things you won&apos;t find in the other PM prep tools we reviewed.
        </p>
      )}
      <div className={`mt-8 grid ${full ? "gap-8 md:grid-cols-2 lg:grid-cols-3" : "gap-10"}`}>
        {ITEMS.filter((item) => !omit.includes(item.key)).map(({ tag, title: t, body, Visual }) => (
          <div key={t} className={full ? "flex flex-col" : "grid items-center gap-x-6 gap-y-1 sm:grid-cols-[1.15fr_1fr]"}>
            <Visual />
            <div>
            <span className="mt-4 inline-block w-fit rounded-full border border-accent/40 bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-accent-deep uppercase">
              {tag}
            </span>
            <h3 className="display mt-2! text-xl! leading-snug font-semibold">{t}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{body}</p>
            </div>
          </div>
        ))}
      </div>
      {table && <CapabilityTable omit={omit} />}
    </section>
  );
}

const ROWS: { key: Key; label: string; ours: string; others: string }[] = [
  {
    key: "build",
    label: "Build your own interview from Claude, ChatGPT, Cursor or Codex (MCP)",
    ours: "Yes. A job description or any question becomes a voice interview with a rubric",
    others: "Not offered by any tool we reviewed",
  },
  {
    key: "board",
    label: "Data and visuals during the interview",
    ours: "A live board: data sheets revealed one cut at a time, notes and math as you talk",
    others: "Sample answers, videos or a static whiteboard, where offered",
  },
  {
    key: "report",
    label: "Feedback",
    ours: "Weighted 1–10 rubric, a hire band and the transcript line that decided it",
    others: "Varies, from peer notes to a generic overall score",
  },
  {
    key: "conversation",
    label: "The conversation itself",
    ours: "One follow-up per turn, no hints, a curveball and a trade-off call",
    others: "Varies by tool; text chatbots tend to accept your first answer",
  },
];

export function CapabilityTable({ omit = [] }: { omit?: Key[] }) {
  return (
    <div className="mt-10 overflow-x-auto rounded-2xl border-2 border-ink/10 bg-card">
      <table className="w-full min-w-[560px] text-left text-[14px]">
        <thead>
          <tr className="border-b-2 border-ink/10 font-mono text-[11px] tracking-wider text-muted uppercase">
            <th className="p-3 font-semibold"> </th>
            <th className="p-3 font-semibold text-ink">Tough Tongue AI (ours)</th>
            <th className="p-3 font-semibold">Other PM prep tools we reviewed</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.filter((r) => !omit.includes(r.key)).map((r) => (
            <tr key={r.label} className="border-b border-ink/5 align-top last:border-0">
              <th scope="row" className="p-3 font-semibold">
                {r.label}
              </th>
              <td className="bg-sage-soft/50 p-3">
                <span className="mr-1 text-[#2f5138]">✓</span>
                {r.ours}
              </td>
              <td className="p-3 text-ink-soft">{r.others}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t border-ink/10 px-3 py-2 text-xs text-muted">
        Checked 1 December 2026 against each tool&apos;s public site and our{" "}
        <Link href="/compare" className="underline decoration-accent underline-offset-2">
          comparisons
        </Link>
        . Tough Tongue AI is made by the publisher of this site.
      </p>
    </div>
  );
}
