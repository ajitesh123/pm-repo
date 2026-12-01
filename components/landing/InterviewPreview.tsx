"use client";

import { CaseBoard } from "./interview-preview/CaseBoard";
import { InterviewerAvatar } from "./interview-preview/InterviewerAvatar";
import { useDemoPlayback } from "./interview-preview/useDemoPlayback";
import sequence from "./interview-preview/sequence.json";
import styles from "./interview-preview/preview.module.css";

function formatTime(seconds: number) {
  return `0:${Math.floor(seconds).toString().padStart(2, "0")}`;
}

export function InterviewPreview() {
  const demo = useDemoPlayback();

  return (
    <div
      ref={demo.containerRef}
      className={styles.preview}
      data-playing={demo.playing}
      data-phase={demo.phase.id}
      data-time={demo.time.toFixed(2)}
      role="region"
      aria-label="Animated PM interview preview"
    >
      <div className={styles.header}>
        <span className={styles.headerTitle}>
          <span className={styles.headerDot} />
          Root cause · feed impressions
        </span>
        <span className={styles.previewLabel}>Illustrative demo</span>
      </div>

      <div className={styles.stage}>
        <div className={styles.interviewer} data-speaking={demo.speaking}>
          <InterviewerAvatar speaking={demo.speaking} mouthOpen={demo.mouthOpen} />
          <div className={styles.identity}>
            <p className={styles.interviewerName}>Ben</p>
            <p className={styles.interviewerRole}>AI interviewer</p>
            <p className={styles.speakerState}>{demo.speaking ? "Speaking" : "Listening"}</p>
          </div>
        </div>
        <CaseBoard phaseIndex={demo.phaseIndex} time={demo.time} instant={demo.manual || demo.reduced} />
      </div>

      <div className={styles.caption}>
        <div className={styles.captionLabel}>
          <span />
          Ben, AI PM interviewer
        </div>
        <p>{demo.phase.caption}</p>
      </div>
      <p className={styles.srOnly} aria-live="polite">
        {demo.phase.caption}
      </p>

      <div className={styles.controls}>
        <span className={styles.timer} aria-hidden="true">
          {formatTime(demo.time)} / {formatTime(sequence.duration)}
        </span>
        <button type="button" onClick={demo.replay} className={styles.iconButton} aria-label="Replay interview preview">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 8a8 8 0 1 1-1 7M5 3v5h5" />
          </svg>
        </button>
        <button
          type="button"
          onClick={demo.togglePlay}
          className={styles.iconButton}
          aria-label={demo.playing ? "Pause interview preview" : "Play interview preview"}
          aria-pressed={demo.playing}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {demo.playing ? <path d="M8 5v14M16 5v14" /> : <path d="m7 4 13 8-13 8Z" />}
          </svg>
        </button>
      </div>

      <nav className={styles.chapters} aria-label="Preview chapters">
        {sequence.phases.map((phase, index) => {
          const span = phase.end - phase.start;
          const progress = index < demo.phaseIndex ? 1 : index === demo.phaseIndex ? (demo.time - phase.start) / span : 0;
          return (
            <button
              key={phase.id}
              type="button"
              onClick={() => demo.seekChapter(index)}
              aria-label={`Show ${phase.label.toLowerCase()}`}
              aria-pressed={index === demo.phaseIndex}
            >
              <span className={styles.chapterProgress} style={{ width: `${Math.min(100, Math.max(0, progress * 100))}%` }} />
              {phase.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
