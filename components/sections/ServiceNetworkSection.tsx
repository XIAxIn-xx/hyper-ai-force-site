import Image from "next/image";
import { homeCopy } from "@/data/home";
import { sphereStory } from "@/data/sphereScenes";
import { getIcon } from "@/data/hyper";
import type { HyperContent } from "@/data/hyper";
import { Reveal } from "@/components/sections/Reveal";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ZhText } from "@/components/ui/ZhText";

type ServiceNetworkSectionProps = {
  content: HyperContent;
};

export function ServiceNetworkSection({ content }: ServiceNetworkSectionProps) {
  const locale = content.lang === "en" ? "en" : content.lang === "zh-CN" ? "zh-cn" : "zh-hk";
  const terminal = sphereStory(locale, "terminal");
  const cooperation = homeCopy[locale].cooperation;
  const serviceItems = content.service.items as ReadonlyArray<{
    icon: Parameters<typeof getIcon>[0];
    label: string;
    description: string;
  }>;

  return (
    <section id="collaboration" className="relative overflow-hidden titanium-section py-20 md:py-24">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            title={content.service.title}
            copy={content.service.copy}
            className="max-w-4xl"
          />
        </Reveal>
        <Image unoptimized src="/images/brochures/partner.webp" alt="" width={1672} height={941}
          className="mt-8 h-auto w-full rounded-[var(--card-radius)]" />
        <Reveal delay={0.1}>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {serviceItems.map((item) => {
              const Icon = getIcon(item.icon);
              const descriptionItems = item.description
                .split(/[;；]/)
                .map((part) => part.trim())
                .filter(Boolean);
              return (
                <article key={item.label} className="border-t border-slate-300 pt-6">
                  <div className="relative flex items-start justify-between gap-4">
                    <Icon className="h-10 w-10 text-slate-600" />
                  </div>
                  <h3 className="zh-title zh-card-title relative mt-7 text-xl font-bold text-slate-950">
                    <ZhText>{item.label}</ZhText>
                  </h3>
                  <ul className="zh-copy relative mt-3 list-disc space-y-1 pl-5 text-sm leading-7 text-slate-600 marker:text-[var(--brand-link-light)]">
                    {descriptionItems.map((part) => (
                      <li key={part}><ZhText>{part}</ZhText></li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </Reveal>
        <div className="mt-10 border-t border-slate-300 pt-8">
          <h3 className="zh-card-title">{cooperation.items[1].title}</h3>
          <p className="zh-copy mt-3 text-slate-600">{cooperation.items[1].body}</p>
        </div>
        <div className="mt-12 grid items-center gap-8 md:grid-cols-2">
          <Image unoptimized src="/images/products/force05-20261109/force-05-terminal.webp"
            alt={terminal.title} width={1448} height={1086} className="w-full rounded-[var(--card-radius)]" />
          <div><h3 className="zh-card-title">{terminal.title}</h3><p className="zh-copy mt-4 text-slate-600">{terminal.body}</p></div>
        </div>
      </div>
    </section>
  );
}
