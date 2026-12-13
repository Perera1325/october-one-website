"use client";
import { useTranslations } from "next-intl";
import { MusicPlayer } from "@/components/ui/MusicPlayer";
import { PreviewPlayer } from "./PreviewPlayer";
import type { Track } from "./TrackExplorer";

// Players and streaming links for one song, shared by the explorer and the song page.
export function Listening({ track, onPlaying, onTime }: { track: Track; onPlaying: (playing: boolean) => void; onTime?: (seconds: number) => void }) {
  const t = useTranslations("player");
  return (
    <>
      <div className="mt-8">
        {track.preview && <PreviewPlayer title={track.title} src={track.preview} onPlaying={onPlaying} onTime={onTime} />}
        {track.embed && <div className="mt-6 border-y border-line"><MusicPlayer title={track.title} src={track.embed} /></div>}
        {!track.embed && !track.preview && <p className="border-y border-line py-10 text-mute">{t("notYet")}</p>}
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {track.links.map((l) => <a key={l.label} className="btn" href={l.url} target="_blank" rel="noreferrer">{l.label}</a>)}
      </div>
    </>
  );
}
