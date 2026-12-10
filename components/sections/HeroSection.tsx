"use client";

import { imageSrc, videos } from "@/lib/media";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { ZhText } from "@/components/ui/ZhText";
import { localizedPath } from "@/lib/site";
import type { HyperContent } from "@/data/hyper";

type HeroSectionProps = {
  content: HyperContent;
};

export function HeroSection({ content }: HeroSectionProps) {
  const reduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playback, setPlayback] = useState<"auto" | "play" | "pause">("auto");
  const [playing, setPlaying] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setHeroReady(true), 40);
    return () => window.clearTimeout(id);
  }, []);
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
      <video
        ref={videoRef}
        poster={imageSrc("/videos/haiforce-hero-poster.jpg")}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 h-full w-full object-cover object-center"
      >
        <source media="(max-width: 767px)" src={videos.heroMobile} type="video/mp4" />
        <source src={videos.heroDesktop} type="video/mp4" />
      </video>
      <div className="hero-shade absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_40%,transparent_0%,rgb(15_17_19_/_0.25)_70%)]" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 h-48 w-full bg-gradient-to-t from-[var(--bg-dark)] to-transparent" />

      <div className="home-hero-content section-shell relative z-10 flex items-center">
        <div className="max-w-[840px] py-14 md:py-16">
          <motion.div
            initial={false}
            animate={heroReady && !reduced ? { opacity: [0, 1], y: [18, 0] } : { opacity: 1, y: 0 }}
            transition={{ duration: reduced || !heroReady ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="zh-eyebrow text-lg font-semibold uppercase tracking-[0.16em] text-slate-300 md:text-xl"
          >
            <ZhText>{content.hero.eyebrow}</ZhText>
          </motion.div>
          <motion.h1
            initial={false}
            animate={heroReady && !reduced ? { opacity: [0, 1], y: [28, 0] } : { opacity: 1, y: 0 }}
            transition={{ duration: reduced || !heroReady ? 0 : 0.75, delay: reduced || !heroReady ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={
              content.lang === "en"
                ? "zh-title mt-6 max-w-[840px] text-[clamp(2.25rem,5vw,4.5rem)] font-bold leading-[1.06] tracking-[-0.025em]"
                : "zh-title zh-hero-title mt-7 max-w-[700px]"
            }
          >
            {(content.lang === "en" ? content.hero.title : content.hero.title.replace("的", "的\n")).split("\n").map((line, index) => (
              <motion.span
                key={line}
                className="zh-title-line"
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduced ? 0 : 0.65, delay: reduced ? 0 : 0.14 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <ZhText>{line}</ZhText>
              </motion.span>
            ))}
          </motion.h1>
          <motion.p
            initial={false}
            animate={heroReady && !reduced ? { opacity: [0, 1], y: [20, 0] } : { opacity: 1, y: 0 }}
            transition={{ duration: reduced || !heroReady ? 0 : 0.7, delay: reduced || !heroReady ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="zh-copy zh-hero-copy mt-6 max-w-2xl text-base leading-7 text-slate-300 md:text-lg md:leading-8"
          >
            <ZhText>{content.hero.subtitle}</ZhText>
          </motion.p>
          <motion.div
            initial={false}
            animate={heroReady && !reduced ? { opacity: [0, 1], y: [18, 0] } : { opacity: 1, y: 0 }}
            transition={{ duration: reduced || !heroReady ? 0 : 0.7, delay: reduced || !heroReady ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Button asChild size="lg">
              <Link prefetch href={localizedPath(content.lang === "en" ? "en" : content.lang === "zh-CN" ? "zh-cn" : "zh-hk", "contact")} data-analytics-event="inquiry_click">
                {content.hero.primaryCta}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link prefetch href={localizedPath(content.lang === "en" ? "en" : content.lang === "zh-CN" ? "zh-cn" : "zh-hk", "technology")}>{content.hero.secondaryCta}</Link>
            </Button>
          </motion.div>
        </div>
      </div>
      <button
        type="button"
        aria-label={playbackLabel}
        onClick={() => setPlayback(videoRef.current?.paused ? "play" : "pause")}
        className="absolute bottom-6 right-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[color-mix(in_srgb,var(--bg-dark)_70%,transparent)] text-white hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-300 md:right-8"
      >
        {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
      </button>
    </section>
  );
}
