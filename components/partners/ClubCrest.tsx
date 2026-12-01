"use client";

import { motion, useReducedMotion } from "motion/react";
import type { Partner } from "@/lib/partners";

type Props = { partner: Pick<Partner, "monogram" | "color" | "name" | "logo" | "kind">; className?: string; delay?: number };

/**
 * A drawn shield with the club's monogram. The outline draws itself in when it
 * scrolls into view, then the fill and letters settle. Reduced motion: static.
 */
export function ClubCrest({ partner, className = "h-24 w-24", delay = 0 }: Props) {
  const reduce = useReducedMotion();
  const letters = partner.monogram;
  const fontSize = letters.length >= 4 ? 13 : letters.length === 3 ? 16.5 : 23;

  if (partner.logo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={partner.logo} alt={`${partner.name} logo`} className={`${className} object-contain`} />;
  }

  const draw = reduce
    ? {}
    : {
        initial: { pathLength: 0 },
        whileInView: { pathLength: 1 },
        viewport: { once: true },
        transition: { duration: 1.1, delay, ease: [0.65, 0, 0.35, 1] as const },
      };
  const fade = reduce
    ? {}
    : {
        initial: { opacity: 0, scale: 0.92 },
        whileInView: { opacity: 1, scale: 1 },
        viewport: { once: true },
        transition: { duration: 0.5, delay: delay + 0.7, ease: [0.22, 1, 0.36, 1] as const },
      };

  const shield = "M40 5 L71 15 C71 44 62 64 40 75 C18 64 9 44 9 15 Z";

  return (
    <svg viewBox="0 0 80 80" className={className} role="img" aria-label={`${partner.name} crest`}>
      <motion.path d={shield} fill={partner.color} style={{ transformOrigin: "40px 40px" }} {...fade} />
      <motion.path
        d={shield}
        fill="none"
        stroke="#14213d"
        strokeWidth="2.5"
        strokeLinejoin="round"
        {...draw}
      />
      <motion.path
        d="M18 22 L62 22"
        stroke="#fffcf5"
        strokeOpacity="0.55"
        strokeWidth="1.5"
        strokeLinecap="round"
        {...draw}
      />
      <motion.g {...fade} style={{ transformOrigin: "40px 44px" }}>
        <text
          x="40"
          y={46 + fontSize * 0.3}
          textAnchor="middle"
          fontFamily="var(--font-fraunces), Georgia, serif"
          fontWeight="700"
          fontSize={fontSize}
          letterSpacing="0.5"
          fill="#fffcf5"
        >
          {letters}
        </text>
        {partner.kind === "practice" ? (
          <path d="M30 60 q10 6 20 0" stroke="#fffcf5" strokeWidth="2" fill="none" strokeLinecap="round" />
        ) : (
          <g fill="#fffcf5" opacity="0.8">
            <circle cx="32" cy="61" r="1.6" />
            <circle cx="40" cy="63" r="1.6" />
            <circle cx="48" cy="61" r="1.6" />
          </g>
        )}
      </motion.g>
    </svg>
  );
}
