import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { links } from "@/data/site";
import { upcoming } from "@/data/releases";
import { formatDate } from "@/lib/format";
import { Countdown } from "@/components/music/Countdown";
import { countdown } from "@/data/countdown";
import { releaseInstant } from "@/lib/countdown";
import { ShareButton } from "@/components/ui/ShareButton";

export function FeaturedRelease() {
  const locale = useLocale() as Locale;
  const t = useTranslations("upcoming");
  return (
    <section id="ironic-joke" aria-labelledby="ij" className="border-y border-line bg-violet-deep py-24 text-center md:py-36">
      <div className="wrap flex flex-col items-center">
        {upcoming.artwork && <Image src={upcoming.artwork} alt={t("cover", { title: upcoming.title })} width={1200} height={1200} sizes="(min-width: 640px) 28rem, 100vw" className="mb-16 h-auto w-full max-w-md" />}
        <span className="mark" aria-hidden />
        <h2 id="ij" lang="en" className="title py-10 text-[clamp(4.5rem,15vw,13rem)] md:py-14">{upcoming.title}</h2>
        <span className="mark" aria-hidden />
        {releaseInstant(countdown) !== null ? <div className="mt-10"><Countdown /></div> : <p className="mt-10 text-xl">
          <span className="mr-2.5 inline-block size-2 rounded-full bg-red align-middle" aria-hidden />
          {upcoming.releaseDate ? t("out", { date: formatDate(upcoming.releaseDate, locale) }) : t("status")}
        </p>}
        {upcoming.description[locale] && <p className="mt-4 max-w-lg text-mute">{upcoming.description[locale]}</p>}
        <div className="mt-10 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-start">
          <a className="btn btn-solid" href={links.linktree} target="_blank" rel="noreferrer">{t("follow")}</a>
          <ShareButton title={t("shareTitle", { title: upcoming.title })} hash="#ironic-joke" />
        </div>
      </div>
    </section>
  );
}
