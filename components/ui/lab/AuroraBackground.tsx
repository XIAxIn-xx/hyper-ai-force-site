import { GridPattern } from "./GridPattern";
import styles from "./AuroraBackground.module.css";

// Adapted from https://ui.aceternity.com/registry/aurora-background.json.
// Translate the two gradient layers instead of repainting a fixed, blurred background.
export function AuroraBackground({tone}: {tone:"hero"|"pearl"|"polar"|"dusk"}) {
  return <div className={`${styles.aurora} ${styles[tone]}`} aria-hidden="true">
    <div className={styles.curtain} />
    {tone === "pearl" && <GridPattern width={54} height={54} className={styles.grid} />}
  </div>;
}
