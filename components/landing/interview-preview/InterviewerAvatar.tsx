import styles from "./preview.module.css";

const INK = "#14213d";
const CREAM = "#fffaf0";
const FEATHER = "#d9c2a0";
const BUTTER = "#f2c94c";
const PINK = "#f3b69b";

type Props = {
  speaking: boolean;
  mouthOpen: boolean;
};

/** Tight crop of Ben. Same head as the hero owl. The tufts stay still, and the lanyard is out of frame. */
export function InterviewerAvatar({ speaking, mouthOpen }: Props) {
  return (
    <div className={styles.avatar} data-speaking={speaking} data-mouth={mouthOpen ? "open" : "closed"}>
      <svg viewBox="52 40 176 180" role="img" aria-label={speaking ? "Ben speaking" : "Ben, the interviewer"} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <title>Ben</title>

        <path d="M82 110 66 58q24 6 40 34" fill={FEATHER} stroke={INK} strokeWidth="3" />
        <path d="M164 100 196 50q4 32-6 56" fill={FEATHER} stroke={INK} strokeWidth="3" />

        <path d="M66 146c-2-40 30-70 74-70 46-1 76 28 75 68 0 38-32 64-76 64-42 0-72-24-73-62Z" fill={FEATHER} stroke={INK} strokeWidth="3" />
        <path d="M139 120c-8-14-24-20-40-16-18 6-26 24-22 42 6 22 30 34 62 24 32 10 56-2 62-24 4-18-4-36-22-42-16-4-32 2-40 16Z" fill={CREAM} stroke={INK} strokeWidth="2.4" />
        <ellipse cx="90" cy="168" rx="10" ry="6" fill={PINK} opacity="0.6" />
        <ellipse cx="188" cy="168" rx="10" ry="6" fill={PINK} opacity="0.6" />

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

        <g opacity={mouthOpen ? 0 : 1}>
          <path d="M130 160q9-5 18 0l-9 16Z" fill={BUTTER} stroke={INK} strokeWidth="2.2" />
        </g>
        <g opacity={mouthOpen ? 1 : 0}>
          <path d="M130 158q9-5 18 0l-9 9Z" fill={BUTTER} stroke={INK} strokeWidth="2.2" />
          <path d="M131 168h16l-8 9Z" fill={INK} />
          <path d="M133 172q6 2 12 0l-6 8Z" fill={BUTTER} stroke={INK} strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}
