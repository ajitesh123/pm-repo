import type { ReactNode } from "react";

const VARIANTS = {
  tip: { label: "Tip", icon: "✦", className: "border-sage bg-sage-soft" },
  insight: { label: "Insight", icon: "◆", className: "border-butter bg-butter-soft" },
  warning: { label: "Watch out", icon: "!", className: "border-accent bg-accent-soft" },
  mistake: { label: "Common mistake", icon: "✕", className: "border-ink bg-paper-deep" },
} as const;

type Props = { type?: keyof typeof VARIANTS; title?: string; children: ReactNode };

export function Callout({ type = "tip", title, children }: Props) {
  const v = VARIANTS[type];
  return (
    <aside className={`not-prose my-8 rounded-2xl border-l-4 px-5 py-4 ${v.className}`} role="note">
      <p className="flex items-center gap-2 text-[13px] font-semibold tracking-wide text-ink uppercase">
        <span aria-hidden className="grid h-5 w-5 place-items-center rounded-full bg-ink text-[10px] text-paper">
          {v.icon}
        </span>
        {title ?? v.label}
      </p>
      <div className="mt-2 text-[16px] leading-relaxed text-ink [&_p+p]:mt-2 [&_strong]:font-semibold">{children}</div>
    </aside>
  );
}
