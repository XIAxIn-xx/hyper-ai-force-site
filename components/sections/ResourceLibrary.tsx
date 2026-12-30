"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Download, Eye, LoaderCircle, Minus, Plus, X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Locale } from "@/data/hyper";
import { productName } from "@/data/products";
import { resources, resourceCopy } from "@/data/resources";
import styles from "./ResourceLibrary.module.css";

type Resource = (typeof resources)[number];
const controls = {
  en: { preview: "Preview", close: "Close", prev: "Previous page", next: "Next page", zoomIn: "Zoom in", zoomOut: "Zoom out", fit: "Fit page", error: "Preview unavailable. Download the PDF to read it." },
  "zh-cn": { preview: "预览", close: "关闭", prev: "上一页", next: "下一页", zoomIn: "放大", zoomOut: "缩小", fit: "适应页面", error: "预览暂不可用，请下载 PDF 查看。" },
  "zh-hk": { preview: "預覽", close: "關閉", prev: "上一頁", next: "下一頁", zoomIn: "放大", zoomOut: "縮小", fit: "適應頁面", error: "預覽暫不可用，請下載 PDF 查看。" }
};

function titleOf(item: Resource, locale: Locale) {
  return locale === "zh-hk" && "titleHK" in item ? item.titleHK : item.title;
}

function DownloadLink({ item, locale }: { item: Resource; locale: Locale }) {
  const title = titleOf(item, locale);
  const label = resourceCopy[locale].download;
  return <a className={styles.action} href={item.href} download={title + ".pdf"}
    aria-label={label + " " + title} data-analytics-event="file_download" data-resource={item.id}>
    <Download size={17} aria-hidden="true" /><span>{label}</span>
  </a>;
}

function Reader({ item, locale, onClose }: { item: Resource; locale: Locale; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const center = useRef({ x: .5, y: .5 });
  const drag = useRef<{ x: number; y: number } | null>(null);
  const swipe = useRef<number | null>(null);
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const copy = controls[locale];
  const title = titleOf(item, locale);

  useEffect(() => {
    const modal = dialog.current!;
    modal.showModal();
    return () => modal.close();
  }, []);

  function turn(step: number) {
    if (page + step < 1 || page + step > item.pages) return;
    setZoom(1);
    setStatus("loading");
    setPage(page + step);
  }

  function scale(next: number) {
    const el = stage.current!;
    center.current = {
      x: (el.scrollLeft + el.clientWidth / 2) / el.scrollWidth,
      y: (el.scrollTop + el.clientHeight / 2) / el.scrollHeight
    };
    setZoom(next);
  }

  useLayoutEffect(() => {
    const el = stage.current!;
    el.scrollLeft = center.current.x * el.scrollWidth - el.clientWidth / 2;
    el.scrollTop = center.current.y * el.scrollHeight - el.clientHeight / 2;
  }, [zoom]);

  return <dialog ref={dialog} className={styles.reader} aria-labelledby="reader-title"
    onClose={e => { if (!e.currentTarget.open) onClose(); }}
    onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
    onKeyDown={e => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        turn(e.key === "ArrowRight" ? 1 : -1);
      }
    }}>
    <div className={styles.frame}>
      <div className={styles.bar}>
        <strong id="reader-title">{title}</strong>
        <DownloadLink item={item} locale={locale} />
        <button aria-label={copy.close} onClick={() => dialog.current?.close()}><X size={21} /></button>
      </div>
      <div ref={stage} className={styles.stage} aria-busy={status === "loading"}
        data-zoomed={zoom > 1}
        onPointerDown={e => {
          if (zoom === 1 || e.pointerType !== "mouse" || e.button !== 0) return;
          const el = e.currentTarget;
          el.setPointerCapture(e.pointerId);
          drag.current = { x: e.clientX + el.scrollLeft, y: e.clientY + el.scrollTop };
        }}
        onPointerMove={e => {
          if (drag.current) e.currentTarget.scrollTo(drag.current.x - e.clientX, drag.current.y - e.clientY);
        }}
        onLostPointerCapture={() => { drag.current = null; }}
        onTouchStart={e => { swipe.current = zoom === 1 && e.touches.length === 1 ? e.touches[0].clientX : null; }}
        onTouchEnd={e => {
          if (swipe.current === null) return;
          const dx = swipe.current - e.changedTouches[0].clientX;
          if (Math.abs(dx) > 55) turn(Math.sign(dx));
          swipe.current = null;
        }}>
        {status === "loading" && <LoaderCircle aria-hidden="true" className="absolute inset-0 m-auto motion-safe:animate-spin" />}
        {status === "error" ? <p role="alert">{copy.error}</p> :
          <Image key={page} unoptimized loading="eager" draggable={false}
            src={`/downloads/previews/${item.id}-${page}.webp`} alt={`${title} · ${page} / ${item.pages}`}
            width={item.width} height={item.height}
            style={{ width: `min(${100 * zoom}cqw, ${100 * zoom * item.width / item.height}cqh)` }}
            onLoad={() => setStatus("ready")} onError={() => setStatus("error")} />}
      </div>
      <div className={styles.tools}>
        <button disabled={page === 1} aria-label={copy.prev} onClick={() => turn(-1)}><ChevronLeft /></button>
        <span aria-live="polite">{page} / {item.pages}</span>
        <button disabled={page === item.pages} aria-label={copy.next} onClick={() => turn(1)}><ChevronRight /></button>
        <button disabled={zoom <= 1} aria-label={copy.zoomOut} onClick={() => scale(zoom - .5)}><Minus /></button>
        <button aria-label={copy.fit} title={copy.fit} onClick={() => scale(1)}>{zoom * 100}%</button>
        <button disabled={zoom >= 4} aria-label={copy.zoomIn} onClick={() => scale(zoom + .5)}><Plus /></button>
      </div>
    </div>
  </dialog>;
}

export function ResourceLibrary({ locale }: { locale: Locale }) {
  const copy = resourceCopy[locale];
  const language = locale === "en" ? "en" : "zh";
  const documents = resources.filter(item => item.language === language);
  const [selected, setSelected] = useState<Resource>(documents[0]);
  const [reading, setReading] = useState<Resource>();
  const groups = Array.from(new Set(documents.map(item => item.group)));
  const preview = controls[locale].preview;
  return <div className={`section-shell ${styles.library}`}>
    <button className={styles.preview} aria-label={preview + " " + titleOf(selected, locale)}
      aria-haspopup="dialog" onClick={() => setReading(selected)}>
      {documents.map(item => <Image key={item.id} alt="" unoptimized fill
        src={`/downloads/${item.id}.webp`} data-active={selected === item} />)}
      <span><Eye size={17} />{preview}</span>
    </button>
    <div>
      {groups.map(group =>
        <section key={group} id={group} className={styles.group}>
          <h2>{group === "company" ? copy.company : productName(locale, group)}</h2>
          {documents.filter(item => item.group === group).map(item =>
            <div className={styles.row} key={item.id} onFocus={() => setSelected(item)} onPointerEnter={() => setSelected(item)}>
              <button aria-haspopup="dialog" onClick={() => setReading(item)}>
                <Image alt="" src={`/downloads/${item.id}.webp`} unoptimized width={56} height={76} />
                <span><strong lang={item.language === "en" ? "en" : locale}>{titleOf(item, locale)}</strong>
                  <small>{copy[item.language]} · PDF · {item.size}</small>
                </span>
                <span className={styles.open}><Eye size={18} />{preview}</span>
              </button>
              <DownloadLink item={item} locale={locale} />
            </div>)}
        </section>)}
    </div>
    {reading && <Reader item={reading} locale={locale} onClose={() => setReading(undefined)} />}
  </div>;
}
