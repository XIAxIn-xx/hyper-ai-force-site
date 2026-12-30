import { Reveal } from "./Reveal";
import Image from "next/image";
import { imageSrc } from "@/lib/media";
import type { HyperContent } from "@/data/hyper";
import { SectionHeading } from "./SectionHeading";
import { ZhText } from "@/components/ui/ZhText";

export function ApplicationsSection({ content }: { content: HyperContent }) {
  const { applications } = content;
  return <section id="applications" className="titanium-section">
    <div className="section-shell">
      <SectionHeading eyebrow={applications.eyebrow} title={applications.title} className="max-w-5xl" />
      <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-3">
        {applications.items.map((item, index) => (
          <Reveal key={item.label} delay={(index % 2) * .1}>
            <article>
              <div className="relative aspect-video overflow-hidden rounded-[var(--card-radius)]">
                <Image src={imageSrc(item.image)} unoptimized alt={item.imageAlt} fill sizes="(max-width: 767px) 91vw, 44vw" className="object-cover" />
              </div>
              <h3 className="zh-card-title mt-5"><ZhText>{item.label}</ZhText></h3>
              <p className="zh-copy mt-3 text-slate-600"><ZhText>{item.description}</ZhText></p>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-[var(--brand-link-light)]">
                {item.keywords.map(keyword => <li key={keyword}>{keyword}</li>)}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>;
}
