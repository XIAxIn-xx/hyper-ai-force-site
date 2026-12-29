import { Reveal } from "./Reveal";
import type { HyperContent } from "@/data/hyper";
import { CaseStudyMedia } from "@/components/sections/CaseStudyMedia";
import { SectionHeading } from "./SectionHeading";
import { ZhText } from "@/components/ui/ZhText";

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
      <dl className="mt-10 grid gap-6 sm:grid-cols-3">
        {caseStudy.metrics.map(metric => <div key={metric.label} className="flex flex-col-reverse gap-2 border-t border-slate-300 pt-5">
          <dt className="text-slate-600"><ZhText>{metric.label}</ZhText></dt>
          <dd className="text-3xl font-semibold text-[var(--brand-link-light)]"><ZhText>{metric.value}</ZhText></dd>
        </div>)}
      </dl>
    </Reveal>
  </section>;
}
