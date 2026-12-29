"use client";

import { AuroraBackground } from "@/components/ui/lab/AuroraBackground";
import { imageSrc, videos } from "@/lib/media";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ZhText } from "@/components/ui/ZhText";
import { localizedPath } from "@/lib/site";
import type { HyperContent } from "@/data/hyper";

type HeroSectionProps = {
  content: HyperContent;
};

export function HeroSection({ content }: HeroSectionProps) {
  const locale = content.lang === "en" ? "en" : content.lang === "zh-CN" ? "zh-cn" : "zh-hk";
  const { eyebrow, title, subtitle, primaryCta, secondaryCta } = content.hero;
  const videoRef = useRef<HTMLVideoElement>(null);

  const progressRef = useRef<HTMLSpanElement>(null);
  const [playing, setPlaying] = useState(false);
  const [preference, setPreference] = useState<"auto" | "play" | "pause">("auto");
  const controls = locale === "en" ? ["Play video", "Pause video"]
    : locale === "zh-cn" ? ["播放视频", "暂停视频"] : ["播放影片", "暫停影片"];
  const lines = locale === "en" ? title.split(/ (?=Solutions|Physical)/) : title.replace("的", "的\n").split("\n");

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    const sync = () => {
      const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
      if (!inView || document.hidden || preference === "pause" || (preference === "auto" && (reducedMotion.matches || saveData))) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    }, { threshold: 0.05 });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    reducedMotion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reducedMotion.removeEventListener("change", sync);
      video.pause();
    };
  }, [preference]);

  return (
    <section className="home-hero hero-material relative overflow-hidden bg-[var(--bg-dark)] pt-20 text-white">
      <AuroraBackground tone="hero" />
      <div className="section-shell home-hero-content">
        <div className="hero-message">
          <p className="signal-label"><ZhText>{eyebrow}</ZhText></p>
          <h1>{lines.map((line, i) => <span key={line}>{i > 0 && locale === "en" ? " " : ""}<ZhText>{line}</ZhText></span>)}</h1>
          <p className="hero-summary"><ZhText>{subtitle}</ZhText></p>
          <div className="hero-actions">
            <Button asChild size="lg"><Link prefetch={false} href={localizedPath(locale, "contact")} data-analytics-event="inquiry_click">{primaryCta}</Link></Button>
            <Button asChild size="lg" variant="outline"><Link prefetch={false} href={localizedPath(locale, "technology")}>{secondaryCta}<ArrowRight size={16} aria-hidden="true" /></Link></Button>
          </div>
        </div>
        <div className="hero-lens">
          <video
            ref={videoRef}
            poster={imageSrc("/videos/haiforce-hero-poster.jpg")}
            onPlaying={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={({ currentTarget }) => {
              if (progressRef.current && currentTarget.duration) {
                progressRef.current.style.transform = `scaleX(${currentTarget.currentTime / currentTarget.duration})`;
              }
            }}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
            className="absolute inset-0 h-full w-full object-contain"
          >
            <source media="(max-width: 767px)" src={videos.heroMobile} type="video/mp4" />
            <source src={videos.heroDesktop} type="video/mp4" />
          </video>
          <div className="hero-playback">
            <span className="hero-track" aria-hidden="true"><span ref={progressRef} /></span>
            <button type="button" aria-label={controls[playing ? 1 : 0]}
              onClick={() => setPreference(playing ? "pause" : "play")}>
              {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
