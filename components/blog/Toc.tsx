"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/posts";

function useActiveHeading(ids: string[]) {
  const [active, setActive] = useState<string | undefined>(ids[0]);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const onScroll = () => {
      let current = els[0].id;
      for (const el of els) {
        if (el.getBoundingClientRect().top < 140) current = el.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ids]);
  return active;
}

function TocList({ items, active, onNavigate }: { items: TocItem[]; active?: string; onNavigate?: () => void }) {
  return (
    <ul className="space-y-1 text-[14px]">
      {items.map((item) => {
        const isActive = item.id === active;
        return (
          <li key={item.id} className={item.depth === 3 ? "pl-4" : ""}>
            <a
              href={`#${item.id}`}
              onClick={onNavigate}
              aria-current={isActive ? "location" : undefined}
              className={`block border-l-2 py-1 pl-3 leading-snug transition-colors ${
                isActive ? "border-accent font-semibold text-ink" : "border-ink/10 text-ink-soft hover:border-ink/40 hover:text-ink"
              }`}
            >
              {item.text}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function Toc({ items }: { items: TocItem[] }) {
  const active = useActiveHeading(items.map((i) => i.id));
  if (!items.length) return null;
  return (
    <nav aria-label="Table of contents">
      <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-muted uppercase">On this page</p>
      <TocList items={items} active={active} />
    </nav>
  );
}

export function MobileToc({ items }: { items: TocItem[] }) {
  const [open, setOpen] = useState(false);
  const active = useActiveHeading(items.map((i) => i.id));
  if (!items.length) return null;
  return (
    <details
      open={open}
      onToggle={(e) => setOpen((e.target as HTMLDetailsElement).open)}
      className="rounded-2xl border-2 border-ink/10 bg-card px-4 py-3 lg:hidden"
    >
      <summary className="cursor-pointer text-sm font-semibold text-ink">On this page</summary>
      <div className="mt-3">
        <TocList items={items} active={active} onNavigate={() => setOpen(false)} />
      </div>
    </details>
  );
}
