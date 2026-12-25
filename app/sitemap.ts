import type { MetadataRoute } from "next";
import { locales, localizedPath, sections, siteUrl } from "@/lib/site";
import { productSlugs } from "@/data/products";
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", ...sections, ...productSlugs.map(slug => `products/${slug}`)];
  return locales.flatMap(locale => routes.map(route => ({ url: siteUrl + localizedPath(locale, route), alternates: { languages: Object.fromEntries(locales.map(language => [language === "en" ? "en" : language === "zh-cn" ? "zh-CN" : "zh-HK", siteUrl + localizedPath(language, route)])) } })));
}
