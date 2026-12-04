"use client";
import { useRef, useState } from "react";

export function PracticePrompt({ prompt }: { prompt: string }) {
  const field = useRef<HTMLTextAreaElement>(null);
  const details = useRef<HTMLDetailsElement>(null);
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus("Copied. Paste it into your AI assistant to start practicing.");
    } catch {
      if (details.current) details.current.open = true;
      field.current?.focus(); field.current?.select();
      setStatus("Select and copy the prompt below to use it in your AI assistant.");
    }
  }
  return (
    <section className="mt-8 rounded-3xl border-2 border-accent/20 bg-accent-soft/50 p-5 sm:p-7" aria-labelledby="practice-heading">
      <h2 id="practice-heading" className="display text-2xl font-semibold">Practice this exact question</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">Copy the prompt into your AI assistant for a mock interview with follow-up questions and feedback. The practice instructions are from PM Interview Prep; they are not a Lewis Lin model answer.</p>
      <button type="button" onClick={copy} className="mt-4 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper hover:bg-accent-deep">Copy AI practice prompt</button>
      <p className="mt-2 min-h-5 text-sm text-accent-deep" role="status">{status}</p>
      <details ref={details} className="mt-2">
        <summary className="cursor-pointer text-sm font-semibold underline underline-offset-4">Read the practice prompt</summary>
        <textarea ref={field} readOnly value={prompt} aria-label="AI practice prompt" rows={12} className="mt-3 w-full rounded-xl border border-ink/20 bg-card p-4 text-sm leading-relaxed text-ink" />
      </details>
    </section>
  );
}
