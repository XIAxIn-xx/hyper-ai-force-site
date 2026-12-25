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
    let observer: IntersectionObserver;
    const observe = () => {
      observer?.disconnect();
      const line = Math.round(innerHeight * .43);
      observer = new IntersectionObserver(entries => {
        const current = entries.find(entry => entry.isIntersecting);
        setActive(previous => current ? sections.indexOf(current.target as HTMLElement)
          : entries.some(entry => entry.target === sections[previous]) ? -1 : previous);
      }, { rootMargin: `-${line}px 0px -${innerHeight-line-1}px 0px` });
      sections.forEach(section => observer.observe(section));
    };
    observe();
    window.addEventListener("resize", observe);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", observe);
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
