"use client";

import { useEffect, useRef } from "react";
import { GridPattern } from "./GridPattern";
import styles from "./AuroraBackground.module.css";

// Adapted from https://ui.aceternity.com/registry/aurora-background.json.
// Translate the two gradient layers instead of repainting a fixed, blurred background.
export function AuroraBackground({tone}: {tone:"hero"|"pearl"|"polar"|"dusk"}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const background = ref.current;
    if (!background) return;

    let visible = false;
    const sync = () => background.toggleAttribute("data-moving", visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(background);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return <div ref={ref} data-aurora={tone} className={`${styles.aurora} ${styles[tone]}`} aria-hidden="true">
    <div className={styles.curtain} />
    {tone === "pearl" && <GridPattern width={54} height={54} className={styles.grid} />}
  </div>;
}
