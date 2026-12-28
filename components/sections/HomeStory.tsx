import { ForceSignature } from "./ForceSignature";
import { SceneSwitcher } from "./SceneSwitcher";
import { ProductLineup } from "./ProductsSection";
import { sphereStory } from "@/data/sphereScenes";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/data/hyper";
import { homeCopy } from "@/data/home";
import { localizedPath } from "@/lib/site";
import { Reveal } from "./Reveal";
import styles from "./HomeStory.module.css";

function SectionIntro({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return <Reveal className={styles.intro}>
    <div><p className={styles.eyebrow}>{eyebrow}</p><h2 className={styles.heading}>{title}</h2></div>
    <p className={styles.support}>{body}</p>
  </Reveal>;
}

export function HomeStory({ locale }: { locale: Locale }) {
  const copy = homeCopy[locale];
  const scenes = [
    { ...sphereStory(locale, "street"), src: "/images/products/force05-20261109/force-05-street.webp", width: 1671, height: 941 },
    { ...copy.applications.items[1], src: "/images/products/scenes-v2/force-01-factory.webp", width: 1600, height: 740 },
    { ...sphereStory(locale, "solar"), src: "/images/products/force05-20261109/force-05-solar.webp", width: 1672, height: 941 }
  ];
  const casePath = `${localizedPath(locale, "applications")}#case-study`;
  const contactPath = localizedPath(locale, "contact");

  return <div className={styles.home}>
    <section id="home-products" className={styles.section}>
      <div className="section-shell">
        <SectionIntro {...copy.products} />
        <ProductLineup locale={locale} home />
      </div>
    </section>
    <section id="home-applications" className={styles.section}>
      <div className="section-shell">
        <SectionIntro {...copy.applications} />
        <SceneSwitcher scenes={scenes} />
        <Link href={localizedPath(locale, "applications")} className={styles.textLink}>{copy.applications.cta}<ArrowRight size={18} aria-hidden="true" /></Link>
      </div>
    </section>
    <section id="home-field" className={styles.section}>
      <div className={`section-shell ${styles.caseGrid}`}>
        <Image unoptimized src="/images/generated/glp-case-study-a-poster-20261123.jpg" alt={copy.field.imageAlt}
          width={1920} height={1080} className={styles.caseImage} />
        <div>
          <p className={styles.eyebrow}>{copy.field.eyebrow}</p>
          <h2 className={styles.heading}>{copy.field.name}</h2>
          <p className={styles.support}>{copy.field.description}</p>
          <Link href={casePath} className={styles.textLink}>{copy.field.cta}<ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
    <ForceSignature href={contactPath} cta={copy.cooperation.secondary} />
  </div>;
}
