import { InstrumentReadout, SpecValue } from "@/components/site/LabVisuals";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ModelStudio } from "@/components/products/ModelStudio";
import { productOverview, StudioImage } from "@/components/products/ProductHero";
import { homeCopy } from "@/data/home";
import { getForce06 } from "@/data/force06";
import type { Locale } from "@/data/hyper";
import { getProducts, productPath, productSlugs, type ProductSlug } from "@/data/products";
import { HomeMatrix } from "./HomeMatrix";
import { SectionHeading } from "./SectionHeading";

const overview = {
  "zh-cn": {
    "force-01": "原力一号提供点足和轮足两种机型。全景遥操背包集成四路低照度摄像头，操作人员可通过实时画面观察周围环境，远程控制机器人行进。",
    "force-05": "原力五号通过内部重摆驱动球体滚动，飞轮帮助机身保持稳定。机器人可在狭窄空间原地转向，并将现场视频实时传回操作终端。",
    "force-06": "原力六号采用四轮越野底盘，模块化载货平台可装载工具、备件和补给。运输途中，车辆可跟随作业人员，也可沿预设航点行驶。"
  },
  "zh-hk": {
    "force-01": "原力一號提供點足和輪足兩種機型。全景遙操背包整合四路低照度攝影機，操作人員可透過即時影像觀察周圍環境，遙控機械人行進。",
    "force-05": "原力五號透過內部重擺驅動球體滾動，飛輪協助機身保持穩定。機械人可在狹窄空間原地轉向，並將現場影像即時傳回操作終端。",
    "force-06": "原力六號採用四輪越野底盤，模組化載貨平台可裝載工具、備件及補給。運送途中，車輛可跟隨作業人員，亦可沿預設航點行駛。"
  },
  en: {
    "force-01": "FORCEO1 comes in point-footed and wheel-legged versions. Four low-light cameras in the teleoperation backpack give operators a live view of the surroundings as they steer the robot remotely.",
    "force-05": "An internal pendulum drives the spherical shell of FORCEO5, while a flywheel keeps it stable. The robot can turn in place in tight spaces and stream live video to the operator.",
    "force-06": "FORCEO6 carries tools, spare parts and supplies on a modular deck above a four-wheel off-road chassis. It can follow a crew member or travel between preset waypoints."
  }
};

function overviewSpecs(locale: Locale, slug: ProductSlug) {
  if (slug === "force-06") {
    const specs = getForce06(locale).specifications;
    // Drive, ground clearance at full load and battery capacity.
    return [3, 7, 8].map(i => ({ label: specs[i][0], value: specs[i][1] }));
  }
  const { specs } = getProducts(locale).items.find(item => item.slug === slug)!;
  // O1: weight by variant and step height. O5: diameter, speed and turning radius.
  return slug === "force-01" ? [specs[0], specs[1], specs[16]] : [specs[0], specs[3], specs[12]];
}

export function ProductLineup({ locale, home = false }: { locale: Locale; home?: boolean }) {
  const copy = homeCopy[locale].products;
  const catalogue = getProducts(locale);
  const slugs = home ? [productSlugs[0], ...productSlugs] : productSlugs;
  const cards = slugs.map((slug, index) => {
      const product = productOverview(locale, slug);
      const intro = copy.items[slug];
      const name = product.name;
      const learn = slug === "force-06" ? getForce06(locale).learn : catalogue.learnMore;
      return <article key={index} id={home ? undefined : slug}>
        {!home && <StudioImage slug={slug} locale={locale} scanIndex={index} />}
        <p className="editorial-kicker">{home ? intro.category : product.category}</p>
        <h3>{name}</h3>
        <div>
          <p>{home ? intro.body : overview[locale][slug]}</p>
        </div>
        {home ? <InstrumentReadout items={product.highlights.map(({ value }, i) => ({ value, label: intro.metrics[i] }))} />
          : <dl>{overviewSpecs(locale, slug).map(item =>
          <div key={item.label}><dt>{item.label}</dt><dd aria-label={item.value}><SpecValue value={item.value} /></dd></div>
        )}</dl>}
        <div className="lineup-actions">
          <ModelStudio initialIndex={home && index === 1 ? 1 : 0} slug={slug} locale={locale} displayName={name}
            launchLabel={home ? (slug === "force-06" ? copy.galleryButton : copy.modelButton) : undefined} />
          <Link href={productPath(locale, slug)}>{home ? intro.cta : learn}<ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </article>;
  });
  return home ? <HomeMatrix locale={locale}>{cards}</HomeMatrix> : <div className="lineup">{cards}</div>;
}

export function ProductsSection({ locale }: { locale: Locale }) {
  const copy = getProducts(locale);
  return <section id="products" className="titanium-section">
    <div className="section-shell">
      <SectionHeading title={copy.eyebrow} className="mb-10" />
      <ProductLineup locale={locale} />
    </div>
  </section>;
}
