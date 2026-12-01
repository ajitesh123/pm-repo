"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type Item = { href: string; label: string };

export function MobileMenu({ primary, guides }: { primary: Item[]; guides: Item[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="grid h-11 w-11 place-items-center rounded-full text-ink hover:bg-card"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          <motion.path animate={open ? { d: "M6 6 18 18" } : { d: "M4 7 20 7" }} transition={{ duration: reduce ? 0 : 0.2 }} />
          <motion.path animate={{ opacity: open ? 0 : 1 }} d="M4 12h16" transition={{ duration: reduce ? 0 : 0.15 }} />
          <motion.path animate={open ? { d: "M6 18 18 6" } : { d: "M4 17 20 17" }} transition={{ duration: reduce ? 0 : 0.2 }} />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full z-50 h-[calc(100dvh-4rem)] overflow-y-auto border-t border-ink/10 bg-paper px-5 pt-6 pb-10"
          >
            <ul className="space-y-1">
              {primary.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={reduce ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.03 * i }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="display block rounded-2xl px-3 py-3 text-2xl font-semibold text-ink hover:bg-card"
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            {guides.length > 0 && (
              <>
                <p className="mt-8 px-3 text-xs font-semibold tracking-[0.16em] text-muted uppercase">Guides</p>
                <ul className="mt-2 grid grid-cols-2 gap-2">
                  {guides.map((g) => (
                    <li key={g.href}>
                      <Link
                        href={g.href}
                        onClick={() => setOpen(false)}
                        className="block rounded-xl border-2 border-ink/10 bg-card px-3 py-3 font-medium text-ink"
                      >
                        {g.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
