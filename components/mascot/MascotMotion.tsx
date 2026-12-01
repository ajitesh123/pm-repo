"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";

const MascotMotionContext = createContext({ paused: false, reduced: false, toggle: () => {} });

export function MascotMotionProvider({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion() === true;

  return (
    <MascotMotionContext.Provider value={{ paused, reduced, toggle: () => setPaused((value) => !value) }}>
      {children}
    </MascotMotionContext.Provider>
  );
}

export function useMascotMotion() {
  return useContext(MascotMotionContext);
}

export function MascotMotionToggle() {
  const { paused, reduced, toggle } = useMascotMotion();
  if (reduced) return null;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={paused ? "Play animations" : "Pause animations"}
      className="mascot-motion-toggle inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg px-3 text-xs text-ink-soft transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <svg viewBox="0 0 16 16" fill="none" className="h-3 w-3" aria-hidden="true">
        {paused ? (
          <path d="m5 3 7 5-7 5Z" fill="currentColor" />
        ) : (
          <path d="M5.5 3.5v9m5-9v9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        )}
      </svg>
      {paused ? "Play animation" : "Pause animation"}
    </button>
  );
}
