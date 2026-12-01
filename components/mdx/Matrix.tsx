"use client";

import { motion, useReducedMotion } from "motion/react";
import { ExhibitFrame } from "./ExhibitFrame";

type Item = { label: string; x: number; y: number; highlight?: boolean };

type Props = {
  number?: number | string;
  title: string;
  subtitle?: string;
  xLabel: string;
  yLabel: string;
  xLow?: string;
  xHigh?: string;
  yLow?: string;
  yHigh?: string;
  /** Quadrant names in reading order: top-left, top-right, bottom-left, bottom-right. */
  quadrants?: [string, string, string, string];
  /** x and y run from 0 to 100. */
  items: Item[];
  takeaway?: string;
  source?: string;
};

const QUADRANT_STYLES = ["bg-paper/70", "bg-sage-soft/70", "bg-paper-deep/40", "bg-paper/70"];
const QUADRANT_POS = ["top-2 left-3", "top-2 right-3 text-right", "bottom-2 left-3", "bottom-2 right-3 text-right"];

export function Matrix({ number, title, subtitle, xLabel, yLabel, xLow = "Low", xHigh = "High", yLow = "Low", yHigh = "High", quadrants, items, takeaway, source }: Props) {
  const reduce = useReducedMotion();
  const clamp = (v: number) => Math.min(88, Math.max(12, v));

  return (
    <ExhibitFrame number={number} title={title} subtitle={subtitle} takeaway={takeaway} source={source}>
      <div className="grid grid-cols-[auto_1fr] gap-2">
        <div className="flex w-6 items-center justify-center">
          <span className="-rotate-90 text-xs font-semibold tracking-wide whitespace-nowrap text-ink uppercase">{yLabel}</span>
        </div>
        <div>
          <div className="flex justify-between pb-1 text-[11px] text-muted">
            <span>{yHigh}</span>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 border-ink sm:aspect-[16/10]">
            <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
              {QUADRANT_STYLES.map((cls, i) => (
                <div key={i} className={`relative ${cls} ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b" : ""} border-dashed border-ink/30`}>
                  {quadrants?.[i] && (
                    <span className={`absolute max-w-[60%] font-mono text-[10.5px] font-semibold tracking-wider text-ink/45 uppercase ${QUADRANT_POS[i]}`}>
                      {quadrants[i]}
                    </span>
                  )}
                </div>
              ))}
            </div>
            {items.map((it, i) => (
              <motion.div
                key={it.label}
                className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
                style={{ left: `${clamp(it.x)}%`, top: `${100 - clamp(it.y)}%` }}
                initial={reduce ? false : { opacity: 0, scale: 0.4 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.12, type: "spring", bounce: 0.35 }}
              >
                <span
                  className={`h-3.5 w-3.5 rounded-full border-2 border-ink ${it.highlight ? "bg-accent" : "bg-card"}`}
                />
                <span
                  className={`mt-1 w-max max-w-[150px] rounded-md px-1.5 py-0.5 text-center text-[11.5px] leading-tight text-balance ${
                    it.highlight ? "bg-ink font-semibold text-paper" : "bg-card/90 text-ink"
                  }`}
                >
                  {it.label}
                </span>
              </motion.div>
            ))}
          </div>
          <div className="flex justify-between pt-1 text-[11px] text-muted">
            <span>{yLow} / {xLow}</span>
            <span className="text-xs font-semibold tracking-wide text-ink uppercase">{xLabel}</span>
            <span>{xHigh}</span>
          </div>
        </div>
      </div>
    </ExhibitFrame>
  );
}
