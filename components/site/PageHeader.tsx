import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function PageHeader({
  eyebrow,
  title,
  children,
  align = "center",
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  align?: "center" | "left";
}) {
  return (
    <header className={`relative ${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      <Reveal>
        <p className="text-xs font-semibold tracking-[0.16em] text-accent-deep uppercase">{eyebrow}</p>
        <h1 className="display mt-4 text-[2.3rem] leading-[1.06] font-semibold text-balance text-ink sm:text-[3.2rem]">
          {title}
        </h1>
        {children && (
          <div className={`mt-5 font-serif text-lg leading-relaxed text-ink-soft sm:text-xl ${align === "center" ? "mx-auto max-w-2xl" : ""}`}>
            {children}
          </div>
        )}
      </Reveal>
    </header>
  );
}
