"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PmOwl } from "@/components/mascot/PmOwl";
import { useMascotMotion } from "@/components/mascot/MascotMotion";

type Props = { href: string; label?: string; threshold?: number; hideFromId?: string; hideWhileVisibleId?: string };

export function PeekingMascot({ href, label = "Want to try a live round?", threshold = 0.9, hideFromId, hideWhileVisibleId }: Props) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const { paused, reduced } = useMascotMotion();
  const still = paused || reduced;

  useEffect(() => {
    const stopAt = hideFromId ? document.getElementById(hideFromId) : null;
    const keepClear = hideWhileVisibleId ? document.getElementById(hideWhileVisibleId) : null;
    const onScroll = () => {
      const pastStart = window.scrollY > window.innerHeight * threshold;
      const reachedStop = stopAt ? stopAt.getBoundingClientRect().top < window.innerHeight : false;
      const clearRect = keepClear?.getBoundingClientRect();
      const coveringDemo = clearRect ? clearRect.top < window.innerHeight && clearRect.bottom > 0 : false;
      setVisible(pastStart && !reachedStop && !coveringDemo);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [threshold, hideFromId, hideWhileVisibleId]);

  return (
    <AnimatePresence>
      {visible && !dismissed && (
        <motion.div
          className="fixed right-4 bottom-3 z-50 hidden items-end gap-3 md:flex"
          initial={still ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: still ? 0 : 0.3 }}
        >
          <motion.div
            initial={false}
            className="relative mb-6 rounded-2xl border-2 border-ink bg-card px-4 py-3 text-sm shadow-[var(--shadow-pop)]"
          >
            <button
              type="button"
              onClick={() => setDismissed(true)}
              className="absolute -top-2.5 -right-2.5 grid h-6 w-6 place-items-center rounded-full border-2 border-ink bg-paper text-xs leading-none"
              aria-label="Dismiss"
            >
              ×
            </button>
            <p className="font-medium text-ink">{label}</p>
            <a
              href={href}
              className="mt-1 inline-flex items-center gap-1 font-semibold text-accent-deep underline decoration-2 underline-offset-4"
            >
              Start a mock interview →
            </a>
          </motion.div>
          <PmOwl className="h-44 w-32" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
