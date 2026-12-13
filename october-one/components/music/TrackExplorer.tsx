"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Vinyl } from "./Vinyl";
import { Listening } from "./Listening";

export type Track = {
  slug: string; title: string; meta: string; description: string; art: string | null;
  embed: string; preview: string; links: { label: string; url: string }[];
};

export function TrackExplorer({ tracks }: { tracks: Track[] }) {
  const t = useTranslations("player");
  const s = useTranslations("song");
  const [playing, setPlaying] = useState(false);
  const [slug, setSlug] = useState(tracks[0].slug);
  const track = tracks.find((x) => x.slug === slug)!;
  return (
    <div className="grid items-center gap-10 md:grid-cols-[5fr_6fr] md:gap-16">
      <div key={slug} className="page-in"><Vinyl title={track.title} art={track.art} spinning={playing} /></div>
      <div>
        <div role="group" aria-label={t("choose")} className="flex flex-wrap gap-x-8 gap-y-2 border-b border-line">
          {tracks.map((x) => (
            <button key={x.slug} type="button" aria-pressed={slug === x.slug} onClick={() => { setSlug(x.slug); setPlaying(false); }} lang="en" className="title -mb-px border-b-2 border-transparent py-3 text-2xl text-mute hover:text-paper aria-pressed:border-violet aria-pressed:text-paper">{x.title}</button>
          ))}
        </div>
        <div key={slug} className="page-in">
          <h3 lang="en" className="title mt-8 text-feature">{track.title}</h3>
          <p className="mt-3 text-violet">October One</p>
          <p className="mt-1 text-mute">{track.meta}</p>
          {track.description && <p className="mt-5 max-w-md">{track.description}</p>}
          <Listening track={track} onPlaying={setPlaying} />
          <p className="mt-6"><Link href={{ pathname: "/music/[slug]", params: { slug: track.slug } }} className="text-link">{s("open", { title: track.title })}</Link></p>
        </div>
      </div>
    </div>
  );
}
