import { BrochureSection } from "@/components/sections/BrochureSection";
import { productName } from "@/data/products";
import Image from "next/image";
import { homeCopy, venueCase } from "@/data/home";
import { AuroraBackground } from "@/components/ui/lab/AuroraBackground";
import { LabField } from "@/components/site/LabVisuals";
import { SignalField } from "@/components/site/SignalField";
import Link from "next/link";
import { getHyperContent, type Locale } from "@/data/hyper";
import { labels, localizedPath, descriptions, legalSections, type Section } from "@/lib/site";
import { legalCopy } from "@/data/legal";
import { ResourceLibrary } from "@/components/sections/ResourceLibrary";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { CapabilitySystemSection } from "@/components/sections/CapabilitySystemSection";
import { StackOverviewSection } from "@/components/sections/StackOverviewSection";
import { ApplicationsSection } from "@/components/sections/ApplicationsSection";
import { CaseStudySection } from "@/components/sections/CaseStudySection";
import { ServiceNetworkSection } from "@/components/sections/ServiceNetworkSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { editorial } from "@/data/editorial";
import { ProjectQuestions } from "@/components/site/ProjectQuestions";

export function SitePage({ locale, section }: { locale: Locale; section: Section }) {
  const content = getHyperContent(locale);
  const copy = labels[locale];
  const legal = legalSections.includes(section);
  const venue = venueCase[locale];
  const home = homeCopy[locale];
  const summary = section === "technology" ? home.technology
    : section === "solutions" ? home.value : null;
  const nextPage: Partial<Record<Section, Section>> = {
    technology: "solutions", solutions: "applications", applications: "products",
    collaboration: "contact", about: "collaboration", resources: "contact"
  };
  const target = nextPage[section];
  return <div className={`interior-page upgraded-interior route-${section} pretty-copy ${locale === "en" ? "" : `zh-page ${locale}-page`}`}>
    <Header content={content} />
    <main id="main-content">
      <section className="interior-hero pb-12 pt-32 text-white md:pb-16 md:pt-40">
          {!legal && <LabField />}
          <SignalField orbital={!legal} />
        <div className="section-shell">
          <nav aria-label={locale === "en" ? "Breadcrumb" : locale === "zh-cn" ? "面包屑导航" : "麵包屑導覽"} className="mb-7 flex gap-3 text-sm text-slate-400"><Link href={localizedPath(locale)} className="hover:text-orange-200">{copy.home}</Link><span aria-hidden="true">/</span><span aria-current="page">{copy[section]}</span></nav>
          <div className="interior-hero-presentation">
          <h1>{copy[section]}</h1>
          {descriptions[locale][section] && <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">{descriptions[locale][section]}</p>}
          </div>
        </div>
      </section>
      <div id="route-content" className="route-content pearl-surface">
      <AuroraBackground tone="pearl" />
      {section === "products" && <ProductsSection locale={locale} />}
      {section === "technology" && <CapabilitySystemSection content={content} />}
      {section === "solutions" && <>
        <CapabilitySystemSection content={content} platform />
        <StackOverviewSection content={content} />
      </>}
      {section === "applications" && <><ApplicationsSection content={content} />
        <BrochureSection topic="applications" locale={locale} />
        <CaseStudySection content={content} />
        <section className="section-summary">
          <div className="section-shell">
            <p className="mb-3 text-sm font-semibold">{productName(locale, "force-05")}</p>
            <h2>{venue.title}</h2>
            <p className="max-w-3xl">{venue.intro}</p>
            <Image unoptimized src="/images/products/force-05-venue.webp" alt={venue.alt} width={2048} height={682}
              className="mt-8 h-auto w-full rounded-[var(--card-radius)]" />
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Image unoptimized src="/images/brochures/event.webp" alt={venue.eventAlt} width={1080} height={920}
                className="aspect-video w-full rounded-[var(--card-radius)] object-cover" />
              <Image unoptimized src="/images/products/force05-20261109/force-05-emergency.webp" alt={venue.responseAlt}
                width={1344} height={756} className="w-full rounded-[var(--card-radius)]" />
            </div>
            <div className="mt-8 grid gap-7 sm:grid-cols-2 xl:grid-cols-4">
              {venue.items.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>)}
            </div>
          </div>
        </section>
      </>}
      {section === "collaboration" && <ServiceNetworkSection content={content} />}
      {section === "about" && <AboutSection content={content} />}
      {section === "contact" && <ContactSection content={content} />}
      {section === "resources" && <ResourceLibrary locale={locale} />}
      {(section === "about" || section === "technology" || section === "solutions") &&
        <BrochureSection topic={section} locale={locale} />}
      {summary && <section className="section-summary">
        <div className="section-shell">
          <h2>{summary.title}</h2>
          <p className="max-w-3xl">{summary.body}</p>
          <div className="mt-9 grid gap-8 md:grid-cols-3">
            {summary.items.map(item => <article key={item.title} className="border-t border-slate-300 pt-5">
              <h3>{item.title}</h3><p>{item.body}</p>
            </article>)}
          </div>
          {section === "technology" && <p className="pt-5 text-sm">{home.technology.note}</p>}
        </div>
      </section>}
      {section === "about" && <section className="section-summary">
        <div className="section-shell grid gap-8 md:grid-cols-2">
          <h2>{home.philosophy.title}</h2>
          <div>
            <h3 lang="en">AI Force Be With You</h3>
            <p>{home.philosophy.body}</p>
          </div>
        </div>
      </section>}
      {section === "collaboration" && <ProjectQuestions locale={locale} />}
      {legal && <div className="section-shell legal-reading-layout"><nav className="legal-reading-nav" aria-label={editorial[locale].index}>{legalCopy[locale][section]?.map((block, index) => <a href={`#policy-${index}`} key={block.heading}>{block.heading}</a>)}</nav><article className="space-y-10 py-16">{legalCopy[locale][section]?.map((block, index) => <section id={`policy-${index}`} key={block.heading}><h2 className="text-2xl font-semibold text-[var(--text-primary-light)]">{block.heading}</h2>{block.paragraphs.map(text => <p key={text} className="mt-4 whitespace-pre-line text-base leading-8 text-slate-600">{text}</p>)}</section>)}{section === "privacy" && <Link href={localizedPath(locale, "cookies")} className="inline-block text-[var(--brand-link-light)] underline">{copy.cookies}</Link>}</article></div>}
      {target && <div className="section-shell border-t border-slate-300 py-9">
        <Link href={localizedPath(locale, target)} data-analytics-event={target === "contact" ? "inquiry_click" : undefined}
          className="inline-flex min-h-11 items-center gap-4 font-semibold text-[var(--brand-link-light)] hover:underline">
          {copy[target]} <span aria-hidden="true">→</span>
        </Link>
      </div>}
      </div>
    </main>
    <Footer content={content} />
  </div>;
}
