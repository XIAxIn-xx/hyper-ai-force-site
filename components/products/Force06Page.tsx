import { AuroraBackground } from "@/components/ui/lab/AuroraBackground";
import { ProductHero } from "./ProductHero";
import Image from "next/image";
import { Check } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { force06Applications, force06Image, force06Steps, getForce06 } from "@/data/force06";
import { getHyperContent, type Locale } from "@/data/hyper";
import styles from "./Force06Page.module.css";

export function Force06Page({ locale }: { locale: Locale }) {
  const copy = getForce06(locale);
  const content = getHyperContent(locale);

  return <div className={`${styles.page} product-detail-editorial pretty-copy ${locale === "en" ? "" : "zh-page " + locale + "-page"}`}>
    <Header content={content} />
    <main id="main-content">
      <ProductHero locale={locale} slug="force-06" />
      <section className={`pearl-surface ${styles.benefits}`} aria-labelledby="force-06-benefits">
        <AuroraBackground tone="pearl" />
        <div className="section-shell">
          <h2 id="force-06-benefits">{copy.benefitsTitle}</h2>
          <div className={styles.benefitsGrid}>{copy.benefits.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
        </div>
      </section>
      <section className={`pearl-surface ${styles.applications}`} aria-labelledby="force-06-applications">
        <AuroraBackground tone="pearl" />
        <div className="section-shell">
          <h2 id="force-06-applications">{copy.applicationsTitle}</h2>
          <p className={styles.intro}>{copy.applicationsNote}</p>
          <div className={styles.appGrid}>{copy.applications.map(([title, body], index) => <article key={title}>
            <div className={styles.appImage}><Image src={force06Image(force06Applications[index])} unoptimized alt={title} fill sizes="(max-width: 480px) 95vw, 225px" /></div>
            <div><h3>{title}</h3><p>{body}</p></div>
          </article>)}</div>
        </div>
      </section>
      <section className={`pearl-surface ${styles.operation}`} aria-labelledby="force-06-operation">
        <AuroraBackground tone="pearl" />
        <div className="section-shell">
          <p className={styles.category}>{copy.actionCategory}</p>
          <h2 id="force-06-operation">{copy.actionTitle}</h2>
          <p className={styles.intro}>{copy.actionIntro}</p>
          <ol className={styles.steps}>{copy.steps.map(([title, body], index) => <li key={title}>
            <div className={styles.stepImage}><Image src={force06Image(force06Steps[index])} unoptimized alt={title} fill sizes="(max-width: 480px) 95vw, (max-width: 900px) 45vw, 24vw" /></div>
            <h3><span aria-hidden="true">0{index + 1}</span>{title}</h3><p>{body}</p>
          </li>)}</ol>
          <div className={styles.notice}><p><strong>{copy.actionNotice}</strong></p><p>{copy.rollout}</p></div>
        </div>
      </section>
      <section className={`pearl-surface ${styles.specs}`} id="specifications" aria-labelledby="force-06-specs">
        <AuroraBackground tone="pearl" />
        <div className="section-shell">
          <h2 id="force-06-specs">{copy.specs}</h2>
          <div className={styles.specGrid}>
            <div>
              <dl className={styles.specList}>{copy.specifications.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
              <p className={styles.specNote}>{copy.specNote}</p>
            </div>
            <div>
              <div className={styles.equipment}>
                <h3>{copy.equipmentTitle}</h3>
                <ul>{copy.equipment.map(item => <li key={item}><Check size={18} aria-hidden="true" />{item}</li>)}</ul>
              </div>
              <p className={styles.equipmentNote}>{copy.equipmentNote}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
    <Footer content={content} />
  </div>;
}
