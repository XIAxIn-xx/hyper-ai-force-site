import Image from "next/image";
import { Reveal } from "./Reveal";
import type { HyperContent } from "@/data/hyper";
import { CaseStudyMedia } from "@/components/sections/CaseStudyMedia";
import { SectionHeading } from "./SectionHeading";
import { CaseMetrics } from "./CaseMetrics";

type CaseStudySectionProps = {
  content: HyperContent;
};

export function CaseStudySection({ content }: CaseStudySectionProps) {
  const { caseStudy } = content;

  return <section id="case-study" className="titanium-section scroll-mt-20">
    <Reveal className="section-shell">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <SectionHeading eyebrow={caseStudy.eyebrow} title={caseStudy.title} copy={caseStudy.intro} />
        <div className="relative aspect-video overflow-hidden rounded-[var(--card-radius)] bg-black">
          <CaseStudyMedia alt={caseStudy.mediaAlt} className="inset-0" />
        </div>
      </div>
      <Image unoptimized src="/images/brochures/glp.webp" alt={caseStudy.title} width={1800} height={692}
        className="mt-8 h-auto w-full rounded-[var(--card-radius)]" />
      <CaseMetrics metrics={caseStudy.metrics} />
    </Reveal>
  </section>;
}
