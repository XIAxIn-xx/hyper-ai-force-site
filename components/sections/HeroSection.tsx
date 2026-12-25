"use client";

import { LabField, FrameScope } from "@/components/site/LabVisuals";
import { imageSrc, videos } from "@/lib/media";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { SignalField } from "@/components/site/SignalField";

import { Button } from "@/components/ui/button";
import { ZhText } from "@/components/ui/ZhText";
import { ScanLayer } from "@/components/site/ScanLayer";
import { localizedPath } from "@/lib/site";
import type { HyperContent } from "@/data/hyper";

type HeroSectionProps = {
  content: HyperContent;
};

export function HeroSection({ content }: HeroSectionProps) {
  const locale = content.lang === "en" ? "en" : content.lang === "zh-CN" ? "zh-cn" : "zh-hk";
  const { eyebrow, title, subtitle, primaryCta, secondaryCta } = content.hero;
  const [chapter, setChapter] = useState(0);
  const progress = useRef<HTMLDivElement>(null);
  const starts = [0, 6.45, 10.55];
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playback, setPlayback] = useState<"auto" | "play" | "pause">("auto");
  const [playing, setPlaying] = useState(false);
  const playbackLabel = content.lang === "en"
    ? playing ? "Pause background video" : "Play background video"
    : content.lang === "zh-CN"
      ? playing ? "暂停背景视频" : "播放背景视频"
      : playing ? "暫停背景影片" : "播放背景影片";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    const sync = () => {
      if (!inView || document.hidden || playback === "pause" || (playback === "auto" && reducedMotion.matches)) {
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
  }, [playback]);

  return (
    <section className="home-hero hero-material relative overflow-hidden bg-[var(--bg-dark)] pt-20 text-white">
      <div className="hero-lens">
        <video
          ref={videoRef}
          poster={imageSrc("/videos/haiforce-hero-poster.jpg")}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          onTimeUpdate={({ currentTarget: video }) => {
            const at = video.currentTime;
            setChapter(at >= starts[2] ? 2 : at >= starts[1] ? 1 : 0);
            progress.current?.style.setProperty("--played", String(at / (video.duration || 14)));
          }}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="absolute inset-0 h-full w-full object-cover object-center"
        >
          <source media="(max-width: 767px)" src={videos.heroMobile} type="video/mp4" />
          <source src={videos.heroDesktop} type="video/mp4" />
        </video>
        <ScanLayer paused={!playing} />
      </div>
      <div className="hero-shade absolute inset-0" />
      <LabField paused={!playing} />
      <SignalField paused={!playing} />
      <FrameScope video={videoRef} playing={playing} chapter={chapter} />
      <div className="section-shell home-hero-content">
        <div className="hero-message">
          <p className="signal-label"><ZhText>{eyebrow}</ZhText></p>
          <h1>{locale === "en" ? title : title.replace("的", "的\n").split("\n").map(line => <span key={line}><ZhText>{line}</ZhText></span>)}</h1>
          <p className="hero-summary"><ZhText>{subtitle}</ZhText></p>
          <div className="hero-actions">
            <Button asChild size="lg"><Link prefetch href={localizedPath(locale, "contact")} data-analytics-event="inquiry_click">{primaryCta}<ArrowRight size={17} /></Link></Button>
            <Button asChild size="lg" variant="outline"><Link prefetch href={localizedPath(locale, "technology")}>{secondaryCta}</Link></Button>
          </div>
        </div>
        <div className="film-controls" ref={progress}>
          <button aria-label={playbackLabel} onClick={() => setPlayback(videoRef.current?.paused ? "play" : "pause")}>
            {playing ? <Pause size={15} /> : <Play size={15} />}
          </button>
          {starts.map((start, i) => <button key={start} aria-label={`${locale === "en" ? "Scene" : locale === "zh-cn" ? "场景" : "場景"} ${i + 1}`} aria-pressed={chapter === i}
            onClick={() => {
              if (videoRef.current) videoRef.current.currentTime = start + .25;
            }}><span>0{i + 1}</span></button>)}
          <div className="film-track" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
