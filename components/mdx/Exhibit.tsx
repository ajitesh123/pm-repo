"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type Bar = { label: string; value: number; highlight?: boolean };

type Props = {
  number?: number | string;
  title: string;
  subtitle?: string;
  source?: string;
  unit?: string;
  bars?: Bar[];
  columns?: string[];
  rows?: (string | number)[][];
  question?: string;
  insight?: string;
};

export function Exhibit({ number, title, subtitle, source, unit = "", bars, columns, rows, question, insight }: Props) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const max = bars ? Math.max(...bars.map((b) => b.value)) : 0;

  return (
    <figure className="not-prose my-10 overflow-hidden rounded-3xl border-2 border-ink bg-card shadow-[6px_6px_0_0_#14213d]">
      <div className="border-b-2 border-ink bg-paper-deep px-5 py-3">
        <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-accent-deep uppercase">
          Exhibit{number !== undefined ? ` ${number}` : ""}
        </p>
        <p className="mt-0.5 text-[17px] font-semibold text-ink">{title}</p>
        {subtitle && <p className="text-sm text-ink-soft">{subtitle}</p>}
      </div>

      <div className="px-5 py-5">
        {bars && (
          <ul className="space-y-2.5">
            {bars.map((b, i) => (
              <li key={b.label} className="grid grid-cols-[minmax(90px,36%)_1fr] items-center gap-3 text-sm">
                <span className="leading-snug text-ink-soft">{b.label}</span>
                <div className="flex items-center gap-2">
                  <motion.span
                    className={`h-6 rounded-md ${b.highlight ? "bg-accent" : "bg-ink/70"}`}
                    initial={reduce ? false : { width: 0 }}
                    whileInView={{ width: `${(b.value / max) * 82}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    style={reduce ? { width: `${(b.value / max) * 82}%` } : undefined}
                  />
                  <span className="font-mono text-xs font-semibold text-ink">
                    {b.value.toLocaleString("en-US")}
                    {unit}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}

        {columns && rows && (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr>
                  {columns.map((c) => (
                    <th key={c} className="border-b-2 border-ink px-3 py-2 text-left font-semibold text-ink">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} className="odd:bg-paper/60">
                    {r.map((cell, j) => (
                      <td key={j} className={`border-b border-ink/10 px-3 py-2 ${j === 0 ? "font-medium text-ink" : "font-mono text-ink-soft"}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {(source || question) && (
        <div className="border-t border-ink/10 px-5 py-4">
          {question && (
            <p className="text-[15px] font-semibold text-ink">
              <span className="mr-2 font-mono text-accent-deep">Q.</span>
              {question}
            </p>
          )}
          {insight && (
            <>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                className="mt-3 rounded-full border-2 border-ink px-4 py-1.5 text-sm font-semibold transition hover:bg-ink hover:text-paper"
              >
                {open ? "Hide the so-what" : "Reveal the so-what"}
              </button>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden text-[15px] leading-relaxed text-ink"
                  >
                    <span className="mt-3 block rounded-xl bg-butter-soft px-4 py-3">{insight}</span>
                  </motion.p>
                )}
              </AnimatePresence>
            </>
          )}
          {source && <p className="mt-3 text-xs text-muted">Source: {source}</p>}
        </div>
      )}
    </figure>
  );
}
