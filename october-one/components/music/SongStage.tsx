"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import type { Line } from "@/lib/lyrics";
import { Vinyl } from "./Vinyl";
import { Listening } from "./Listening";
import { SyncedLyrics } from "./SyncedLyrics";
import type { Track } from "./TrackExplorer";

export function SongStage({ track, lines }: { track: Track; lines: Line[] }) {
  const t = useTranslations("song");
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  return (
    <>
      <div className="grid items-center gap-10 md:grid-cols-[6fr_5fr] md:gap-16">
        <Vinyl title={track.title} art={track.art} spinning={playing} />
        <div><Listening track={track} onPlaying={setPlaying} onTime={setTime} /></div>
      </div>
      {lines.length > 0 && (
        <section aria-labelledby="song-synced" className="mt-16 grid gap-8 border-t border-line pt-16 md:grid-cols-[2fr_3fr] md:gap-16">
          <div><h2 id="song-synced" className="heading text-4xl">{t("lyrics")}</h2><p className="mt-3 text-sm text-mute">{t("synced")}</p></div>
          <SyncedLyrics lines={lines} time={time} title={t("lyrics")} />
        </section>
      )}
    </>
  );
}
