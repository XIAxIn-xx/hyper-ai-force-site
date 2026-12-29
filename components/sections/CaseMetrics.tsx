"use client";

import { useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { NumberTicker } from "@/components/ui/lab/NumberTicker";
import type { HyperContent } from "@/data/hyper";
import styles from "./CaseMetrics.module.css";

export function CaseMetrics({ metrics }: { metrics: HyperContent["caseStudy"]["metrics"] }) {
  const ref = useRef<HTMLDListElement>(null);
  const visible = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  return <dl ref={ref} className={styles.metrics}>
    {metrics.map(({ value, label }, index) => {
      const percent = Number(value.match(/\d+/)?.[0]);
      const delay = index * .14;
      return <div key={label}>
        <dt>{label}</dt>
        <dd aria-label={value}>
          <svg viewBox="0 0 160 160" fill="none" aria-hidden="true">
            <circle cx="80" cy="80" r="76" stroke="#95a3b2" strokeWidth="4" pathLength="100" strokeDasharray=".12 1.88" />
            <circle cx="80" cy="80" r="65" stroke="#dce4eb" strokeWidth="7" />
            <circle cx="80" cy="80" r="65" stroke="var(--brand-orange)" strokeWidth="7" strokeLinecap="round"
              pathLength="100" strokeDasharray="100" transform="rotate(-90 80 80)"
              strokeDashoffset={100 - percent} className={styles.arc}
              style={{ animationPlayState: visible ? "running" : "paused", animationDelay: delay + "s" }} />
          </svg>
          <span aria-hidden="true">{value[0]}{reduced ? percent : <NumberTicker value={percent} delay={delay} />}%</span>
        </dd>
      </div>;
    })}
  </dl>;
}
