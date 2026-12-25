"use client";

import { useEffect, useRef, type RefObject } from "react";
import { Headset, RadioTower } from "lucide-react";
import { AnimatedBeam } from "@/components/ui/lab/AnimatedBeam";
import { BorderBeam } from "@/components/ui/lab/BorderBeam";
import { NumberTicker } from "@/components/ui/lab/NumberTicker";
import { Spotlight } from "@/components/ui/lab/Spotlight";
import DotGrid from "@/components/ui/lab/DotGrid";

export function LabField({paused = false}: {paused?: boolean}) {
  return <div className="lab-field" aria-hidden="true" data-paused={paused}>
    <Spotlight duration={9} xOffset={180} width={690} />
    <DotGrid dotSize={2.2} gap={14} baseColor="#7cb5db" activeColor="#ff8638"
      proximity={130} strength={.7} shockStrength={2} glow={.8} swell={1.4} dpr={1.4} paused={paused} />
  </div>;
}

// The graph is a projection of the current image, never simulated telemetry.
export function FrameScope({ video, playing, chapter }: {
  video: RefObject<HTMLVideoElement>; playing: boolean; chapter: number;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const time = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const movie = video.current;
    const ctx = canvas.current?.getContext("2d");
    if (!ctx || !movie) return;
    const sample = document.createElement("canvas");
    sample.width = 72;
    sample.height = 24;
    const source = sample.getContext("2d", {willReadFrequently:true});
    if (!source) return;
    const paint = () => {
      if (movie.readyState < 2 || !time.current || document.hidden) return;
      const t = movie.currentTime;
      time.current.textContent = "00:" + t.toFixed(2).padStart(5,"0");
      source.drawImage(movie,0,0,72,24);
      const pixels = source.getImageData(0,0,72,24).data;
      ctx.clearRect(0,0,288,64);
      for(let x=0;x<72;x++) {
        let light = 0;
        for(let y=0;y<24;y++) {
          const i = (y*72+x)*4;
          light += .213*pixels[i]+.715*pixels[i+1]+.072*pixels[i+2];
        }
        const height = Math.max(2,light/96);
        ctx.fillStyle = x/72 < t/movie.duration ? "#ff8b42" : "#c2e8ff";
        ctx.fillRect(x*4,64-height,2.4,height);
      }
    };
    paint();
    const id = playing && !matchMedia("(prefers-reduced-motion: reduce)").matches ? window.setInterval(paint,100) : undefined;
    movie.addEventListener("seeked",paint);
    return () => { clearInterval(id); movie.removeEventListener("seeked",paint); };
  },[video,playing]);
  return <div aria-hidden="true" className="frame-scope">
    <i/><i/><i/><i/>
    <div className="scope-head"><b/> HAiF &nbsp; / &nbsp; SEQ 0{chapter+1}</div>
    <div className="scope-plot"><span>Y &nbsp; / &nbsp; <span ref={time}>00:00.00</span></span>
      <canvas ref={canvas} width={288} height={64}/></div>
  </div>;
}

export function SystemFlow({operator}:{operator:string}) {
  const host = useRef<HTMLDivElement>(null);
  const dog = useRef<HTMLSpanElement>(null);
  const ball = useRef<HTMLSpanElement>(null);
  const rsp = useRef<HTMLSpanElement>(null);
  const crew = useRef<HTMLSpanElement>(null);
  const path = {containerRef:host,pathColor:"#95c8ec",pathOpacity:.34,pathWidth:2,duration:2.35,
    gradientStartColor:"#55c5ff",gradientStopColor:"#eefaff"};
  return <div ref={host} className="system-flow">
    <span ref={dog}>FORCEO1</span><span ref={ball}>FORCEO5</span>
    <span ref={rsp}><RadioTower size={17}/>RSP<BorderBeam colorFrom="#79d8ff" colorTo="#ff7d34" size={38} duration={4}/></span>
    <span ref={crew}><Headset size={18}/>{operator}</span>
    <AnimatedBeam {...path} fromRef={dog} toRef={rsp} curvature={4}/>
    <AnimatedBeam {...path} fromRef={ball} toRef={rsp} delay={.55} curvature={-4}/>
    <AnimatedBeam {...path} fromRef={rsp} toRef={crew} startYOffset={-6} endYOffset={-6} delay={1.3}/>
    <AnimatedBeam {...path} fromRef={rsp} toRef={crew} startYOffset={6} endYOffset={6} delay={.4} reverse gradientStartColor="#ff7328" gradientStopColor="#ffbc88"/>
  </div>;
}

export function InstrumentReadout({items}:{items:{value:string;label:string}[]}) {
  return <dl className="lab-readout">{items.map(({value,label},i)=>{
    return <div key={label}>
      <dt>{label}</dt>
      <dd aria-label={value}><SpecValue value={value} delay={i*.12}/></dd>
    </div>;
  })}</dl>;
}

export function SpecValue({value, delay=0}:{value:string;delay?:number}) {
  const match = /^(\d+)(°|%| h| kg| kW)$/.exec(value);
  return match ? <><NumberTicker value={Number(match[1])} delay={delay}/>{match[2]}</> : <>{value}</>;
}
