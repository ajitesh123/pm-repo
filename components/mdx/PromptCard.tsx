"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useMascotMotion } from "@/components/mascot/MascotMotion";
import { ExhibitFrame } from "./ExhibitFrame";

type Props = {
  /** Where the prompt goes, for example "Paste into a new chat". */
  step?: string;
  title: string;
  /** The prompt itself. Line breaks are kept. */
  prompt: string;
};

/** A prompt readers can copy. The text is always visible; only the accent rule animates in. */
export function PromptCard({ step, title, prompt }: Props) {
  const reduce = useReducedMotion();
  const { paused } = useMascotMotion();
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const text = prompt.trim();

  useEffect(() => {
    if (status === "idle") return;
    const id = window.setTimeout(() => setStatus("idle"), 2500);
    return () => window.clearTimeout(id);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <ExhibitFrame kind="Prompt" title={title} subtitle={step}>
      <motion.span
        aria-hidden
        className="mb-4 block h-1 w-24 rounded-full bg-accent"
        style={{ originX: 0 }}
        initial={reduce || paused ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      />
      <p className="font-mono text-[13.5px] leading-relaxed break-words whitespace-pre-wrap text-ink">{text}</p>
      <div className="mt-5 flex items-center gap-3">
        <button
          type="button"
          onClick={copy}
          className="min-h-11 rounded-full bg-ink px-5 text-sm font-semibold text-paper transition hover:bg-accent-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Copy prompt
        </button>
        <span role="status" className="text-sm text-ink-soft">
          {status === "copied" && "Copied"}
          {status === "failed" && "Couldn't copy. Select the text instead."}
        </span>
      </div>
    </ExhibitFrame>
  );
}
