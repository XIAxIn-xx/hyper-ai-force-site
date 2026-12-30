"use client";

import { useRef, type CSSProperties } from "react";
import { useInView } from "framer-motion";
import styles from "./DeploymentStats.module.css";
import type { Locale } from "@/data/hyper";

// Mirrored trajectories keep the impact centered on each number.
const debris = Array.from({ length: 20 }, (_, i) => ({
  "--travel": ((i % 2 ? 1 : -1) * (1.05 + (i * 7 % 19) * .067)) + "em",
  "--lift": (-.12 - (i * 5 % 13) * .06) + "em",
  "--flight": (320 + i * 97 % 320) + "ms",
} as CSSProperties));

const labels = {
  en: ["HAiF deployments and testing", "Robots deployed", "Patrol missions", "Testing hours"],
  "zh-cn": ["HAiF 部署与测试数据", "机器人部署数量", "巡逻任务次数", "测试小时数"],
  "zh-hk": ["HAiF 部署與測試數據", "機器人部署數量", "巡邏任務次數", "測試小時數"]
};

export function DeploymentStats({ locale }: { locale: Locale }) {
  const [heading, ...metrics] = labels[locale];
  const ref = useRef<HTMLDListElement>(null);
  const visible = useInView(ref, { once: true, amount: .45 });
  return <div className={`section-shell ${styles.stats}`}>
    <h2>{heading}</h2>
    <dl ref={ref} data-active={visible}>
      {[200, 3000, 1000].map((value, index) => (
        <div key={value}>
          <dt>{metrics[index]}</dt>
          <dd aria-label={value.toLocaleString("en-US") + "+"}>
            <span className={styles.number} aria-hidden="true">
              {value.toLocaleString("en-US")}<sup>+</sup>
            </span>
            <span className={styles.impact} aria-hidden="true">
              {debris.map((style, i) => <span key={i} style={style} />)}
            </span>
          </dd>
          <i aria-hidden="true" />
        </div>
      ))}
    </dl>
  </div>;
}
