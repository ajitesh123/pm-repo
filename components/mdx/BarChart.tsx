"use client";

import { motion, useReducedMotion } from "motion/react";
import { ExhibitFrame, formatValue } from "./ExhibitFrame";

type Bar = { label: string; value: number; highlight?: boolean; note?: string };

type Props = {
  number?: number | string;
  title: string;
  subtitle?: string;
  bars: Bar[];
  prefix?: string;
  unit?: string;
  decimals?: number;
  takeaway?: string;
  source?: string;
};

const PLOT_HEIGHT = 220;

export function BarChart({ number, title, subtitle, bars, prefix, unit, decimals, takeaway, source }: Props) {
  const reduce = useReducedMotion();
  const max = Math.max(...bars.map((b) => b.value), 0) || 1;

  return (
    <ExhibitFrame number={number} title={title} subtitle={subtitle} takeaway={takeaway} source={source}>
      <div className="graph-paper overflow-x-auto rounded-2xl border border-ink/10 bg-paper/50 px-3 pt-4 pb-2">
        <div
          className="grid min-w-[420px] items-end gap-3"
          style={{ gridTemplateColumns: `repeat(${bars.length}, minmax(0, 1fr))` }}
        >
          {bars.map((b, i) => {
            const h = Math.max((b.value / max) * PLOT_HEIGHT, 2);
            return (
              <div key={b.label} className="flex flex-col items-center justify-end" style={{ height: PLOT_HEIGHT + 28 }}>
                <span className={`mb-1 font-mono text-xs font-semibold ${b.highlight ? "text-accent-deep" : "text-ink"}`}>
                  {formatValue(b.value, { prefix, unit, decimals })}
                </span>
                <motion.span
                  className={`block w-full max-w-[64px] origin-bottom rounded-t-lg ${b.highlight ? "bg-accent" : "bg-ink/70"}`}
                  style={{ height: h }}
                  initial={reduce ? false : { scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            );
          })}
        </div>
        <div
          className="grid min-w-[420px] gap-3 border-t-2 border-ink pt-2"
          style={{ gridTemplateColumns: `repeat(${bars.length}, minmax(0, 1fr))` }}
        >
          {bars.map((b) => (
            <div key={b.label} className="text-center text-[12.5px] leading-snug text-ink-soft">
              <span className={b.highlight ? "font-semibold text-ink" : undefined}>{b.label}</span>
              {b.note && <span className="block text-[11px] text-muted">{b.note}</span>}
            </div>
          ))}
        </div>
      </div>
    </ExhibitFrame>
  );
}
