"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

export function Reveal({ children, className, delay = 0, y = 28 }: RevealProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(true);

  useEffect(() => {
    if (reduced) { setShown(true); return; }
    const el = ref.current;
    if (!el) return;
    if (el.querySelector(":scope > article")) el.dataset.glow = "";
    const rect = el.getBoundingClientRect();
    const belowFold = rect.top > window.innerHeight * 0.86;
    if (!belowFold) {
      setShown(true);
      return;
    }
    setShown(false);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.18 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <div
      ref={ref}
      className={className}
      data-reveal=""
      onPointerMove={event => {
        if (reduced || event.pointerType !== "mouse") return;
        const el = event.currentTarget;
        if (!el.matches("[data-glow]")) return;
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--glow-x", (event.clientX - rect.left) + "px");
        el.style.setProperty("--glow-y", (event.clientY - rect.top) + "px");
      }}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "translate3d(0,0,0)" : `translate3d(0,${y}px,0)`,
        transition: `opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`
      }}
    >
      {children}
    </div>
  );
}
