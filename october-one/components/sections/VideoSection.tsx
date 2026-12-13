"use client";
import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Play } from "lucide-react";
import type { Video } from "@/lib/content";
import { https } from "@/lib/url";
import { links } from "@/data/site";

const source = (v: Video) => v.platform === "youtube" ? `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1` : `https://www.tiktok.com/player/v1/${v.id}?autoplay=1`;

export function VideoCard({ video }: { video: Video }) {
  const t = useTranslations("videos");
  const [playing, setPlaying] = useState(false);
  return (
    <figure>
      <div className={`relative grid place-items-center border border-line bg-violet-deep ${video.platform === "tiktok" ? "aspect-[9/16]" : "aspect-video"}`}>
        {video.platform === "file" ? (
          <video controls preload="none" playsInline poster={video.poster} className="absolute inset-0 size-full object-contain" aria-label={video.title}>
            <source src={`/video/${video.id}`} type={video.id.endsWith(".webm") ? "video/webm" : "video/mp4"} />
            {video.captions && <track kind="captions" src={video.captions} srcLang="en" label="English" default />}
          </video>
        ) : playing ? (
          <iframe title={video.title} src={source(video)} allow="autoplay; encrypted-media; fullscreen" allowFullScreen className="absolute inset-0 size-full border-0" />
        ) : (
          <>
          {video.platform === "youtube" && <Image src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />}
          <button type="button" onClick={() => setPlaying(true)} aria-label={t("play", { title: video.title })} className="relative grid size-16 place-items-center rounded-full bg-paper text-ink transition-[background-color,scale] hover:scale-105 hover:bg-violet"><Play aria-hidden fill="currentColor" /></button>
          </>
        )}
      </div>
      <figcaption className="heading mt-4 text-2xl">{video.title}</figcaption>
      {video.platform !== "file" && <p className="text-sm text-mute">{t("privacy")}</p>}
    </figure>
  );
}

export function VideoLinks() {
  const t = useTranslations("videos");
  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <a className="btn" href={https(links.youtube) || links.linktree} target="_blank" rel="noreferrer">{links.youtube ? t("youtube") : t("youtubeVia")}</a>
      <a className="btn" href={https(links.tiktok) || links.linktree} target="_blank" rel="noreferrer">{links.tiktok ? t("tiktok") : t("tiktokVia")}</a>
    </div>
  );
}
