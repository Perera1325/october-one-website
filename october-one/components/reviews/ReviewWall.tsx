"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Star } from "lucide-react";
import { reviewSongs, type Review } from "@/lib/reviews";

function Card({ r }: { r: Review }) {
  const t = useTranslations("reviews");
  const [open, setOpen] = useState(false);
  return (
    <figure data-spot="" className="reveal border-t-2 border-violet bg-violet-deep p-7">
      <p role="img" aria-label={t("stars", { count: r.rating })} className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => <Star key={n} aria-hidden className={`size-4 ${n <= r.rating ? "fill-violet text-violet" : "text-mute"}`} />)}
      </p>
      <blockquote className="heading mt-5 text-2xl leading-snug">{r.review}</blockquote>
      {r.moment && (
        <div className="mt-5">
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="text-link">{t("moment")}</button>
          {open && <p className="page-in mt-3 text-mute">{r.moment}</p>}
        </div>
      )}
      <figcaption className="mt-7">
        <span className="block">{r.name || t("anonymous")}</span>
        {r.country && <span className="block text-sm text-mute">{r.country}</span>}
        <span className="mt-2 block text-sm text-violet">{t(`songs.${r.song}`)}</span>
      </figcaption>
    </figure>
  );
}

export function ReviewWall({ reviews, open, filterable = false }: { reviews: Review[]; open: boolean; filterable?: boolean }) {
  const t = useTranslations("reviews");
  const [song, setSong] = useState("all");
  const songs = reviewSongs.filter((s) => reviews.some((r) => r.song === s));
  const list = song === "all" ? reviews : reviews.filter((r) => r.song === song);

  if (!reviews.length) {
    if (open) return <p className="text-lg text-mute">{t("empty")}</p>;
    // Layout preview only. No names, ratings or quotes, so it can't be mistaken for a fan.
    return (
      <ul className="grid gap-5 md:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <li key={n} className={`border border-dashed border-line-strong p-7 ${n === 2 ? "md:mt-10" : ""}`}>
            <span className="mark" aria-hidden />
            <p className="heading mt-6 text-2xl text-mute">{t("demo")}</p>
            <p className="mt-6 text-sm text-red">{t("demoLabel")}</p>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <>
      {filterable && songs.length > 1 && (
        <div role="group" aria-label={t("filter")} className="mb-8 flex flex-wrap gap-3">
          {["all", ...songs].map((s) => <button key={s} type="button" aria-pressed={song === s} onClick={() => setSong(s)} className="btn aria-pressed:border-violet aria-pressed:text-violet">{s === "all" ? t("all") : t(`songs.${s}`)}</button>)}
        </div>
      )}
      <ul className="columns-1 gap-5 md:columns-2 lg:columns-3">
        {list.map((r) => <li key={r.id} className="mb-5 break-inside-avoid"><Card r={r} /></li>)}
      </ul>
      <p className="mt-6 text-sm text-mute">{t("moderated")}</p>
    </>
  );
}
