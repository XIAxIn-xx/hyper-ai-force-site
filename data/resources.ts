import type { Locale } from "@/data/hyper";

export const resourceCopy: Record<Locale, { company: string; download: string; zh: string; en: string }> = {
  en: { company: "Company", download: "Download", zh: "Simplified Chinese", en: "English" },
  "zh-cn": { company: "企业资料", download: "下载", zh: "简体中文", en: "英文" },
  "zh-hk": { company: "企業資料", download: "下載", zh: "簡體中文", en: "英文" }
};

export const resources = ([
  { id: "company-en", group: "company", title: "HAiF Company Profile", language: "en", size: "4.1 MB" },
  { id: "company-zh", group: "company", title: "超流智能企业介绍", titleHK: "超流智能企業介紹", language: "zh", size: "6.2 MB" },
  { id: "haif-trifold", group: "company", title: "HAiF 三折页", titleHK: "HAiF 三摺頁", language: "zh", size: "4.7 MB" },
  { id: "force-01-en", group: "force-01", title: "FORCE 01 Brochure", language: "en", size: "6.0 MB" },
  { id: "force-01-zh", group: "force-01", title: "原力一号宣传册", titleHK: "原力一號宣傳冊", language: "zh", size: "5.5 MB" },
  { id: "force-01-specifications", group: "force-01", title: "FORCE 01 Product Specifications", language: "en", size: "1.7 MB" },
  { id: "force-05-zh", group: "force-05", title: "原力五号宣传册", titleHK: "原力五號宣傳冊", language: "zh", size: "5.9 MB" },
  { id: "force-05-en", group: "force-05", title: "FORCE 05 Brochure", language: "en", size: "5.9 MB" }
] as const).map(item => ({ ...item, href: `/downloads/${item.id}.pdf` }));
