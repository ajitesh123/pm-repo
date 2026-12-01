"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import { useMascotMotion } from "@/components/mascot/MascotMotion";

const INK = "#14213d";
const CREAM = "#fffaf0";
const FEATHER = "#d9c2a0";
const FEATHER_DEEP = "#b99a72";
const ACCENT = "#5b5bd6";
const BUTTER = "#f2c94c";
const PINK = "#f3b69b";

type Props = {
  className?: string;
  title?: string;
  preserveAspectRatio?: string;
};

/**
 * Ben, a paper-and-ink owl who runs your PM interview. He wears round spectacles and a
 * PM lanyard, and holds a sticky note with your metric on it. Only the right ear tuft
 * flicks, then the beak opens once, in each phrase. The body stays still.
 */
export function PmOwl({ className = "", title, preserveAspectRatio = "xMidYMid meet" }: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref);
  const { paused, reduced } = useMascotMotion();

  return (
    <svg
      ref={ref}
      viewBox="0 0 280 370"
      preserveAspectRatio={preserveAspectRatio}
      className={`pm-mascot ${className}`}
      data-paused={paused || reduced || !inView}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {title ? <title>{title}</title> : null}

      <ellipse cx="140" cy="352" rx="72" ry="7" fill={INK} opacity="0.08" />
      <path d="M78 352q30 4 52 1m20 1q24 0 48-3" stroke={INK} strokeWidth="1.5" opacity="0.2" />

      {/* Body: a slightly uneven egg, so it reads as drawn by hand. */}
      <path d="M80 176c-12 52-6 118 22 152 24 14 58 14 80-1 28-32 34-100 20-151Z" fill={FEATHER} stroke={INK} strokeWidth="3" />
      <path d="M104 214c-12 42-8 86 36 110 42-22 46-68 34-110-22-12-48-12-70 0Z" fill={CREAM} stroke={INK} strokeWidth="2.4" />
      <g stroke={INK} strokeWidth="1.8" opacity="0.28">
        <path d="m116 244 q6 7 12 0 q6 7 12 0 q6 7 12 0 q6 7 12 0" />
        <path d="m120 268 q6 7 12 0 q6 7 12 0 q6 7 12 0" />
        <path d="m126 292 q6 7 12 0 q6 7 12 0" />
      </g>

      {/* Left wing rests at the side. */}
      <path d="M86 204c-20 30-20 84 2 114 14-30 16-74 8-110Z" fill={FEATHER_DEEP} stroke={INK} strokeWidth="2.8" />
      <path d="m84 240 8 8m-10 14 10 8m-8 14 8 6" stroke={INK} strokeWidth="1.6" opacity="0.35" />

      {/* The lanyard and badge. */}
      <path d="M108 196 139 250l31-54" stroke={ACCENT} strokeWidth="3.2" />
      <rect x="122" y="248" width="34" height="24" rx="5" fill={CREAM} stroke={INK} strokeWidth="2.4" transform="rotate(-4 139 260)" />
      <text x="139" y="265" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-jetbrains), monospace" fill={INK} transform="rotate(-4 139 260)">
        PM
      </text>

      {/* The left ear tuft is still. */}
      <path d="M82 110 66 58q24 6 40 34" fill={FEATHER} stroke={INK} strokeWidth="3" />
      <path d="m75 72 9 16" stroke={INK} strokeWidth="1.6" opacity="0.4" />

      {/* Move the tuft's joint to (0, 0), so the pivot stays stable at every size. */}
      <g transform="translate(176 96)">
        <g className="mascot-flick">
          <path d="M-12 4 20-46Q24-14 14 10" fill={FEATHER} stroke={INK} strokeWidth="3" />
          <path d="m9-30-4 18" stroke={INK} strokeWidth="1.6" opacity="0.4" />
        </g>
      </g>
      <g className="mascot-flick-marks" stroke={ACCENT} strokeWidth="2.8">
        <path d="m214 44 8-9m-2 26 12-1" />
      </g>

      {/* Head: a round dome with the classic owl face disc. */}
      <path d="M66 146c-2-40 30-70 74-70 46-1 76 28 75 68 0 38-32 64-76 64-42 0-72-24-73-62Z" fill={FEATHER} stroke={INK} strokeWidth="3" />
      <path d="M139 120c-8-14-24-20-40-16-18 6-26 24-22 42 6 22 30 34 62 24 32 10 56-2 62-24 4-18-4-36-22-42-16-4-32 2-40 16Z" fill={CREAM} stroke={INK} strokeWidth="2.4" />
      <path d="m124 86 6 10m10-12v12m10-9-5 10" stroke={INK} strokeWidth="1.8" opacity="0.35" />
      <ellipse cx="90" cy="168" rx="10" ry="6" fill={PINK} opacity="0.6" />
      <ellipse cx="188" cy="168" rx="10" ry="6" fill={PINK} opacity="0.6" />

      {/* Big round spectacles, slightly different sizes. */}
      <g fill={INK}>
        <ellipse cx="110" cy="142" rx="7" ry="8" />
        <ellipse cx="168" cy="141" rx="7" ry="8" />
      </g>
      <g fill={CREAM}>
        <circle cx="112.4" cy="138.6" r="2.3" />
        <circle cx="170.4" cy="137.6" r="2.3" />
      </g>
      <g stroke={INK} strokeWidth="2.8">
        <path d="M132 142c0 13-9 22-22 22-12 0-22-9-22-21 0-13 9-23 22-23 13-1 22 9 22 22Z" />
        <path d="M190 141c1 13-9 22-22 22s-22-9-22-22c0-12 9-22 22-22 13-1 22 9 22 22Z" />
        <path d="M132 139q7-6 14 0m-58 0-14-4m116 2 14-5" />
      </g>
      <path d="m96 112 22-5m42 4 22 3" stroke={INK} strokeWidth="2.6" />

      {/* Beak: closed, then open for one beat. */}
      <g className="mascot-mouth-closed">
        <path d="M130 160q9-5 18 0l-9 16Z" fill={BUTTER} stroke={INK} strokeWidth="2.2" />
      </g>
      <g className="mascot-mouth-open">
        <path d="M130 158q9-5 18 0l-9 9Z" fill={BUTTER} stroke={INK} strokeWidth="2.2" />
        <path d="M131 168h16l-8 9Z" fill={INK} />
        <path d="M133 172q6 2 12 0l-6 8Z" fill={BUTTER} stroke={INK} strokeWidth="2" />
      </g>

      {/* Right wing holds a sticky note with tonight's metric. */}
      <g transform="translate(14 -8) rotate(7 214 250)">
        <path d="M188 212q28-3 54 0l1 54q-27 3-55 0Z" fill={BUTTER} stroke={INK} strokeWidth="2.8" />
        <path d="M188 212q28-3 54 0l-1 9q-26-2-53 0Z" fill={INK} opacity="0.12" />
        <text x="215" y="236" textAnchor="middle" fontSize="10" fontFamily="var(--font-jetbrains), monospace" fill={INK}>
          DAU
        </text>
        <path d="m196 256 10-8 9 4 12-14" stroke={ACCENT} strokeWidth="2.6" />
        <path d="m222 238 6 0-1 6" stroke={ACCENT} strokeWidth="2.6" />
      </g>
      <path d="M196 204c22 16 30 44 20 70l-18-4c6-22 4-44-6-60Z" fill={FEATHER_DEEP} stroke={INK} strokeWidth="2.8" />
      <path d="M210 262c-9-3-17 3-15 11 2 7 13 9 18 3 5-6 2-12-3-14Z" fill={FEATHER} stroke={INK} strokeWidth="2.6" />

      {/* Feet stay planted; the full silhouette fits the viewBox. */}
      <g stroke={INK} strokeWidth="2.8">
        <path d="M114 330c-6 8-14 12-20 14m20-14c-2 8-2 14 0 18m0-18c4 8 10 12 16 13" />
        <path d="M164 330c6 8 14 12 20 14m-20-14c2 8 2 14 0 18m0-18c-4 8-10 12-16 13" />
      </g>
    </svg>
  );
}
