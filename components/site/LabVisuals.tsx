"use client";

import { productName } from "@/data/products";
import type { Locale } from "@/data/hyper";
import { useRef } from "react";
import { useInView } from "framer-motion";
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

export function SystemFlow({ operator, locale }: { operator: string; locale: Locale }) {
  const host = useRef<HTMLDivElement>(null);
  const visible = useInView(host, {margin:"100px"});
  const dog = useRef<HTMLSpanElement>(null);
  const ball = useRef<HTMLSpanElement>(null);
  const rsp = useRef<HTMLSpanElement>(null);
  const crew = useRef<HTMLSpanElement>(null);
  const path = {containerRef:host,pathColor:"#95c8ec",pathOpacity:.34,pathWidth:2,duration:2.35,
    gradientStartColor:"#55c5ff",gradientStopColor:"#eefaff"};
  return <div ref={host} className="system-flow">
    <span ref={dog}>{productName(locale, "force-01")}</span><span ref={ball}>{productName(locale, "force-05")}</span>
    <span ref={rsp}><RadioTower size={17}/>RSP{visible && <BorderBeam colorFrom="#79d8ff" colorTo="#ff7d34" size={38} duration={4}/>}</span>
    <span ref={crew}><Headset size={18}/>{operator}</span>
    {visible && <>
    <AnimatedBeam {...path} fromRef={dog} toRef={rsp} curvature={4}/>
    <AnimatedBeam {...path} fromRef={ball} toRef={rsp} delay={.55} curvature={-4}/>
    <AnimatedBeam {...path} fromRef={rsp} toRef={crew} startYOffset={-6} endYOffset={-6} delay={1.3}/>
    <AnimatedBeam {...path} fromRef={rsp} toRef={crew} startYOffset={6} endYOffset={6} delay={.4} reverse gradientStartColor="#ff7328" gradientStopColor="#ffbc88"/>
    </>}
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
