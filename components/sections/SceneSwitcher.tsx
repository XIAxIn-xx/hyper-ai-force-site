"use client";

import Image from "next/image";
import { useState, useRef } from "react";
import { Minus, Plus } from "lucide-react";
import styles from "./HomeStory.module.css";

type Scene = { title: string; body: string; src: string; width: number; height: number };

export function SceneSwitcher({ scenes }: { scenes: Scene[] }) {
  const [active, setActive] = useState(0);
  const start = useRef(0);
  return <div className={styles.sceneStage}>
    <div className={styles.scenePhoto}
      onTouchStart={event => { start.current = event.touches[0].clientX; }}
      onTouchEnd={event => {
        const distance = start.current - event.changedTouches[0].clientX;
        if (Math.abs(distance) > 55) setActive((active + Math.sign(distance) + scenes.length) % scenes.length);
      }}>
      {scenes.map(({ src, title, width, height }, i) =>
        <Image key={src} unoptimized src={src} alt={title} width={width} height={height} aria-hidden={active !== i} />)}
      <span aria-hidden="true">0{active + 1} / 0{scenes.length}</span>
    </div>
    <div className="scene-switch">
      {scenes.map(({ title, body }, i) => {
        const Icon = i === active ? Minus : Plus;
        return <article key={title}>
          <h3><button aria-controls={`scene-${i}`} aria-expanded={i === active} aria-disabled={i === active} onClick={() => setActive(i)}>
            <span className={styles.index}>0{i + 1}</span>{title}<Icon size={18} aria-hidden="true" />
          </button></h3>
          <div id={`scene-${i}`} aria-hidden={active !== i}><p>{body}</p></div>
        </article>;
      })}
    </div>
  </div>;
}
