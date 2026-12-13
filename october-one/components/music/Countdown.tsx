"use client";
import { useSyncExternalStore } from "react";
import { useLocale, useTranslations } from "next-intl";
import { countdown } from "@/data/countdown";
import { links } from "@/data/site";
import { releaseInstant } from "@/lib/countdown";

const everySecond = (changed: () => void) => { const id = setInterval(changed, 1000); return () => clearInterval(id); };
const clock = () => Math.floor(Date.now() / 1000) * 1000;

export function Countdown() {
  const t = useTranslations("countdown");
  const locale = useLocale();
  const target = releaseInstant(countdown);
  const now = useSyncExternalStore(everySecond, clock, () => null); // unknown while pre-rendering
  if (target === null) return null;
  if (now !== null && now >= target) {
    return <div className="min-h-24"><a className="btn btn-solid" href={countdown.listenUrl || links.linktree} target="_blank" rel="noreferrer">{t("listen", { title: countdown.title })}</a></div>;
  }
  const left = now === null ? null : Math.floor((target - now) / 1000);
  const parts = [["days", 86400, Infinity], ["hours", 3600, 24], ["minutes", 60, 60], ["seconds", 1, 60]] as const;
  const when = new Intl.DateTimeFormat(locale, { dateStyle: "long", timeStyle: "short", timeZone: countdown.timeZone }).format(target);
  return (
    <div className="min-h-24 text-center">
      <p className="sr-only">{t("sr", { title: countdown.title, when, zone: countdown.timeZone })}</p>
      <div aria-hidden className="flex justify-center gap-6 md:gap-10">
        {parts.map(([name, size, wrap]) => (
          <p key={name} className="min-w-16">
            <span className="heading block text-5xl tabular-nums md:text-7xl">{left === null ? "--" : String(Math.floor(left / size) % wrap).padStart(2, "0")}</span>
            <span className="text-sm text-mute">{t(name)}</span>
          </p>
        ))}
      </div>
    </div>
  );
}
