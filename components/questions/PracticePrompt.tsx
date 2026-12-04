"use client";
import { useRef, useState } from "react";
import { MCP_SETUP_URL, PM_BUILDER_URL } from "@/lib/question-practice";

export function PracticePrompt({ prompt }: { prompt: string }) {
  const field = useRef<HTMLTextAreaElement>(null);
  const details = useRef<HTMLDetailsElement>(null);
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus("Copied. Paste it into your connected AI assistant to create your interview.");
    } catch {
      if (details.current) details.current.open = true;
      field.current?.focus(); field.current?.select();
      setStatus("Select and copy the prompt below to use it in your AI assistant.");
    }
  }
  return (
    <section className="mt-8 rounded-3xl border-2 border-accent/20 bg-accent-soft/50 p-5 sm:p-7" aria-labelledby="practice-heading">
      <h2 id="practice-heading" className="display text-2xl font-semibold">Build an interview for this question</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">Turn this question into a Tough Tongue AI voice interview with tailored follow-ups, a worked study guide and a scoring rubric.</p>
      <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ink-soft">
        <li><a href={MCP_SETUP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent-deep underline underline-offset-4">Connect Tough Tongue AI via MCP</a> in your AI assistant.</li>
        <li>Add the <a href={PM_BUILDER_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent-deep underline underline-offset-4">PM Scenario Builder skill</a>, or let your assistant read it from the prompt.</li>
        <li>Paste the prompt below. Your assistant creates the interview and gives you a link to practice.</li>
      </ol>
      <button type="button" onClick={copy} className="mt-5 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper hover:bg-accent-deep">Copy interview creator prompt</button>
      <p className="mt-2 min-h-5 text-sm text-accent-deep" role="status">{status}</p>
      <details ref={details} className="mt-2">
        <summary className="cursor-pointer text-sm font-semibold underline underline-offset-4">Preview the creator prompt</summary>
        <textarea ref={field} readOnly value={prompt} aria-label="Interview creator prompt" rows={16} className="mt-3 w-full rounded-xl border border-ink/20 bg-card p-4 text-sm leading-relaxed text-ink" />
      </details>
    </section>
  );
}
