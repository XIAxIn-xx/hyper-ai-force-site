"use client";

import Image from "next/image";
import { Download } from "lucide-react";
import { useState } from "react";
import type { Locale } from "@/data/hyper";
import { resources, resourceCopy } from "@/data/resources";
import styles from "./ResourceLibrary.module.css";

export function ResourceLibrary({ locale }: { locale: Locale }) {
  const copy = resourceCopy[locale];
  const language = locale === "en" ? "en" : "zh";
  const documents = resources.filter(item => item.language === language);
  const [selected, setSelected] = useState<string>();
  const active = documents.find(item => item.id === selected) ?? documents[0];
  const groups = Array.from(new Set(documents.map(item => item.group)));
  return <div className={`section-shell ${styles.library}`}>
    <div className={styles.preview} aria-hidden="true">
      {documents.map(item => <Image key={item.id} alt="" unoptimized fill
        src={`/downloads/${item.id}.webp`} data-active={active === item} />)}
    </div>
    <div>
      {groups.map(group =>
        <section key={group} id={group} className={styles.group}>
          <h2>{group === "company" ? copy.company : group === "force-01" ? "FORCE 01" : "FORCE 05"}</h2>
          {documents.filter(item => item.group === group).map(item =>
            <a key={item.id} href={item.href} download={item.title + ".pdf"}
              data-analytics-event="file_download" data-resource={item.id}
              onFocus={() => setSelected(item.id)} onPointerEnter={() => setSelected(item.id)}>
              <Image alt="" src={`/downloads/${item.id}.webp`} unoptimized width={56} height={76} />
              <span><strong lang={item.language === "en" ? "en" : locale}>{locale === "zh-hk" && "titleHK" in item ? item.titleHK : item.title}</strong>
                <small>{copy[item.language]} · PDF · {item.size}</small>
              </span>
              <span className={styles.action}>{copy.download}<Download size={17} aria-hidden="true" /></span>
            </a>)}
        </section>)}
    </div>
  </div>;
}
