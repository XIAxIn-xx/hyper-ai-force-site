import { InstrumentReadout, SpecValue } from "@/components/site/LabVisuals";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ModelStudio } from "@/components/products/ModelStudio";
import { productOverview, StudioImage } from "@/components/products/ProductHero";
import { ProductAssessment } from "@/components/site/EditorialSections";
import { homeCopy, productPortfolioNames } from "@/data/home";
import { getForce06 } from "@/data/force06";
import type { Locale } from "@/data/hyper";
import { getProducts, productPath, productSlugs } from "@/data/products";
import { SectionHeading } from "./SectionHeading";

export function ProductLineup({ locale, home = false }: { locale: Locale; home?: boolean }) {
  const copy = homeCopy[locale].products;
  const catalogue = getProducts(locale);
  return <div className="lineup">
    {productSlugs.map((slug, index) => {
      const product = productOverview(locale, slug);
      const intro = copy.items[slug];
      const name = home ? productPortfolioNames[slug] : product.model;
      const learn = slug === "force-06" ? getForce06(locale).learn : catalogue.learnMore;
      return <article key={slug} id={home ? undefined : slug}>
        <StudioImage slug={slug} scanIndex={index} />
        <p className="editorial-kicker">{home ? intro.category : product.category}</p>
        <h3>{name}</h3>
        <div>
          {!home && locale !== "en" && product.name && <p>{product.name}</p>}
          <p>{home ? intro.body : product.tagline}</p>
        </div>
        {home ? <InstrumentReadout items={product.highlights.map(({ value }, i) => ({ value, label: intro.metrics[i] }))} />
          : <dl>{product.highlights.map(item =>
          <div key={item.label}><dt>{item.label}</dt><dd aria-label={item.value}><SpecValue value={item.value} /></dd></div>
        )}</dl>}
        <div className="lineup-actions">
          <ModelStudio slug={slug} locale={locale} displayName={name}
            launchLabel={home ? (slug === "force-06" ? copy.galleryButton : copy.modelButton) : undefined} />
          <Link href={productPath(locale, slug)}>{home ? intro.cta : learn}<ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </article>;
    })}
  </div>;
}

export function ProductsSection({ locale }: { locale: Locale }) {
  const copy = getProducts(locale);
  return <>
    <section id="products" className="titanium-section">
      <div className="section-shell">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} copy={copy.copy} className="mb-10" />
        <ProductLineup locale={locale} />
      </div>
    </section>
    <ProductAssessment locale={locale} />
  </>;
}
