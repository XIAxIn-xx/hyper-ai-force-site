"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { productModels, productName, productSlugs } from "@/data/products";
import type { Locale } from "@/data/hyper";
import styles from "./HomeMatrix.module.css";

const editions = { en: ["Legged", "Wheeled"], "zh-cn": ["点足版", "轮足版"], "zh-hk": ["點足版", "輪足版"] };
const models = ["legged", "wheeled", "sphere", "platform"];

function Exhibit({ name }: { name: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const controller = new AbortController();
    const signal = controller.signal;
    const button = el.closest("button")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let resize: ResizeObserver | undefined;
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      try {
        const { createRenderer } = await import("../products/modelRenderer");
        signal.throwIfAborted();
        const render = await createRenderer(el, name, signal);
        signal.throwIfAborted();
        const sphere = name === "sphere";
        const start = sphere ? .42 : name === "platform" ? .96 : Math.PI - .72;
        let yaw = start, target = start;
        const draw = () => {
          yaw += (target - yaw) * .17;
          render(yaw, .21, sphere ? 1.27 : name === "platform" ? .94 : 1.09);
          frame = Math.abs(target - yaw) > .002 ? requestAnimationFrame(draw) : 0;
        };
        const turn = (delta: number) => {
          target = start + (reduced.matches ? 0 : delta);
          if (!frame) frame = requestAnimationFrame(draw);
        };
        button.addEventListener("pointermove", e => {
          if (e.pointerType !== "mouse") return;
          const box = button.getBoundingClientRect();
          turn(((e.clientX - box.left) / box.width - .5) * .65);
        }, { signal });
        button.addEventListener("pointerleave", () => turn(0), { signal });
        el.addEventListener("webglcontextlost", () => setReady(false), { signal });
        resize = new ResizeObserver(() => { if (!frame) draw(); });
        resize.observe(el);
        draw();
        setReady(true);
      } catch { /* Keep the poster when WebGL or a model is unavailable. */ }
    }, { rootMargin: "180px" });
    observer.observe(el);
    return () => {
      observer.disconnect();
      resize?.disconnect();
      cancelAnimationFrame(frame);
      controller.abort();
    };
  }, [name]);

  if (name === "platform") return <div className={styles.model}>
    <canvas ref={canvas} />
    {!ready && <div className={styles.vehicle}>
    <Image unoptimized fill alt="" src="/images/products/force-06/platform.webp" />
    </div>}
  </div>;
  return <div className={styles.model}>
    {!ready && <Image unoptimized fill alt="" src={`/models/${name}.webp`} />}
    <canvas ref={canvas} />
  </div>;
}

export function HomeMatrix({ locale, children }: { locale: Locale; children: ReactNode[] }) {
  const [active, setActive] = useState(0);
  return <>
    <div className={styles.room}>
      <div className={styles.wall} aria-hidden="true" />
      {[0, 2].map(offset => <div key={offset} className={styles.shelf}>
        {models.slice(offset, offset + 2).map((name, i) => {
          const index = offset + i;
          const slug = productSlugs[Math.max(0, index - 1)];
          const edition = editions[locale][index];
          return <button key={name} className={styles[name]} aria-pressed={index === active}
            aria-label={[productName(locale, slug), edition].join(" ").trim()}
            onPointerEnter={e => { if (e.pointerType === "mouse") setActive(index); }}
            onFocus={() => setActive(index)} onClick={() => setActive(index)}>
            <Exhibit name={name} />
            <span>{productModels[slug]} {edition}</span>
          </button>;
        })}
      </div>)}
    </div>
    <div className={styles.details}>{children[active]}</div>
  </>;
}
