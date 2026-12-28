"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./ForceSignature.module.css";

export function ForceSignature({href,cta}:{href:string;cta:string}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, visible = false, last = 0, phase = 0;
    function draw() {
      if (!ctx) return;
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0,0,w,h);
      ctx.save();
      ctx.scale(w/1600,h/540);
      ctx.globalCompositeOperation = "lighter";
      // Two fans of optical filaments twist above and below the wordmark.
      for (let side=0;side<2;side++) {
        ctx.save();
        if (side) { ctx.translate(1600,540); ctx.rotate(Math.PI); }
        const t = phase + side*1.8;
        const light = ctx.createLinearGradient(0,0,1600,0);
        const peak = .25 + .14*Math.sin(t*.64);
        light.addColorStop(0,side?"#8e3d1c":"#2056c9");
        light.addColorStop(peak,side?"#ffb578":"#8afaff");
        light.addColorStop(.52,side?"#e56536":"#5d8dff");
        light.addColorStop(.8,side?"#723365":"#a58dff");
        light.addColorStop(1,"#11172b");
        ctx.strokeStyle=light;
        const count = w<800 ? 28 : 48;
        for(let i=0;i<count;i++) {
          const u=i/(count-1), v=u-.5;
          const wave=Math.sin(t+u*3);
          const intensity=Math.sin(Math.PI*u)**1.5;
          ctx.beginPath();
          const y = 87 + v*87 + wave*26;
          const tangent = v*88 + Math.sin(t*.8)*36;
          ctx.moveTo(-92+u*245,630);
          ctx.bezierCurveTo(-80+u*80, -8+u*306+wave*76, 410, y-tangent, 810, y);
          ctx.bezierCurveTo(1210, y+tangent, 1450+v*380, 75+wave*145, 1620+v*290,-160);
          ctx.globalAlpha=(.08+.6*intensity)*(.72+.28*Math.cos(t*1.6+u*13));
          ctx.lineWidth=.9+intensity*.92;
          ctx.stroke();
          if(i%4===0) {
            ctx.globalAlpha=.047*intensity;
            ctx.lineWidth=18;
            ctx.stroke();
          }
        }
        ctx.restore();
      }
      ctx.restore();
    }
    function tick(now:number) {
      if(now-last>=40) {
        phase+=Math.min(70,now-last)*.00062;
        last=now;
        draw();
      }
      frame=requestAnimationFrame(tick);
    }
    const sync=()=>{
      cancelAnimationFrame(frame);
      if(!visible || document.hidden) return;
      const ratio=Math.min(window.devicePixelRatio,1.6,2000/canvas.clientWidth);
      const width = Math.round(canvas.clientWidth * ratio);
      const height = Math.round(canvas.clientHeight * ratio);
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
      draw();
      last = performance.now();
      if(!reduced.matches) frame=requestAnimationFrame(tick);
    };
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});
    const resize=new ResizeObserver(sync);
    observer.observe(canvas);
    resize.observe(canvas);
    document.addEventListener("visibilitychange",sync);
    reduced.addEventListener("change",sync);
    return ()=>{
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange",sync);
      reduced.removeEventListener("change",sync);
    };
  },[]);
  return <section id="home-cooperation" className={styles.signature} aria-labelledby="force-signature">
    <canvas ref={ref} aria-hidden="true"/>
    <h2 id="force-signature" lang="en">AI Force <span>Be With You</span></h2>
    <Link prefetch={false} href={href} data-analytics-event="inquiry_click">{cta}<ArrowUpRight aria-hidden="true" size={18}/></Link>
  </section>;
}
