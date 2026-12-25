"use client";

import { Ripple } from "@/components/ui/lab/Ripple";
import { Magnetic } from "@/components/ui/lab/Magnetic";
import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

// Load only on request. Keep visible control as an icon; do not add Play/播放 copy.
export function BackgroundVideo({ src, poster, className, label = "GLP" }: {
  src: string; poster?: string; className?: string; label?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [active, setActive] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const pause = () => { if (document.hidden) video.pause(); };
    const observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) video.pause(); });
    const posterObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setNear(true); posterObserver.disconnect(); }
    }, { rootMargin: "500px" });
    posterObserver.observe(video);
    observer.observe(video);
    document.addEventListener("visibilitychange", pause);
    return () => { posterObserver.disconnect(); observer.disconnect(); document.removeEventListener("visibilitychange", pause); };
  }, []);
  return <>
    <video ref={ref} src={active ? src : undefined} poster={near ? poster : undefined}
      muted playsInline controls={active} autoPlay={active} preload="none" aria-label={label}
      className={className}
      onPlay={(event) => {
        setFailed(false);
        document.querySelectorAll("video").forEach(video => { if (video !== event.currentTarget) video.pause(); });
      }} onError={() => { setFailed(true); setActive(false); }} />
    {!active && <Magnetic className="lab-play" strength={.4} range={115}><button type="button" aria-label={`${label} · 播放`}
      onClick={() => { setFailed(false); setActive(true); }}
      className="relative inline-flex h-16 w-16 items-center justify-center rounded-full border border-white/60 bg-black/70 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-300">
      <Ripple mainCircleSize={72} mainCircleOpacity={.45} numCircles={4} aria-hidden="true" /><Play size={20} aria-hidden="true" />
    </button></Magnetic>}
  </>;
}
