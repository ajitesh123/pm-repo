import sequence from "./sequence.json";
import styles from "./preview.module.css";

type Cues = {
  underline?: number;
  axis?: number;
  barOne?: number;
  barTwo?: number;
  accent?: number;
  arrow?: number;
};

const DRAW = { underline: 0.8, axis: 0.7, bar: 0.85, accent: 0.8, arrow: 0.7 };

function reveal(time: number, start: number, duration: number, instant: boolean) {
  if (instant) return 1;
  const x = Math.min(1, Math.max(0, (time - start) / duration));
  return 1 - (1 - x) ** 3;
}

function arrive(progress: number) {
  return Math.min(1, Math.max(0, (progress - 0.78) / 0.22));
}

function cues(index: number) {
  return sequence.phases[index].cues as Cues;
}

export function CaseBoard({ phaseIndex, time, instant }: { phaseIndex: number; time: number; instant: boolean }) {
  if (phaseIndex === 0) {
    const underline = reveal(time, cues(0).underline ?? 0, DRAW.underline, instant);
    return (
      <div className={`${styles.board} ${styles.promptBoard}`}>
        <p className={styles.boardEyebrow}>The question</p>
        <h3>Feed impressions fell</h3>
        <p className={styles.profitFigure}>8%</p>
        <p className={styles.handNote}>Where would you start?</p>
        <svg viewBox="0 0 220 16" className={styles.underline} aria-hidden="true">
          <path
            d="M4 11 C 48 4, 96 14, 150 7 S 204 5, 216 10"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="3.5"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - underline}
          />
        </svg>
      </div>
    );
  }

  const drawn = {
    axis: reveal(time, cues(1).axis ?? 0, DRAW.axis, instant),
    barOne: reveal(time, cues(1).barOne ?? 0, DRAW.bar, instant),
    barTwo: reveal(time, cues(1).barTwo ?? 0, DRAW.bar, instant),
    accent: reveal(time, cues(1).accent ?? 0, DRAW.accent, instant),
    arrow: reveal(time, cues(2).arrow ?? 0, DRAW.arrow, instant),
  };
  const pushback = phaseIndex >= 2;

  return (
    <div className={`${styles.board} ${styles.chartBoard}`} data-exhibit={drawn.barTwo > 0.2 ? "visible" : "drawing"}>
      <div className={styles.exhibitHeading}>
        <p className={styles.boardEyebrow}>Data sheet · cut 1</p>
        <span className={styles.illustrative}>Illustrative</span>
      </div>
      <h3>Is it one platform?</h3>
      <p className={styles.chartSubtitle}>Daily feed impressions, Android app</p>
      <svg
        viewBox="0 -8 340 204"
        className={styles.chart}
        role="img"
        aria-label="Illustrative chart. Daily Android feed impressions fell from 4.2 million last week to 3.4 million this week."
      >
        <path d="M36 28 H318 M36 93 H318" fill="none" stroke="var(--color-line)" strokeWidth="1" strokeDasharray="3 6" />
        <g fill="var(--color-muted)" fontSize="11" fontFamily="var(--font-sans)">
          <text x="30" y="32" textAnchor="end">5M</text>
          <text x="30" y="97" textAnchor="end">2.5M</text>
          <text x="30" y="162" textAnchor="end">0</text>
        </g>
        <path
          d="M36 20 V158 H318"
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - drawn.axis}
        />
        <g opacity={drawn.barOne === 0 ? 0 : 1} transform={`translate(0 158) scale(1 ${Math.max(drawn.barOne, 0.001)}) translate(0 -158)`}>
          <path d="M86 158 C 84 120, 88 70, 92 50 C 108 42, 136 44, 148 54 C 154 80, 156 130, 150 158 Z" fill="var(--color-sage-soft)" stroke="var(--color-ink)" strokeWidth="2" strokeLinejoin="round" />
          <path d="M104 150 L 110 72 M120 150 L 126 84 M134 148 L 138 100" fill="none" stroke="var(--color-sage)" strokeWidth="1.2" opacity="0.55" />
        </g>
        <g opacity={drawn.barTwo === 0 ? 0 : 1} transform={`translate(0 158) scale(1 ${Math.max(drawn.barTwo, 0.001)}) translate(0 -158)`}>
          <path d="M206 158 C 204 124, 208 92, 214 74 C 230 64, 258 66, 270 78 C 276 102, 278 136, 272 158 Z" fill="var(--color-butter)" stroke="var(--color-ink)" strokeWidth="2" strokeLinejoin="round" />
          <path d="M224 150 L 230 92 M240 150 L 246 104 M254 148 L 258 116" fill="none" stroke="var(--color-ink)" strokeWidth="1" opacity="0.16" />
        </g>
        <g fill="var(--color-ink)" fontFamily="var(--font-display)" fontSize="20" fontWeight="600">
          <text x="118" y="40" textAnchor="middle" opacity={arrive(drawn.barOne)}>4.2M</text>
          <text x="240" y="64" textAnchor="middle" opacity={arrive(drawn.barTwo)}>3.4M</text>
        </g>
        <g fill="var(--color-ink-soft)" fontFamily="var(--font-sans)" fontSize="12">
          <text x="118" y="180" textAnchor="middle">Last week</text>
          <text x="240" y="180" textAnchor="middle">This week</text>
        </g>
        <path
          d="M156 48 C 176 30, 198 34, 216 60 M 202 48 L 220 62 L 198 70"
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - drawn.accent}
        />
        <text
          x="168"
          y="22"
          fill="var(--color-accent-deep)"
          fontFamily="var(--font-serif)"
          fontStyle="italic"
          fontSize="15"
          opacity={arrive(drawn.accent)}
        >
          −19% on Android
        </text>
      </svg>
      <div className={styles.boardBottom}>
        {pushback && (
          <div className={styles.pushbackNote}>
            <svg viewBox="0 0 36 32" className={styles.arrow} aria-hidden="true">
              <path
                d="M3 22 C 12 20, 20 12, 31 7 M 20 5 L 32 6 L 26 16"
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - drawn.arrow}
              />
            </svg>
            <div>
              <strong>Release 7.4, Tuesday?</strong>
              <span>Does it explain all 8%?</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
