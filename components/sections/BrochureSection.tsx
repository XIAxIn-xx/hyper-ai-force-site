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
