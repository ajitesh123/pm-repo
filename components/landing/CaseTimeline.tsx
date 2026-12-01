"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

const STEPS = [
  { t: "0:00", title: "The question", body: "One product question, taken deep: “Design a product for group travel.”" },
  { t: "2:00", title: "Goal and user", body: "Pin down the goal, pick one user segment and say why that one." },
  { t: "6:00", title: "The pain", body: "One sharp pain, ranked against the others. The interviewer asks why it matters most." },
  { t: "11:00", title: "Solutions that differ", body: "Three ideas that are really different, then an MVP with deliberate cuts." },
  { t: "17:00", title: "Metrics", body: "A north star tied to the goal, the inputs you can move, and a guardrail." },
  { t: "22:00", title: "The curveball", body: "“Friends won't install anything.” or “Legal just blocked the data.” Adapt without starting over." },
  { t: "26:00", title: "The trade-off call", body: "Ship small next month, or wait for the full launch? Make the call and defend it." },
  { t: "30:00", title: "The report", body: "Skills scored 1 to 10, a hire band, and the transcript line that decided it." },
];

export function CaseTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="how-it-works" className="relative bg-ink py-24 text-paper">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 md:grid-cols-[0.9fr_1.1fr]">
        <div className="md:sticky md:top-28 md:self-start">
          <p className="text-xs font-semibold tracking-[0.16em] text-butter uppercase">How a PM mock round runs</p>
          <h2 className="display mt-3 text-4xl font-semibold sm:text-5xl">A 30-minute round, minute by minute.</h2>
          <p className="mt-5 text-lg leading-relaxed text-paper/75">
            Sample answers never get interrupted. Real PM interviews do. Ben, the AI interviewer, asks one follow-up per
            turn, never hints or praises, stops long answers and changes a constraint halfway through, the way a Google
            or Meta interviewer would.
          </p>
        </div>
        <div ref={ref} className="relative pl-10">
          <div className="absolute top-2 bottom-2 left-[11px] w-[2px] bg-paper/15" />
          <motion.div
            className="absolute top-2 bottom-2 left-[11px] w-[2px] origin-top bg-accent"
            style={{ scaleY: reduce ? 1 : progress }}
          />
          <ol className="space-y-10">
            {STEPS.map((s, i) => (
              <motion.li
                key={s.title}
                className="relative"
                initial={reduce ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "0px 0px -20% 0px" }}
                transition={{ duration: 0.5, delay: 0.05 * i }}
              >
                <span className="absolute top-1 -left-10 grid h-6 w-6 place-items-center rounded-full border-2 border-accent bg-ink font-mono text-[10px] text-paper">
                  {i + 1}
                </span>
                <p className="font-mono text-xs text-butter">{s.t}</p>
                <h3 className="display mt-1 text-2xl font-semibold">{s.title}</h3>
                <p className="mt-2 max-w-md text-paper/70">{s.body}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
