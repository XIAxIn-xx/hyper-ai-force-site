"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Instagram, Linkedin, QrCode, X, Youtube } from "lucide-react";
import type { Locale } from "@/data/hyper";
import styles from "./SocialLinks.module.css";

function TikTok() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16 2a5.5 5.5 0 0 0 5.5 5.5V11a9 9 0 0 1-5.5-1.88V16a6.5 6.5 0 1 1-6.5-6.5q.55 0 1 .08v3.6a3 3 0 1 0 2 2.82V2Z"/>
  </svg>;
}

const profiles = [
  { name: "LinkedIn", Icon: Linkedin, href: "https://www.linkedin.com/company/haifrobo/" },
  { name: "YouTube", Icon: Youtube, href: "https://youtube.com/@haifrobo" },
  { name: "Instagram", Icon: Instagram, href: "https://www.instagram.com/haifrobo" },
  { name: "TikTok", Icon: TikTok, href: "https://www.tiktok.com/t/ZT5qMy1n4/" }
];

const labels = {
  en: ["Follow HAiF", "Scan to follow", "Close"],
  "zh-cn": ["关注我们", "扫码关注", "关闭"],
  "zh-hk": ["關注我們", "掃碼關注", "關閉"]
};

export function SocialLinks({ locale }: { locale: Locale }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(profiles[0]);
  const [follow, scan, close] = labels[locale];
  return <div className={styles.row}>
    <span>{follow}</span>
    <div className={styles.links}>
      {profiles.map(({ name, Icon, href }) =>
        <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>
          <Icon size={20} aria-hidden="true" />
        </a>)}
      <button type="button" aria-haspopup="dialog" aria-label={scan} title={scan} onClick={() => dialog.current?.showModal()}>
        <QrCode size={20} aria-hidden="true" />
      </button>
    </div>
    <dialog ref={dialog} className={styles.panel} aria-label={scan} onClick={event => {
      if (event.target === dialog.current) dialog.current.close();
    }}>
      <div>
        <div className="flex items-center justify-between">
          <strong>{scan}</strong>
          <button type="button" aria-label={close} onClick={() => dialog.current?.close()}><X size={19} /></button>
        </div>
        <div className={styles.links}>
          {profiles.map(profile => <button type="button" key={profile.name} aria-label={profile.name}
            title={profile.name} aria-pressed={active === profile} onClick={() => setActive(profile)}>
            <profile.Icon size={20} aria-hidden="true" />
          </button>)}
        </div>
        <a href={active.href} target="_blank" rel="noopener noreferrer">
          <img key={active.name} src={`/images/social/${active.name.toLowerCase()}.png`} alt={active.name + " · haifrobo"} loading="lazy" />
          {active.name} <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </dialog>
  </div>;
}
