"use client";

import { SystemFlow } from "@/components/site/LabVisuals";
import { BackgroundVideo } from "@/components/site/BackgroundVideo";
import { videos } from "@/lib/media";
import { imageSrc } from "@/lib/media";

import Image from "next/image";
import { Check } from "lucide-react";

import type { HyperContent } from "@/data/hyper";
import { ZhText } from "@/components/ui/ZhText";

type Capability = HyperContent["capabilities"][number];

type CapabilitySystemSectionProps = {
  content: HyperContent;
  platform?: boolean;
};

function CapabilityMedia({ item }: { item: Capability }) {
  const mediaImage = item.mediaSrc ? { src: item.mediaSrc, alt: item.mediaAlt } : null;

  return (
    <div
      data-media-key={item.resourceKey}
      className="relative aspect-video overflow-hidden rounded-[var(--card-radius)] bg-[var(--bg-dark)]"
    >
      {item.mediaType === "image" && mediaImage ? (
        <Image unoptimized
          src={imageSrc(mediaImage.src)}
          alt={mediaImage.alt}
          fill
          sizes="(max-width: 1023px) 100vw, 50vw"
          className="object-contain"
        />
      ) : null}

      {item.mediaType === "video" && item.poster ? (
        <Image unoptimized
          src="/videos/field/gravel.jpg"
          alt={item.mediaAlt}
          fill
          sizes="(max-width: 1023px) 100vw, 50vw"
          className="object-cover"
        />
      ) : null}

      {item.mediaType === "video" && item.mediaSrc ? (
        <BackgroundVideo src={videos.patrol} poster={item.poster ? "/videos/field/gravel.jpg" : undefined}
          label={item.mediaAlt} className="absolute inset-0 h-full w-full object-cover" />
      ) : null}

    </div>
  );
}

export function CapabilitySystemSection({ content, platform = false }: CapabilitySystemSectionProps) {
  const capabilities = content.capabilities.filter(item => (item.resourceKey === "media.rspPlatform") === platform);

  return (
    <section id={platform ? "rsp" : "technology"}>
      <div>
        {capabilities.map(item => {
          const mediaLeft = item.layout === "media-left";


          return (
            <article id={`capability-${item.number}`} key={item.number} className="titanium-section scroll-mt-28">
              <div className="section-shell grid gap-x-14 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:items-center">
                <header className={`light-copy order-1 lg:row-start-1 ${mediaLeft ? "lg:col-start-2" : "lg:col-start-1"}`}>
                  <p className="zh-eyebrow mt-0 text-base font-semibold text-slate-300">
                    <ZhText>{item.label}</ZhText>
                  </p>
                  <h2 className="zh-title mt-4 max-w-xl text-[clamp(1.9rem,3vw,3rem)] font-bold leading-[1.14] tracking-[-0.02em] text-slate-50">
                    <ZhText>{item.title}</ZhText>
                  </h2>
                </header>

                <div className={`order-2 mt-9 lg:row-start-1 lg:row-span-2 lg:mt-0 ${mediaLeft ? "lg:col-start-1" : "lg:col-start-2"}`}>
                  <CapabilityMedia item={item} />
                  {platform && <SystemFlow locale={content.lang === "en" ? "en" : content.lang === "zh-CN" ? "zh-cn" : "zh-hk"} operator={content.lang === "en" ? "Operator" : content.lang === "zh-CN" ? "操作人员" : "操作人員"} />}
                  <p className="mt-3 text-sm text-slate-600">{[item.mediaNote, ...item.mediaSlots].join(" · ")}</p>
                </div>

                <div className={`light-copy order-3 mt-8 lg:row-start-2 lg:mt-8 lg:self-start ${mediaLeft ? "lg:col-start-2" : "lg:col-start-1"}`}>
                  <p className="zh-copy max-w-xl text-base leading-8 text-slate-300">
                    <ZhText>{item.description}</ZhText>
                  </p>
                  <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {item.capabilities.map((capability) => (
                      <li key={capability} className="flex items-start gap-3 border-t border-white/10 pt-3 text-sm font-medium leading-6 text-slate-200">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-orange-300" aria-hidden="true" />
                        <ZhText>{capability}</ZhText>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
