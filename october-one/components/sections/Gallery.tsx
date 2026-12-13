"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import { photos, type Photo } from "@/data/media";

export function Gallery() {
  const locale = useLocale() as Locale;
  const t = useTranslations("gallery");
  const dialog = useRef<HTMLDialogElement>(null);
  const [filter, setFilter] = useState<Photo["category"] | "all">("all");
  const [index, setIndex] = useState(0);
  const categories = [...new Set(photos.map((p) => p.category))];
  const list = filter === "all" ? photos : photos.filter((p) => p.category === filter);
  const current = list[index] ?? list[0];
  const touch = useRef(0);
  const step = (by: number) => setIndex((i) => (i + by + list.length) % list.length);

  return (
    <>
      {categories.length > 1 && (
        <div role="group" aria-label={t("filter")} className="mb-10 flex flex-wrap gap-3">
          {(["all", ...categories] as const).map((c) => (
            <button key={c} type="button" aria-pressed={filter === c} onClick={() => { setFilter(c); setIndex(0); }} className="btn aria-pressed:border-violet aria-pressed:text-violet">{t(c)}</button>
          ))}
        </div>
      )}
      <ul className="grid gap-6 sm:grid-cols-12 md:gap-x-12 md:gap-y-20">
        {list.map((photo, i) => (
          <li key={photo.src} className={["sm:col-span-7", "sm:col-span-5 sm:mt-40", "sm:col-span-5 sm:col-start-2", "sm:col-span-6 sm:-mt-10"][i % 4]}>
            <figure className={i % 2 ? "drift" : ""}>
              <button type="button" data-tilt="3" data-spot="" className="group block w-full cursor-zoom-in overflow-hidden" onClick={() => { setIndex(i); dialog.current?.showModal(); }}>
                <Image src={photo.src} alt={photo.alt[locale]} width={photo.width} height={photo.height} loading={i ? "lazy" : "eager"} sizes="(min-width: 640px) 58vw, 100vw" className="reveal-img h-auto w-full transition-[scale,filter] duration-700 group-hover:scale-[1.03] group-hover:brightness-110" />
                <span className="sr-only">{t("view")}</span>
              </button>
              {photo.caption && <figcaption className="mt-3 text-mute">{photo.caption[locale]}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-label={t("dialog")}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink p-4 text-paper backdrop:bg-ink"
      >
        <form method="dialog" className="flex justify-end"><button className="grid size-11 place-items-center" aria-label={t("close")}><X aria-hidden /></button></form>
        <div
          className="relative h-[calc(100dvh-11rem)] touch-pan-y"
          onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => { const moved = e.changedTouches[0].clientX - touch.current; if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1); }}
        >
          {/* The original file, without re-compression. */}
          <Image key={current.src} src={current.src} alt={current.alt[locale]} fill unoptimized className="page-in object-contain" />
        </div>
        <p className="min-h-6 text-center text-sm">{current.caption?.[locale]}</p>
        <div className="flex items-center justify-center gap-6 pt-3">
          <button type="button" className="grid size-11 place-items-center" aria-label={t("previous")} onClick={() => step(-1)}><ChevronLeft aria-hidden /></button>
          <p aria-live="polite" className="text-sm text-mute">{t("count", { current: Math.min(index, list.length - 1) + 1, total: list.length })}</p>
          <button type="button" className="grid size-11 place-items-center" aria-label={t("next")} onClick={() => step(1)}><ChevronRight aria-hidden /></button>
        </div>
      </dialog>
    </>
  );
}
