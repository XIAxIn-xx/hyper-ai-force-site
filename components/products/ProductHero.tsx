import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ModelStudio } from "./ModelStudio";
import { Button } from "@/components/ui/button";
import { LabField, SpecValue } from "@/components/site/LabVisuals";
import type { Locale } from "@/data/hyper";
import { getProducts, productModels, type ProductSlug } from "@/data/products";
import { force06Image, getForce06 } from "@/data/force06";
import { localizedPath } from "@/lib/site";

export function StudioImage({ slug, priority = false }: { slug: ProductSlug; priority?: boolean }) {
  return <div className="studio-frame">
    {slug === "force-06" ? (
      <div className="studio-vehicle">
        <Image src={force06Image("platform")} unoptimized priority={priority} alt={productModels[slug]} width={1804} height={800} />
      </div>
    ) : (
      <Image src={slug === "force-01" ? "/models/legged.webp" : "/models/sphere.webp"}
        unoptimized priority={priority} alt={productModels[slug]} width={640} height={480} />
    )}
  </div>;
}

export function productOverview(locale: Locale, slug: ProductSlug) {
  if (slug !== "force-06") return getProducts(locale).items.find(item => item.slug === slug)!;
  const cargo = getForce06(locale);
  return {
    ...cargo, model: productModels[slug], name: "",
    highlights: cargo.highlights.map(([label, value]) => ({ label, value }))
  };
}

export function ProductHero({ locale, slug }: { locale: Locale; slug: ProductSlug }) {
  const copy = getProducts(locale);
  const product = productOverview(locale, slug);
  return <section className="interior-hero relative isolate overflow-hidden pb-16 pt-28 text-white md:pt-36">
    <LabField />
    <div className="section-shell">
      <Link href={localizedPath(locale, "products")} className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-slate-300 hover:text-orange-200">
        <ArrowLeft size={16} aria-hidden="true" />{copy.back}
      </Link>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="order-2 lg:order-1">
          <StudioImage slug={slug} priority />
          <div className="mt-4"><ModelStudio slug={slug} locale={locale} /></div>
        </div>
        <div className="order-1 lg:order-2">
          <p className="text-sm font-semibold text-orange-300">{product.category}</p>
          <h1 className="mt-4">{product.model}</h1>
          {locale !== "en" && product.name && <p className="mt-3 text-2xl font-semibold">{product.name}</p>}
          <h2 className="mt-6 font-semibold">{product.tagline}</h2>
          <p className="zh-copy mt-4 text-slate-300">{product.description}</p>
          <dl className="my-7 grid grid-cols-3 gap-3 border-y border-white/10 py-5">
            {product.highlights.map(item => <div key={item.label} className="flex flex-col">
              <dt className="flex-1 text-xs leading-5 text-slate-300">{item.label}</dt>
              <dd className="mt-2 font-bold sm:text-xl"><SpecValue value={item.value} /></dd>
            </div>)}
          </dl>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href={localizedPath(locale, "contact") + "?product=" + slug}
              data-analytics-event="inquiry_click" data-product={slug}>{copy.demo}<ArrowRight size={16} aria-hidden="true" /></Link></Button>
            <Button asChild size="lg" variant="outline"><a href="#specifications">{copy.specs}</a></Button>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
