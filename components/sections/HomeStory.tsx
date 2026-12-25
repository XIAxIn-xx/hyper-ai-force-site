import { SpecDiagram } from "@/components/site/SpecDiagram";
import { InstrumentReadout, SystemFlow } from "@/components/site/LabVisuals";
import { FlickeringGrid } from "@/components/ui/lab/FlickeringGrid";
import { GlowingEffect } from "@/components/ui/lab/GlowingEffect";
import { Spotlight } from "@/components/ui/lab/Spotlight";
import { HomeRail } from "./HomeRail";
import { force06Image, force06Model, getForce06 } from "@/data/force06";
import { ModelStudio } from "@/components/products/ModelStudio";
import { ScanLayer } from "@/components/site/ScanLayer";
import { SceneSwitcher } from "./SceneSwitcher";
import { sphereStory } from "@/data/sphereScenes";
import { imageSrc, videos } from "@/lib/media";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, ShieldCheck, RadioTower, Timer } from "lucide-react";
import type { Locale } from "@/data/hyper";
import { homeCopy } from "@/data/home";
import { getProducts, productPath } from "@/data/products";
import { localizedPath } from "@/lib/site";
import { BackgroundVideo } from "@/components/site/BackgroundVideo";
import { Reveal } from "@/components/sections/Reveal";
import styles from "./HomeStory.module.css";

const applicationImages = [
  { src: "/images/products/force05-20261109/force-05-street.webp", width: 1672, height: 941 },
  { src: "/images/products/scenes-v2/force-01-factory.webp", width: 1843, height: 853 },
  { src: "/images/products/scenes-v2/force-01-warehouse.webp", width: 1672, height: 941 },
  { src: "/images/products/force05-20261109/force-05-solar.webp", width: 1672, height: 941 }
];
const valueIcons = [ShieldCheck, RadioTower, Timer];

function SectionIntro({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return <Reveal className={styles.intro}>
    <div><p className={styles.eyebrow}>{eyebrow}</p><h2 className={styles.heading}>{title}</h2></div>
    <p className={styles.support}>{body}</p>
  </Reveal>;
}

export function HomeStory({ locale }: { locale: Locale }) {
  const copy = homeCopy[locale];
  const cargo = getForce06(locale);
  const products = [...getProducts(locale).items.map((product, index) => ({
    ...copy.products.items[index], slug: product.slug, model: product.model, highlights: product.highlights,
    view: product.views[product.slug === "force-05" ? 3 : 0]
  })), {
    slug: "force-06" as const, model: force06Model, category: cargo.category, highlights: cargo.highlights.map(([label,value]) => ({label,value})), cta: cargo.learn,
    body: locale === "en" ? "Carry up to 200 kg across rough terrain and supply up to 5 kW of power to tools on site." :
      locale === "zh-cn" ? "在崎岖地形上运送最多 200 kg 物资，为现场设备提供最高 5 kW 电力。" : "在崎嶇地形上運送最多 200 kg 物資，為現場設備提供最高 5 kW 電力。",
    view: { src: force06Image("cargo"), width: 768, height: 512, label: cargo.applications[3][0] }
  }];
  const casePath = `${localizedPath(locale, "applications")}#case-study`;
  const contactPath = localizedPath(locale, "contact");

  return <div className={styles.home}>
    <HomeRail top={locale === "en" ? "Back to top" : locale === "zh-cn" ? "回到顶部" : "回到頂部"}
      chapters={(["products","applications","technology","value","field","cooperation"] as const).map(key => [key, copy[key].eyebrow])} />
    <section id="home-products" aria-labelledby="home-products-title" className={`${styles.section} ${styles.light}`}>
      <div className="section-shell">
        <Reveal className={styles.intro}>
          <div><p className={styles.eyebrow}>{copy.products.eyebrow}</p><h2 id="home-products-title" className={styles.heading}>{copy.products.title}</h2></div>
          <p className={styles.support}>{copy.products.body}</p>
        </Reveal>
        <div className={styles.productGrid}>
          {products.map((product, index) => {
            const {view} = product;
            return <Reveal key={product.slug} delay={0.08 + index * 0.08} className={styles.product}>
              <article>
              <Link href={productPath(locale, product.slug)} className={`${styles.productImage} scan-host`} aria-label={product.cta}>
                <Image unoptimized src={imageSrc(view.src)} alt={`${product.model} · ${view.label}`} width={view.width} height={view.height} sizes="(max-width: 767px) calc(100vw - 32px), 570px" className={styles.contain} />
                <ScanLayer index={index} />
                <span className="scan-reticle" aria-hidden="true"><i/>0{index+1} / 03</span>
                {product.slug !== "force-06" && <span className={styles.modelPreview} aria-hidden="true" />}
              </Link>
              <div className={styles.productDetails}>
                <p className={styles.category}>{product.category}</p>
                <div className="instrument-heading"><h3 className={styles.productName}>{product.model}</h3><SpecDiagram slug={product.slug}/></div>
                <p className={styles.body}>{product.body}</p>
                <InstrumentReadout items={product.highlights} />
                <div className={styles.productActions}><ModelStudio slug={product.slug} locale={locale} /><Link href={productPath(locale, product.slug)} className={styles.textLink}>{product.cta}<ArrowUpRight size={18} aria-hidden="true" /></Link></div>
              </div>
              </article>
            </Reveal>;
          })}
        </div>
      </div>
    </section>

    <section id="home-applications" className={`${styles.section} ${styles.paper}`}>
      <div className="section-shell">
        <SectionIntro {...copy.applications} />
        <SceneSwitcher scenes={copy.applications.items.map((base, index) => {
          const item = index === 0 ? sphereStory(locale, "street") : index === 3 ? sphereStory(locale, "solar") : base;
          return { title: item.title, body: item.body, ...applicationImages[index] };
        })} />
        <Link href={localizedPath(locale, "applications")} className={`${styles.textLink} ${styles.sectionLink}`}>{copy.applications.cta}<ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
    </section>

    <section id="home-technology" className={`${styles.section} ${styles.dark} ${styles.techGrid}`}>
      <div className="section-shell">
        <SectionIntro {...copy.technology} />
        <div className={styles.technologyGrid}>
          <Reveal><figure className={`${styles.systemFigure} metallic-surface metallic-brushed metallic-edge metallic-hover`}>
            <Image unoptimized src={imageSrc("/images/capabilities/rsp-platform.png")} alt={copy.technology.imageAlt} width={2560} height={1440} sizes="(max-width: 1023px) calc(100vw - 32px), 660px" className={styles.systemImage} />
            <figcaption>RSP <span aria-hidden="true">/</span> {locale === "en" ? "Hyper AIForce" : "超流智能"}</figcaption>
            <SystemFlow operator={locale === "en" ? "Operator" : locale === "zh-cn" ? "操作人员" : "操作人員"} />
          </figure></Reveal>
          <div className={styles.capabilities}>
            {copy.technology.items.map((item, index) => <Reveal key={item.title} delay={0.08 + index * 0.07}><article><span className={styles.index}>0{index + 1}</span><h3>{item.title}</h3><p>{item.body}</p></article></Reveal>)}
          </div>
        </div>
        <div className={styles.technologyFooter}><p>{copy.technology.note}</p><div className={styles.linkRow}><Link href={localizedPath(locale, "technology")} className={styles.textLink}>{copy.technology.cta}<ArrowUpRight size={18} aria-hidden="true" /></Link><Link href={localizedPath(locale, "solutions")} className={styles.textLink}>{copy.technology.solutions}<ArrowUpRight size={18} aria-hidden="true" /></Link></div></div>
      </div>
    </section>

    <section id="home-value" className={`${styles.section} ${styles.light}`}>
      <div className="section-shell">
        <SectionIntro {...copy.value} />
        <div className={styles.valueGrid}>
          {copy.value.items.map((item, index) => {
            const Icon = valueIcons[index];
            return <Reveal key={item.label} delay={0.06 + index * 0.08} className={styles.value}>
              <article>
              <GlowingEffect spread={48} proximity={65} inactiveZone={.05} />
              <div className={styles.valueLabel}><span>0{index + 1} / {item.label}</span><Icon size={26} strokeWidth={1.5} aria-hidden="true" /></div>
              <h3>{item.title}</h3><p>{item.body}</p>
              </article>
            </Reveal>;
          })}
        </div>
      </div>
    </section>

    <section id="home-field" className={`${styles.section} ${styles.paper}`}>
      <div className="section-shell">
        <SectionIntro {...copy.field} />
        <div className={styles.caseGrid}>
          <Reveal className={styles.caseImage}>
            <BackgroundVideo src={videos.glpField} poster="/images/generated/glp-case-study-a-poster-20261123.jpg" label={copy.field.imageAlt} className={styles.caseVideo} />
          </Reveal>
          <Reveal delay={0.1}><article className={styles.caseCopy}><p className={styles.eyebrow}>Global Logistic Properties</p><h3>{copy.field.name}</h3><p>{copy.field.description}</p><p className={styles.outcome}>{copy.field.outcome}</p><Link href={casePath} className={styles.textLink}>{copy.field.cta}<ArrowUpRight size={18} aria-hidden="true" /></Link></article></Reveal>
        </div>
      </div>
    </section>

    <section id="home-cooperation" className={`${styles.section} ${styles.cooperation}`}>
      <div className="lab-end" aria-hidden="true"><FlickeringGrid color="#7acfff" squareSize={3} gridGap={9} maxOpacity={.38} /><Spotlight /></div>
      <div className={`section-shell metallic-surface metallic-edge metallic-hover ${styles.cooperationPanel}`}>
        <SectionIntro {...copy.cooperation} />
        <div className={styles.cooperationGrid}>{copy.cooperation.items.map((item, index) => <Reveal key={item.title} delay={0.06 + index * 0.07}><article><span className={styles.index}>0{index + 1}</span><h3>{item.title}</h3><p>{item.body}</p></article></Reveal>)}</div>
        <div className={styles.linkRow}><Link href={contactPath} data-analytics-event="inquiry_click" className={styles.primaryButton}>{copy.cooperation.cta}<ArrowRight size={18} aria-hidden="true" /></Link><Link href={contactPath} data-analytics-event="inquiry_click" className={styles.textLink}>{copy.cooperation.secondary}<ArrowUpRight size={18} aria-hidden="true" /></Link></div>
      </div>
    </section>
  </div>;
}
