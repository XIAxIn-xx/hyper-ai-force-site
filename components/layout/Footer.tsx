import { SocialLinks } from "./SocialLinks";
import Link from "next/link";
import { contactEmail, labels, legalSections, localizedPath } from "@/lib/site";
import { PreferencesButton } from "@/components/site/CookiePreferences";
import type { HyperContent } from "@/data/hyper";
import { ZhText } from "@/components/ui/ZhText";

type FooterProps = {
  content: HyperContent;
  contactSummary?: boolean;
};

export function Footer({ content, contactSummary }: FooterProps) {
  const locale = content.lang === "en" ? "en" : content.lang === "zh-CN" ? "zh-cn" : "zh-hk";
  const copy = labels[locale];
  const isChinese = content.lang !== "en";

  return (
    <footer className="bg-[var(--bg-dark)] py-10 text-white">
      {contactSummary ? <div className="section-shell space-y-6">
        <Link href={localizedPath(locale)}><img className="h-8 w-auto" src="/images/logo/ai-force-logo-light.png" alt={isChinese ? "超流智能" : "HAiF"} /></Link>
        <address className="mt-8 max-w-sm text-sm not-italic leading-relaxed">
          <Link className="block font-semibold" href={localizedPath(locale, "contact")}>{copy.contact}</Link>
          <a href={"mailto:" + contactEmail} className="hover:underline">{contactEmail}</a>
          <p>{content.contact.address}</p>
        </address>
      </div> : <div className={`section-shell flex flex-col gap-5 border-t border-white/10 pt-8 md:flex-row md:justify-between ${isChinese ? "md:items-end" : "md:items-center"}`}>
        <div>
          <div className="text-base font-bold"><ZhText>{content.footerCompany}</ZhText></div>
          {content.footer ? <p className="zh-copy mt-2 max-w-xl text-sm text-slate-400"><ZhText>{content.footer}</ZhText></p> : null}
        </div>
        <div className={isChinese ? "text-base font-bold text-slate-400" : "text-sm text-slate-500"}>
          © {new Date().getFullYear()} <ZhText>{content.footerCompany}</ZhText>. <ZhText>{content.footerRights}</ZhText>
        </div>
      </div>}
      <div className="section-shell"><SocialLinks locale={locale} /></div>
      <div className="section-shell mt-7 border-t border-white/10 pt-5">
        <nav aria-label={content.lang === "en" ? "Footer navigation" : content.lang === "zh-CN" ? "页脚导航" : "頁尾導覽"} className="flex flex-wrap items-center gap-x-6 gap-y-1">
          {(["products", "technology", "solutions", "applications", "collaboration", "resources", "about", "contact"] as const).map(section => <Link key={section} href={localizedPath(locale, section)} className="inline-flex min-h-11 items-center text-sm text-slate-400 hover:text-orange-200">{copy[section]}</Link>)}
        </nav>
      <div className="flex flex-wrap items-center gap-x-6 border-t border-white/10 mt-4 pt-4">
        {legalSections.map(section => <Link key={section} href={localizedPath(locale, section)} className="inline-flex min-h-11 items-center text-sm text-slate-400 hover:text-orange-200">{copy[section]}</Link>)}
        <PreferencesButton>{copy.preferences}</PreferencesButton>
        </div>
        {isChinese && <p className="mt-3 text-xs text-slate-400">
          {locale === "zh-hk" ? "本網站使用小米 MiSans 字體" : "本网站使用小米 MiSans 字体"}
        </p>}
      </div>
    </footer>
  );
}
