"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Play } from "lucide-react";

export function MusicPlayer({ title, src }: { title: string; src: string }) {
  const t = useTranslations("release");
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="flex min-h-[11rem] items-center">
      {loaded ? (
        <div className="relative w-full">
          <p className="absolute inset-0 grid place-items-center text-mute">{t("loading")}</p>
          <iframe title={t("player", { title })} src={src} height="175" allow="autoplay *; encrypted-media *" sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation-by-user-activation" className="relative w-full rounded-xl border-0" />
        </div>
      ) : (
        <button type="button" onClick={() => setLoaded(true)} className="group flex w-full items-center gap-5 text-left">
          <span className="grid size-16 shrink-0 place-items-center rounded-full bg-paper text-ink transition-[background-color,scale] group-hover:scale-105 group-hover:bg-violet"><Play aria-hidden fill="currentColor" /></span>
          <span>
            <span className="block text-lg">{t("load")}</span>
            <span className="block text-sm text-mute">{t("privacy")}</span>
          </span>
        </button>
      )}
    </div>
  );
}
