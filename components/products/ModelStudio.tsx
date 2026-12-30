"use client";

import { useEffect, useRef, useState } from "react";
import { Box, Minus, Pause, Play, Plus, RotateCcw, X } from "lucide-react";
import Image from "next/image";
import { productName, type ProductSlug } from "@/data/products";
import { force06Applications, force06Image, getForce06 } from "@/data/force06";
import type { Locale } from "@/data/hyper";
import styles from "./ModelStudio.module.css";

const labels = {
  en: ["View in 3D", "Gallery", "Legged", "Wheeled", "Drag to rotate", "Reset", "Rotate", "Close", "Loading…", "3D unavailable", "Zoom in", "Zoom out"],
  "zh-cn": ["查看 3D", "场景图集", "点足版", "轮足版", "拖动旋转", "复位", "自动旋转", "关闭", "加载中…", "当前无法显示 3D", "放大", "缩小"],
  "zh-hk": ["查看 3D", "場景圖集", "點足版", "輪足版", "拖動旋轉", "復位", "自動旋轉", "關閉", "載入中…", "暫時無法顯示 3D", "放大", "縮小"]
};

function Viewer({ name, words }: { name: string; words: string[] }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState("loading");
  const [spin, setSpin] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches);
  const initial = () => ({ yaw: name === "sphere" ? .42 : name === "platform" ? .96 : .72, pitch: .21, zoom: 1 });
  const camera = useRef(initial());
  const draw = useRef(() => {});
  const point = useRef([0, 0]);
  useEffect(() => {
    const el = canvas.current!;
    const controller = new AbortController();
    const resize = new ResizeObserver(() => draw.current());
    const failed = () => { if (!controller.signal.aborted) setStatus("error"); };
    el.addEventListener("webglcontextlost", failed);
    import("./modelRenderer").then(module => {
      controller.signal.throwIfAborted();
      return module.createRenderer(el, name, controller.signal);
    }).then(render => {
      if (controller.signal.aborted) return;
      draw.current = () => {
        const {yaw, pitch, zoom} = camera.current;
        render(yaw, pitch, zoom);
      };
      resize.observe(el);
      draw.current();
      setStatus("ready");
    }).catch(failed);
    return () => {
      el.removeEventListener("webglcontextlost", failed);
      resize.disconnect();
      controller.abort();
    };
  }, [name]);
  useEffect(() => {
    if (!spin || status !== "ready") return;
    let last = performance.now();
    let frame = 0;
    function tick(now: number) {
      if (now - last >= 32) {
        camera.current.yaw += Math.min(now - last, 60) * .00032;
        last = now;
        draw.current();
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [spin, status]);
  function adjust(x = 0, y = 0, zoom = 0) {
    setSpin(false);
    const c = camera.current;
    c.yaw += x;
    c.pitch = Math.max(-1.5, Math.min(1.5, c.pitch + y));
    c.zoom = Math.max(.6, Math.min(2.4, c.zoom + zoom));
    draw.current();
  }
  return <>
    <canvas ref={canvas} tabIndex={status === "ready" ? 0 : -1} aria-hidden={status !== "ready"} aria-label={words[4]}
      onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); point.current = [e.clientX, e.clientY]; setSpin(false); }}
      onPointerMove={e => {
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
        adjust((point.current[0]-e.clientX)*.009, (e.clientY-point.current[1])*.009);
        point.current = [e.clientX, e.clientY];
      }}
      onKeyDown={e => {
        if (!e.key.startsWith("Arrow")) return;
        e.preventDefault();
        adjust(e.key === "ArrowLeft" ? .14 : e.key === "ArrowRight" ? -.14 : 0, e.key === "ArrowUp" ? -.12 : e.key === "ArrowDown" ? .12 : 0);
      }} />
    {status !== "ready" ? <>
      <div className={styles.poster}><Image unoptimized fill src={name === "platform" ? force06Image("platform") : `/models/${name}.webp`} alt="" /></div>
      <div className={styles.tools} role="status"><span>{status === "loading" ? words[8] : words[9]}</span></div>
    </> :
      <div className={styles.tools}>
        <span>{words[4]}</span>
        <button aria-label={words[11]} onClick={() => adjust(0,0,-.2)}><Minus /></button>
        <button aria-label={words[10]} onClick={() => adjust(0,0,.2)}><Plus /></button>
        <button aria-label={words[6]} aria-pressed={spin} onClick={() => setSpin(!spin)}>{spin ? <Pause /> : <Play />}</button>
        <button aria-label={words[5]} onClick={() => {camera.current = initial(); adjust();}}><RotateCcw /></button>
      </div>}
  </>;
}

export function ModelStudio({slug, locale, initialIndex = 0, launchLabel, displayName = productName(locale, slug)}: {
  slug: ProductSlug;
  locale: Locale;
  initialIndex?: number;
  launchLabel?: string;
  displayName?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(initialIndex);
  const words = labels[locale];
  const cargo = slug === "force-06";
  const options = cargo ? [words[0], ...getForce06(locale).applications.map(a => a[0])] : slug === "force-01" ? words.slice(2,4) : [];
  const name = cargo ? "platform" : slug === "force-05" ? "sphere" : index ? "wheeled" : "legged";
  return <>
    <button data-studio={slug} className={styles.launch} aria-haspopup="dialog" onClick={() => {setOpen(true); dialog.current?.showModal();}}>
      <Box size={17}/>{launchLabel ?? words[0]}
    </button>
    <dialog ref={dialog} aria-label={displayName} className={styles.studio} onClose={() => { setOpen(false); if (cargo) setIndex(0); }}
      onClick={e => {if (e.target === dialog.current) dialog.current.close();}}>
      <div className={styles.panel}>
        <header><strong>{displayName}</strong>
          <button aria-label={words[7]} onClick={() => dialog.current?.close()}><X /></button>
        </header>
        <div className={styles.stage}>
          {open && (cargo && index > 0 ? <Image key={index} alt={options[index]} fill unoptimized src={force06Image(force06Applications[index - 1])}/> : <Viewer key={name} name={name} words={words} />)}
        </div>
        {!!options.length && <div className={styles.options}>{options.map((label,i) =>
          <button key={label} aria-pressed={index === i} onClick={() => setIndex(i)}>{label}</button>)}</div>}
      </div>
    </dialog>
  </>;
}
