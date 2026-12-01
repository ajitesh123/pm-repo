import type { ReactNode } from "react";

type Props = {
  number?: number | string;
  kind?: string;
  title: string;
  subtitle?: string;
  takeaway?: string;
  source?: string;
  wide?: boolean;
  children: ReactNode;
};

export function ExhibitFrame({ number, kind = "Exhibit", title, subtitle, takeaway, source, wide, children }: Props) {
  return (
    <figure
      className={`not-prose my-10 overflow-hidden rounded-3xl border-2 border-ink bg-card shadow-[6px_6px_0_0_#14213d] ${wide ? "md:-mx-10" : ""}`}
    >
      <div className="border-b-2 border-ink bg-paper-deep px-5 py-3">
        <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-accent-deep uppercase">
          {kind}
          {number !== undefined ? ` ${number}` : ""}
        </p>
        <p className="mt-0.5 text-[17px] font-semibold text-ink">{title}</p>
        {subtitle && <p className="text-sm text-ink-soft">{subtitle}</p>}
      </div>
      <div className="px-5 py-5">{children}</div>
      {(takeaway || source) && (
        <figcaption className="border-t border-ink/10 px-5 py-4">
          {takeaway && (
            <p className="rounded-xl bg-butter-soft px-4 py-3 text-[15px] leading-relaxed text-ink">
              <span className="mr-2 font-mono text-xs font-semibold tracking-wider text-accent-deep uppercase">So what</span>
              {takeaway}
            </p>
          )}
          {source && <p className={`text-xs text-muted ${takeaway ? "mt-3" : ""}`}>Source: {source}</p>}
        </figcaption>
      )}
    </figure>
  );
}

export function formatValue(value: number, { prefix = "", unit = "", decimals }: { prefix?: string; unit?: string; decimals?: number }) {
  const abs = Math.abs(value).toLocaleString("en-US", {
    minimumFractionDigits: decimals ?? 0,
    maximumFractionDigits: decimals ?? 2,
  });
  return `${value < 0 ? "-" : ""}${prefix}${abs}${unit}`;
}
