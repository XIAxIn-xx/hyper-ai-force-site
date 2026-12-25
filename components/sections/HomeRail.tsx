"use client";

import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { ArrowUp } from "lucide-react";
import styles from "./HomeStory.module.css";

export function HomeRail({ chapters, top }: { chapters: [string, string][]; top: string }) {
  const [active, setActive] = useState(-1);
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    const sections = chapters.map(([key]) => document.getElementById("home-" + key)!);
    const update = () => {
      const line = innerHeight * .43;
      setActive(sections.findIndex(el => {
        const rect = el.getBoundingClientRect();
        return rect.top <= line && rect.bottom > line;
      }));
    };
    update();
    window.addEventListener("scroll", update, { passive:true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [chapters]);
  return <>
    <motion.div className={styles.progress} style={{scaleX:scrollYProgress}} />
    {active >= 0 && <nav className={styles.rail}>
      {chapters.map(([key, label], i) => <a key={key} href={"#home-"+key} aria-current={active === i ? "location" : undefined}>
        <span>{label}</span>
      </a>)}
      <a href="#main-content" aria-label={top}><ArrowUp size={16} /></a>
    </nav>}
  </>;
}
