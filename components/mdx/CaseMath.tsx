"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type Step = { label: string; calc: string };
type Props = { title?: string; prompt?: string; steps: Step[]; answer: string };

export function CaseMath({ title = "The math", prompt, steps, answer }: Props) {
  const [shown, setShown] = useState(0);
  const done = shown >= steps.length;

  return (
    <div className="not-prose my-10 rounded-3xl border-2 border-ink/10 bg-ink p-6 text-paper">
      <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-butter uppercase">{title}</p>
      {prompt && <p className="mt-2 text-[17px] leading-relaxed">{prompt}</p>}
      <ol className="mt-5 space-y-2">
        <AnimatePresence initial={false}>
          {steps.slice(0, shown).map((s, i) => (
            <motion.li
              key={s.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="grid gap-1 rounded-xl bg-paper/8 px-4 py-3 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-4"
            >
              <span className="text-sm text-paper/75">
                <span className="mr-2 font-mono text-butter">{i + 1}.</span>
                {s.label}
              </span>
              <span className="font-mono text-sm font-semibold">{s.calc}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>
      <AnimatePresence>
        {done && (
          <motion.p
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-4 rounded-xl border-2 border-accent bg-accent/15 px-4 py-3 font-mono text-[15px] font-semibold"
          >
            = {answer}
          </motion.p>
        )}
      </AnimatePresence>
      <div className="mt-5 flex gap-2">
        {!done ? (
          <button
            type="button"
            onClick={() => setShown((n) => n + 1)}
            className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-deep"
          >
            {shown === 0 ? "Try it, then reveal step 1" : `Reveal step ${shown + 1}`}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShown(0)}
            className="rounded-full border border-paper/30 px-4 py-2 text-sm font-semibold transition hover:border-paper"
          >
            Reset
          </button>
        )}
        {!done && (
          <button
            type="button"
            onClick={() => setShown(steps.length)}
            className="rounded-full border border-paper/30 px-4 py-2 text-sm transition hover:border-paper"
          >
            Show all
          </button>
        )}
      </div>
    </div>
  );
}
