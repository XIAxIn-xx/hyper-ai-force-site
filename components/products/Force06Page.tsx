import { LabField, SpecValue } from "@/components/site/LabVisuals";
import { ModelStudio } from "@/components/products/ModelStudio";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { force06Applications, force06Image, force06Model, force06Steps, getForce06 } from "@/data/force06";
import { getHyperContent, type Locale } from "@/data/hyper";
import { localizedPath } from "@/lib/site";
import styles from "./Force06Page.module.css";

export function Force06Page({ locale }: { locale: Locale }) {
  const copy = getForce06(locale);
  const content = getHyperContent(locale);

  return <div className={styles.page}>
    <Header content={content} />
    <main id="main-content">
      <section className={styles.hero} aria-labelledby="force-06-title">
        <LabField />
        <div className={styles.shell}>
          <Link className={styles.back} href={localizedPath(locale, "products")}><ArrowLeft size={16} aria-hidden="true" />{copy.back}</Link>
          <div className={styles.heroGrid}>
            <figure className={styles.vehicle}>
              <div className={styles.vehicleImage}>
                <Image src={force06Image("platform")} unoptimized priority alt={force06Model} width={1804} height={800} />
              </div>
              <figcaption><span>{force06Model} / 01</span><span>{copy.caption}</span></figcaption>
              <div className="mt-4"><ModelStudio slug="force-06" locale={locale} /></div>
            </figure>
            <div className={styles.heroCopy}>
              <p className={styles.category}>{copy.category}</p>
              <h1 id="force-06-title">{force06Model}</h1>
              <p className={styles.tagline}>{copy.tagline}</p>
              <p className={styles.description}>{copy.description}</p>
              <dl className={styles.metrics}>{copy.highlights.map(([label, value]) => <div key={label}><dt>{label}</dt><dd><SpecValue value={value}/></dd></div>)}</dl>
              <div className={styles.actions}>
                <Link href={localizedPath(locale, "contact") + "?product=force-06"} data-analytics-event="inquiry_click" data-product="force-06">{copy.demo}<ArrowRight size={15} aria-hidden="true" /></Link>
                <a href="#specifications">{copy.specs}</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className={styles.benefits} aria-labelledby="force-06-benefits">
        <div className={styles.shell}>
          <h2 id="force-06-benefits">{copy.benefitsTitle}</h2>
          <div className={styles.benefitsGrid}>{copy.benefits.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
        </div>
      </section>
      <section className={styles.applications} aria-labelledby="force-06-applications">
        <div className={styles.shell}>
          <h2 id="force-06-applications">{copy.applicationsTitle}</h2>
          <p className={styles.intro}>{copy.applicationsNote}</p>
          <div className={styles.appGrid}>{copy.applications.map(([title, body], index) => <article key={title}>
            <div className={styles.appImage}><Image src={force06Image(force06Applications[index])} unoptimized alt={title} fill sizes="(max-width: 480px) 95vw, 225px" /></div>
            <div><h3>{title}</h3><p>{body}</p></div>
          </article>)}</div>
        </div>
      </section>
      <section className={styles.operation} aria-labelledby="force-06-operation">
        <div className={styles.shell}>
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
      <section className={styles.specs} id="specifications" aria-labelledby="force-06-specs">
        <div className={styles.shell}>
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
    <Footer content={content} contactSummary />
  </div>;
}
