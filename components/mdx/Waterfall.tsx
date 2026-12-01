"use client";

import { motion, useReducedMotion } from "motion/react";
import { ExhibitFrame, formatValue } from "./ExhibitFrame";

type WaterfallStep = { label: string; value: number; total?: boolean };

type Props = {
  number?: number | string;
  title: string;
  subtitle?: string;
  steps: WaterfallStep[];
  prefix?: string;
  unit?: string;
  decimals?: number;
  takeaway?: string;
  source?: string;
};

const PLOT_HEIGHT = 240;

/**
 * Non-total steps are deltas from the running sum; `total: true` steps are absolute
 * values drawn from zero and reset the running sum.
 */
function layout(steps: WaterfallStep[]) {
  let running = 0;
  return steps.map((s) => {
    if (s.total) {
      running = s.value;
      return { ...s, start: 0, end: s.value };
    }
    const start = running;
    running += s.value;
    return { ...s, start, end: running };
  });
}

export function Waterfall({ number, title, subtitle, steps, prefix, unit, decimals, takeaway, source }: Props) {
  const reduce = useReducedMotion();
  const bars = layout(steps);
  const hi = Math.max(0, ...bars.flatMap((b) => [b.start, b.end]));
  const lo = Math.min(0, ...bars.flatMap((b) => [b.start, b.end]));
  const span = hi - lo || 1;
  const y = (v: number) => ((hi - v) / span) * PLOT_HEIGHT;
  const cols = { gridTemplateColumns: `repeat(${bars.length}, minmax(0, 1fr))` };

  return (
    <ExhibitFrame number={number} title={title} subtitle={subtitle} takeaway={takeaway} source={source}>
      <div className="graph-paper overflow-x-auto rounded-2xl border border-ink/10 bg-paper/50 px-3 pt-8 pb-2">
        <div className="relative grid min-w-[480px] gap-2" style={{ ...cols, height: PLOT_HEIGHT }}>
          {lo < 0 && <span className="absolute inset-x-0 h-[2px] bg-ink/40" style={{ top: y(0) }} />}
          {bars.map((b, i) => {
            const top = y(Math.max(b.start, b.end));
            const height = Math.max(Math.abs(y(b.start) - y(b.end)), 2);
            const color = b.total ? "bg-ink" : b.value >= 0 ? "bg-sage" : "bg-accent";
            const label = b.total
              ? formatValue(b.value, { prefix, unit, decimals })
              : `${b.value >= 0 ? "+" : ""}${formatValue(b.value, { prefix, unit, decimals })}`;
            return (
              <div key={`${b.label}-${i}`} className="relative">
                <span
                  className="absolute inset-x-0 text-center font-mono text-[11.5px] font-semibold whitespace-nowrap text-ink"
                  style={{ top: top - 20 }}
                >
                  {label}
                </span>
                <motion.span
                  className={`absolute inset-x-1 block rounded-md ${color} ${b.value >= 0 ? "origin-bottom" : "origin-top"}`}
                  style={{ top, height }}
                  initial={reduce ? false : { scaleY: 0, opacity: 0 }}
                  whileInView={{ scaleY: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.5, delay: i * 0.18, ease: [0.22, 1, 0.36, 1] }}
                />
                {i < bars.length - 1 && !bars[i + 1].total && (
                  <span
                    className="absolute -right-2 left-1/2 border-t border-dashed border-ink/40"
                    style={{ top: y(b.end) }}
                  />
                )}
              </div>
            );
          })}
        </div>
        <div className="mt-2 grid min-w-[480px] gap-2 border-t-2 border-ink pt-2" style={cols}>
          {bars.map((b, i) => (
            <span
              key={`${b.label}-${i}`}
              className={`text-center text-[12px] leading-snug ${b.total ? "font-semibold text-ink" : "text-ink-soft"}`}
            >
              {b.label}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-xs text-ink-soft">
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-ink" /> Total
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-sage" /> Increase
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-accent" /> Decrease
        </span>
      </div>
    </ExhibitFrame>
  );
}
