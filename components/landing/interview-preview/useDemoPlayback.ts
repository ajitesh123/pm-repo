"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { useMascotMotion } from "@/components/mascot/MascotMotion";
import sequence from "./sequence.json";

export function useDemoPlayback() {
  const containerRef = useRef<HTMLDivElement>(null);
  const position = useRef(0);
  const inView = useInView(containerRef, { amount: 0.2 });
  const reduced = useReducedMotion() === true;
  const { paused: motionPaused } = useMascotMotion();
  const [time, setTime] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manual, setManual] = useState(false);
  const [userStarted, setUserStarted] = useState(false);
  const [visible, setVisible] = useState(true);
  const playing = inView && visible && !paused && !motionPaused && (!reduced || userStarted);

  useEffect(() => {
    const onVisibility = () => setVisible(!document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let previous = performance.now();
    let lastPaint = 0;
    const tick = (now: number) => {
      position.current = (position.current + (now - previous) / 1000) % sequence.duration;
      previous = now;
      if (now - lastPaint >= 40) {
        setTime(position.current);
        lastPaint = now;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  function seekChapter(index: number) {
    const phase = sequence.phases[index];
    const settled = Math.max(phase.start, phase.speechEnd - 0.05);
    position.current = settled;
    setTime(settled);
    setPaused(true);
    setManual(true);
  }

  function togglePlay() {
    if (playing) {
      setPaused(true);
      return;
    }
    setManual(false);
    setUserStarted(true);
    setPaused(false);
  }

  function replay() {
    position.current = 0;
    setTime(0);
    setManual(false);
    setUserStarted(true);
    setPaused(false);
  }

  const phaseIndex = Math.max(0, sequence.phases.findLastIndex((phase) => time >= phase.start));
  const phase = sequence.phases[phaseIndex];
  const speaking = playing && time >= phase.speechStart && time < phase.speechEnd;
  const mouthOpen = speaking && Math.floor(time * 2.4) % 2 === 1;

  return {
    containerRef,
    time,
    playing,
    reduced,
    manual,
    phase,
    phaseIndex,
    speaking,
    mouthOpen,
    seekChapter,
    togglePlay,
    replay,
  };
}
