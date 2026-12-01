import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
};

export function CtaButton({ href, children, variant = "primary", className = "", onMouseEnter, onMouseLeave }: Props) {
  const external = href.startsWith("http");
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";
  const styles =
    variant === "primary"
      ? "border-2 border-ink bg-accent text-white shadow-[var(--shadow-pop)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#14213d] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
      : "border-2 border-ink/15 bg-card text-ink hover:border-ink";
  return (
    <a
      href={href}
      className={`${base} ${styles} ${className}`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      {...(external ? { rel: "noopener" } : {})}
    >
      {children}
      <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">
        →
      </span>
    </a>
  );
}
