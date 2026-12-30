import { BrochureSection } from "@/components/sections/BrochureSection";
import { AuroraBackground } from "@/components/ui/lab/AuroraBackground";
import { ProductHero } from "./ProductHero";
import { FieldVideo } from "@/components/site/FieldVideo";
import Image from "next/image";
import { Check } from "lucide-react";
import { getHyperContent, type Locale } from "@/data/hyper";
import { getProducts, type ProductSlug } from "@/data/products";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductFigure } from "@/components/products/ProductFigure";
import { Reveal } from "@/components/sections/Reveal";
import { editorial } from "@/data/editorial";

export function ProductDetail({ locale, slug }: { locale: Locale; slug: ProductSlug }) {
  const content = getHyperContent(locale);
  const copy = getProducts(locale);
  const product = copy.items.find((item) => item.slug === slug)!;
  const language = locale === "en" ? 0 : locale === "zh-cn" ? 1 : 2;
  const isSphere = slug === "force-05";
  const [sceneTitle, sceneDescription] = (isSphere ? [
    ["Exhibitions, sporting events and large performances", "Rapid deployment, mobile patrols and live reporting from the venue help teams manage events and coordinate emergency response."],
    ["展会、赛事及大型演出等场景", "可实现快速部署、动态巡查与现场信息回传，提升活动组织与应急协调能力。"],
    ["展會、賽事及大型演出等場景", "可實現快速部署、動態巡查與現場資訊回傳，提升活動組織與應急協調能力。"],
  ] : [
    ["Fire response and other potentially hazardous environments", "Remote reconnaissance, environmental monitoring and emergency support reduce personnel exposure and inform on-site decisions."],
    ["火警救援等潜在危险环境", "可实现远程探查、环境监测与应急防护，减少人员风险暴露，为现场决策提供依据。"],
    ["火警救援等潛在危險環境", "可實現遠端探查、環境監測與應急防護，減少人員風險暴露，為現場決策提供依據。"],
  ])[language];
  return (
    <div className={`product-detail-editorial pretty-copy ${locale === "en" ? "" : `zh-page ${locale}-page`}`}>
      <Header content={content} productSlug={slug} />
      <main id="main-content">
        <ProductHero locale={locale} slug={slug} />
        <section id="product-benefits" className="pearl-surface section-summary">
          <AuroraBackground tone="pearl" />
          <div className="section-shell">
            <h2>{copy.benefits}</h2>
            <div className="mt-9 grid gap-8 md:grid-cols-3">
              {product.benefits.map((benefit, index) => (
                <Reveal key={benefit.title} delay={index * .09}>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        {slug === "force-01" && (
          <section className="pearl-surface titanium-section light-copy" aria-labelledby="field-video-title">
            <AuroraBackground tone="pearl" />
            <div className="section-shell">
              <h2 id="field-video-title" className="text-3xl font-bold md:text-4xl">{["FORCEO1 in action", "FORCEO1 实拍演示", "FORCEO1 實拍演示"][language]}</h2>
              <div className="mt-10 grid gap-8 md:grid-cols-2">
                <figure>
                  <FieldVideo file="stairs" label={["Stair climbing", "楼梯攀爬", "樓梯攀爬"][language]} />
                  <figcaption className="mt-3 text-sm text-slate-300">{["Stair climbing", "楼梯攀爬", "樓梯攀爬"][language]}</figcaption>
                </figure>
                <figure>
                  <FieldVideo file="obstacles" label={["Obstacle course", "赛道演示", "賽道演示"][language]} />
                  <figcaption className="mt-3 text-sm text-slate-300">{["Obstacle course", "赛道演示", "賽道演示"][language]}</figcaption>
                </figure>
              </div>
            </div>
          </section>
        )}
        {slug !== "force-06" && <BrochureSection topic={slug} locale={locale} />}
        <section id="product-applications" className="pearl-surface titanium-section light-copy">
          <AuroraBackground tone="pearl" />
          <div className="section-shell">
            <h2>{copy.applications}</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {(isSphere ? [3, 4, 6, 8] : [2, 5]).map(index => (
                <Reveal key={index}>
                  <ProductFigure product={product} index={index} locale={locale} />
                  {!isSphere && index === 2 && <div className="sphere-scene-copy">
                    <h3>{["Private property patrol", "私人场所巡查", "私人場所巡查"][language]}</h3>
                    <p>{["At homes, offices and farms, operators can check entrances and blind spots remotely and speak to people on site before arranging a visit.", "在住宅、办公楼和农牧场，值守人员可远程查看入口与视野盲区，通过双向对讲核实情况，再决定是否到场。", "在住宅、辦公樓及農牧場，值守人員可遠程查看入口與視野盲區，透過雙向對講核實情況，再決定是否到場。"][language]}</p>
                  </div>}
                  {index === (isSphere ? 8 : 5) && (
                    <div className="sphere-scene-copy"><h3>{sceneTitle}</h3><p>{sceneDescription}</p></div>
                  )}
                </Reveal>
              ))}
            </div>
            <p className="editorial-scene-note">{editorial[locale].sceneNote}</p>
          </div>
        </section>
        <section id="specifications" className="pearl-surface scroll-mt-20 titanium-section light-copy py-20">
          <AuroraBackground tone="pearl" />
          <div className="section-shell grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="text-3xl font-bold">{copy.specs}</h2>
              <dl className="mt-8 divide-y divide-[var(--border-light)] border-y border-[var(--border-light)]" aria-live="polite">
                {product.specs.map((spec) => <div key={spec.label} className="grid gap-2 py-4 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-5"><dt className="text-sm text-slate-400">{spec.label}</dt><dd className="text-sm leading-6 text-slate-100">{spec.value}</dd></div>)}
              </dl>
              <p className="mt-5 text-xs leading-6 text-slate-400">{product.note}</p>
            </div>
            <div className="titanium-card self-start rounded-xl p-7">
              <h2 className="text-2xl font-semibold">{copy.payloads}</h2>
              {slug === "force-01" && <Image unoptimized src="/images/products/scenes-v2/force-01-backpack.webp" alt={product.category} width={1600} height={1196} sizes="(max-width: 1023px) 90vw, 40vw" className="mt-6 h-auto w-full" />}
              <ul className="mt-6 space-y-5">{product.payloads.map((payload) => <li key={payload} className="flex gap-3 text-sm leading-6 text-slate-300"><Check className="mt-1 h-4 w-4 shrink-0 text-orange-300" aria-hidden="true" />{payload}</li>)}</ul>
              <h3 className="mt-8 border-t border-slate-300 pt-6 text-xl font-semibold">{["Package contents", "产品清单", "產品清單"][language]}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{product.packageContents}</p>
              <a className="mt-6 inline-block font-semibold text-[var(--brand-link-light)] hover:underline"
                href={`/downloads/${slug}-${locale === "en" ? "en" : "zh"}.pdf`} download>
                {["Download brochure", "下载产品宣传册", "下載產品宣傳冊"][language]} · PDF
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer content={content} />
    </div>
  );
}
