"use client";

import { useEffect, useRef } from "react";

// Project a moving surface of points onto the lower edge of the scene.
export function SignalField({ paused = false, orbital = false }: { paused?: boolean; orbital?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const host = canvas.parentElement!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, last = 0, time = 0, target = .65, focus = target, visible = false;
    function paint() {
      if (!ctx) return;
      const { width: w, height: h } = canvas;
      ctx.clearRect(0, 0, w, h);
      focus += (target - focus) * .065;
      if (orbital) {
        const spread = reduced.matches ? 0 : Math.min(1, Math.max(0, -host.getBoundingClientRect().top / host.clientHeight));
        projectRings(ctx, w, h, time, focus, spread);
        return;
      }
      const columns = Math.min(180, Math.ceil(w / 8));
      for (let row = 0; row < 21; row++) {
        const z = row / 20;
        ctx.fillStyle = row % 6 === 0 ? "#ff772a" : "#9ec9df";
        ctx.globalAlpha = (.13 + .55 * z) * (row % 6 === 0 ? 1 : .56);
        for (let i = 0; i <= columns; i++) {
          const x = i / columns;
          const wave = Math.sin(x * 10 + time + z * 3) * .13 + Math.cos(x * 18 - time + z * 4) * .06;
          const crest = .24 * Math.exp(-50 * (x - focus) ** 2);
          ctx.fillRect(x * w, (.52 + .48 * z ** 2 + wave - crest) * h, 1 + z, 1 + z);
        }
      }
    }
    function tick(now: number) {
      if (now - last >= 40) {
        time += Math.min(80, now - last) * .00065;
        last = now;
        paint();
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (visible && !paused && !reduced.matches && !document.hidden) frame = requestAnimationFrame(tick);
    }
    const resize = new ResizeObserver(() => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
      paint();
    });
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    const move = (event: PointerEvent) => { target = event.clientX / innerWidth; };
    resize.observe(canvas);
    observer.observe(canvas);
    host.addEventListener("pointermove", move);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      resize.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", move);
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [paused, orbital]);
  return <canvas ref={ref} aria-hidden="true" className={orbital ? "orbital-field" : "signal-field"} />;
}

// Rotate and project concentric bands, opening the latitudes as the page scrolls.
function projectRings(ctx: CanvasRenderingContext2D, w: number, h: number, time: number, focus: number, spread: number) {
  const radius = Math.min(w * .25, h * .33);
  const tilt = .38 + (focus - .5) * .75 + spread;
  const roll = -.48 + spread * .84 + Math.sin(time * .45) * .12;
  const ct = Math.cos(tilt), st = Math.sin(tilt), cr = Math.cos(roll), sr = Math.sin(roll);
  const tau = 2 * Math.PI;
  for (let layer = -23; layer <= 26; layer++) {
    const orbit = layer > 23;
    const latitude = orbit ? 0 : layer / 24;
    const band = orbit ? 1.18 + (layer - 24) * .21 : Math.sqrt(1 - latitude ** 2);
    const offset = time * (orbit ? layer - 23 : .32) + layer * .06;
    const count = Math.round((orbit ? 220 : 112) * band);
    const accent = orbit ? layer === 25 : Math.abs(layer) === 6;
    ctx.fillStyle = accent ? "#ff873e" : "#c1e8ff";
    for (let i = 0; i < count; i++) {
      const a = tau * i / count + offset;
      const x = Math.cos(a) * band;
      const y = latitude * (1 + spread * 1.8) + (orbit ? Math.cos(a) * (layer - 25) * .36 : 0);
      const z = Math.sin(a) * band;
      const depth = z * ct + y * st;
      const up = y * ct - z * st;
      const scale = radius / (1.12 - depth * .17);
      const px = w * .5 + (x * cr - up * sr) * scale;
      const py = h * .5 + (up * cr + x * sr) * scale;
      const head = orbit && i < 2;
      const size = head ? 4 : 1.35 + depth * .62;
      ctx.globalAlpha = head ? 1 : Math.min(1, Math.max(.1, .49 + depth * .39 + (accent ? .2 : 0)));
      ctx.fillRect(px, py, size, size);
      if (head && i === 0) {
        ctx.beginPath();
        ctx.arc(px, py, 11, 0, tau);
        ctx.globalAlpha = .22;
        ctx.fill();
      }
    }
  }
}
