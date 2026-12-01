"use client";

import { motion, useReducedMotion } from "motion/react";
import { ExhibitFrame } from "./ExhibitFrame";

type Series = { key: string; label: string; color: string };
type Period = { label: string; values: Record<string, number> };

type Props = {
  number?: number | string;
  title: string;
  subtitle?: string;
  series: Series[];
  periods: Period[];
  unit?: string;
  takeaway?: string;
  source?: string;
};

const PLOT_HEIGHT = 200;

/** Stacked columns that build up one period at a time when scrolled into view. */
export function StackedTimeline({ number, title, subtitle, series, periods, unit = "", takeaway, source }: Props) {
  const reduce = useReducedMotion();
  const totals = periods.map((p) => series.reduce((s, x) => s + (p.values[x.key] ?? 0), 0));
  const max = Math.max(...totals, 1);

  return (
    <ExhibitFrame number={number} title={title} subtitle={subtitle} takeaway={takeaway} source={source}>
      <div className="mb-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-ink-soft">
        {series.map((s) => (
          <span key={s.key} className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-ink/40" style={{ background: s.color }} />
            {s.label}
          </span>
        ))}
      </div>
      <div className="graph-paper overflow-x-auto rounded-2xl border border-ink/10 bg-paper/50 px-3 pt-4 pb-2">
        <div
          className="grid min-w-[420px] items-end gap-2"
          style={{ gridTemplateColumns: `repeat(${periods.length}, minmax(0, 1fr))`, height: PLOT_HEIGHT + 40 }}
        >
          {periods.map((p, i) => (
            <div key={p.label} className="flex h-full flex-col items-center justify-end">
              <span className="mb-1 font-mono text-[11px] text-ink">
                {totals[i]}
                {unit}
              </span>
              <motion.div
                className="flex w-full max-w-[44px] flex-col-reverse overflow-hidden rounded-t-md border-2 border-b-0 border-ink"
                style={{ height: (totals[i] / max) * PLOT_HEIGHT, originY: 1 }}
                initial={reduce ? false : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                transition={{ duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                {series.map((s) => {
                  const v = p.values[s.key] ?? 0;
                  if (!v) return null;
                  return <div key={s.key} style={{ height: `${(v / totals[i]) * 100}%`, background: s.color }} title={`${s.label}: ${v}${unit}`} />;
                })}
              </motion.div>
              <span className="mt-1.5 font-mono text-[11px] text-muted">{p.label}</span>
            </div>
          ))}
        </div>
      </div>
    </ExhibitFrame>
  );
}
