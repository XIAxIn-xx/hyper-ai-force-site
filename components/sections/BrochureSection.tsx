import { productName, productSlugs } from "@/data/products";
import Image from "next/image";
import { brochures, type Feature } from "@/data/brochures";
import type { Locale } from "@/data/hyper";

export function BrochureSection({ topic, locale }: { topic: keyof typeof brochures; locale: Locale }) {
  const { title, intro, stories }: Feature = brochures[topic];
  const lang = locale === "en" ? 0 : locale === "zh-cn" ? 1 : 2;
  const columns = stories.length % 3 === 0 ? "md:grid-cols-3" : "md:grid-cols-2";
  return (
    <section className="pearl-surface section-summary" aria-label={title[lang]}>
      <div className="section-shell">
        <h2>{title[lang]}</h2>
        {intro && <p className="max-w-3xl">{intro[lang]}</p>}
        {topic === "about" && (
          <div className="relative mt-8 overflow-hidden rounded-[var(--card-radius)] bg-[#e2e1e5]">
            <div className="p-6 md:absolute md:inset-y-0 md:flex md:w-[45%] md:flex-col md:justify-center md:p-[4%]">
              <h3>{["Connecting AI with the physical world", "连接人工智能与物理世界", "連接人工智能與物理世界"][lang]}</h3>
              <p>{[
                "HAiF combines robots, software platforms and modular hardware for inspection, security and field operations.",
                "超流智能以机器人为硬件载体，结合软件平台及模块化硬件等能力，为巡检、安防与现场作业等实际场景，提供软硬件协同的应用方案。",
                "超流智能以機器人為硬件載體，結合軟件平台及模組化硬件等能力，為巡檢、安防與現場作業等實際場景，提供軟硬件協同的應用方案。"
              ][lang]}</p>
            </div>
            <Image unoptimized src="/images/brochures/matrix.webp" width={1800} height={1013}
              alt={productSlugs.map(slug => productName(locale, slug)).join(" · ")} className="aspect-square w-full object-cover object-right md:aspect-video" />
          </div>
        )}
        <div className={`mt-9 grid gap-x-8 gap-y-10 ${columns}`}>
          {stories.map(({ title, body, detail, image }) => (
            <article key={title[0]} className={image ? "" : "border-t border-slate-300 pt-5"}>
              {image && (
                <div className={`relative mb-5 overflow-hidden rounded-[var(--card-radius)] ${topic === "applications" ? "aspect-[4/3]" : "aspect-video"}`}>
                  <Image unoptimized fill src={`/images/brochures/${image}.webp`} alt={title[lang]}
                    className={topic === "technology" ? "object-contain" : "object-cover"} />
                </div>
              )}
              <h3>{title[lang]}</h3>
              <p>{body[lang]}</p>
              {detail && <p className="border-t border-slate-300 pt-3 text-sm">{detail[lang]}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
