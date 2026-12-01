"use client";

import { motion, useReducedMotion } from "motion/react";

export type FrameworkNode = { label: string; note?: string; children?: FrameworkNode[] };

const DEPTH_STYLES = [
  "bg-ink text-paper border-ink",
  "bg-accent-soft text-ink border-accent",
  "bg-card text-ink border-ink/25",
  "bg-paper text-ink-soft border-ink/15",
];

const GAP = 10;
const ARM = 22;

function Node({ node, depth, reduce }: { node: FrameworkNode; depth: number; reduce: boolean | null }) {
  const kids = node.children ?? [];
  return (
    <div className="flex items-center">
      <motion.div
        initial={reduce ? false : { opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.45, delay: depth * 0.18 }}
        className={`max-w-[220px] min-w-[120px] shrink-0 rounded-xl border-2 px-3 py-2 text-[14px] leading-snug ${DEPTH_STYLES[Math.min(depth, 3)]}`}
      >
        <span className="font-semibold">{node.label}</span>
        {node.note && <span className="mt-0.5 block text-[12px] opacity-75">{node.note}</span>}
      </motion.div>
      {kids.length > 0 && (
        <>
          <span className="h-[2px] shrink-0 bg-ink/30" style={{ width: ARM }} />
          <div className="flex flex-col" style={{ gap: GAP }}>
            {kids.map((child, i) => (
              <div key={child.label} className="relative flex items-center" style={{ paddingLeft: ARM }}>
                {kids.length > 1 && (
                  <span
                    className="absolute left-0 w-[2px] bg-ink/30"
                    style={{
                      top: i === 0 ? "50%" : -GAP / 2,
                      bottom: i === kids.length - 1 ? "50%" : -GAP / 2,
                    }}
                  />
                )}
                <span className="absolute left-0 h-[2px] bg-ink/30" style={{ width: ARM, top: "50%" }} />
                <Node node={child} depth={depth + 1} reduce={reduce} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

type Props = { title?: string; caption?: string; tree: FrameworkNode };

export function Framework({ title, caption, tree }: Props) {
  const reduce = useReducedMotion();
  return (
    <figure className="not-prose my-10 rounded-3xl border-2 border-ink/10 bg-card shadow-[var(--shadow-card)] md:-mx-10">
      {title && (
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-3">
          <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-accent-deep uppercase">Framework</p>
          <p className="text-sm font-semibold text-ink">{title}</p>
        </div>
      )}
      <div className="graph-paper overflow-x-auto px-5 py-6">
        <div className="w-max">
          <Node node={tree} depth={0} reduce={reduce} />
        </div>
      </div>
      {caption && <figcaption className="border-t border-ink/10 px-5 py-3 text-sm text-ink-soft">{caption}</figcaption>}
    </figure>
  );
}
