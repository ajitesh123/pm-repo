import Link from "next/link";
import type { ReactNode } from "react";

const LEGAL_LINKS = [
  { href: "/terms", label: "Terms of use" },
  { href: "/privacy", label: "Privacy policy" },
  { href: "/editorial-policy", label: "Editorial policy" },
];

export function LegalPage({
  title,
  updated,
  current,
  children,
}: {
  title: string;
  updated: string;
  current: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto grid max-w-5xl grid-cols-[minmax(0,1fr)] gap-10 px-5 pt-14 md:grid-cols-[200px_minmax(0,1fr)]">
      <nav aria-label="Legal" className="md:pt-24">
        <ul className="flex flex-wrap gap-2 md:sticky md:top-28 md:flex-col md:gap-1">
          {LEGAL_LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={l.href === current ? "page" : undefined}
                className={`block rounded-full px-4 py-2 text-sm font-medium transition md:rounded-xl ${
                  l.href === current ? "bg-ink text-paper" : "text-ink-soft hover:bg-card hover:text-ink"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <article>
        <h1 className="display text-[2.3rem] leading-tight font-semibold sm:text-[3rem]">{title}</h1>
        <p className="mt-3 text-sm text-muted">Last updated {updated}</p>
        <div className="prose-pm mt-8 text-[1.0625rem]">{children}</div>
      </article>
    </div>
  );
}
