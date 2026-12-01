import type { ReactNode } from "react";

export function Transcript({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="not-prose my-10 rounded-3xl border-2 border-ink/10 bg-card p-5 shadow-[var(--shadow-card)]">
      {title && (
        <p className="mb-4 font-mono text-[11px] font-semibold tracking-[0.14em] text-accent-deep uppercase">{title}</p>
      )}
      <div className="flex flex-col gap-3">{children}</div>
    </div>
  );
}

export function Interviewer({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-[88%] rounded-2xl rounded-bl-sm border border-ink/10 bg-paper px-4 py-3 text-[15.5px] leading-relaxed text-ink">
      <span className="mb-1 block font-mono text-[10px] tracking-wider text-muted uppercase">Interviewer</span>
      {children}
    </div>
  );
}

export function Candidate({ children }: { children: ReactNode }) {
  return (
    <div className="ml-auto max-w-[88%] rounded-2xl rounded-br-sm bg-ink px-4 py-3 text-[15.5px] leading-relaxed text-paper">
      <span className="mb-1 block font-mono text-[10px] tracking-wider text-paper/60 uppercase">Candidate</span>
      {children}
    </div>
  );
}

export function KeyTakeaways({ title = "Key takeaways", items }: { title?: string; items: string[] }) {
  return (
    <div className="not-prose my-10 rounded-3xl border-2 border-ink bg-butter-soft p-6">
      <p className="display text-xl font-semibold text-ink">{title}</p>
      <ul className="mt-4 space-y-3">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3 text-[16px] leading-relaxed text-ink">
            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink font-mono text-[11px] text-paper">
              {i + 1}
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Steps({ children }: { children: ReactNode }) {
  return <div className="not-prose my-10 [counter-reset:step]">{children}</div>;
}

export function Step({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="relative border-l-2 border-ink/15 pb-8 pl-8 last:border-transparent last:pb-0 [counter-increment:step]">
      <span className="absolute -top-0.5 -left-[15px] grid h-7 w-7 place-items-center rounded-full border-2 border-ink bg-accent font-mono text-xs font-semibold text-white before:content-[counter(step)]" />
      <p className="display text-xl font-semibold text-ink">{title}</p>
      <div className="mt-2 font-serif text-[17px] leading-relaxed text-ink-soft [&_p+p]:mt-3 [&_strong]:text-ink">
        {children}
      </div>
    </div>
  );
}

type Column = { title: string; tag?: string; points: string[] };

export function Compare({ columns }: { columns: Column[] }) {
  return (
    <div className="not-prose my-10 grid gap-4 md:-mx-10" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(200px, 1fr))` }}>
      {columns.map((c, i) => (
        <div key={c.title} className="rounded-2xl border-2 border-ink/10 bg-card p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="display text-xl font-semibold text-ink">{c.title}</p>
            {c.tag && (
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${i === 0 ? "bg-ink text-paper" : i === 1 ? "bg-sage text-white" : "bg-accent text-white"}`}
              >
                {c.tag}
              </span>
            )}
          </div>
          <ul className="mt-3 space-y-2 text-[14.5px] text-ink-soft">
            {c.points.map((p) => (
              <li key={p} className="flex gap-2">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
