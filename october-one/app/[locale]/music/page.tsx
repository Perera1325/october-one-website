import type { Metadata } from "next";
import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { ReleaseArtwork } from "@/components/ui/ReleaseArtwork";
import { FeaturedRelease } from "@/components/sections/FeaturedRelease";
import { MusicExperience } from "@/components/music/MusicExperience";
import { Link } from "@/i18n/navigation";
import { Listen } from "@/components/sections/Listen";
import { releases } from "@/data/releases";
import { formatDate } from "@/lib/format";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return pageMetadata((await params).locale as Locale, "/music", "music");
}

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale = use(params).locale as Locale;
  setRequestLocale(locale);
  const t = useTranslations("music");
  const r = useTranslations("release");
  const groups = [
    { id: "singles", title: t("singles"), empty: t("noSingles"), list: releases.filter((x) => x.type === "Single") },
    { id: "albums", title: t("albums"), empty: t("noAlbums"), list: releases.filter((x) => x.type !== "Single") },
  ];
  return (
    <>
      <PageHeader title={t("title")}>{t("intro")}</PageHeader>
      <div className="-mt-section"><MusicExperience /></div>
      <FeaturedRelease />
      <div className="wrap py-section">
        {groups.map((group) => (
          <section key={group.id} aria-labelledby={group.id} className="border-t border-line py-12">
            <h2 id={group.id} className="heading text-4xl">{group.title}</h2>
            {group.list.length ? (
              <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
                {group.list.map((item) => (
                  <li key={item.slug}>
                    <a href={item.appleUrl} target="_blank" rel="noreferrer" className="group block">
                      <ReleaseArtwork release={item} sizes="(min-width: 1024px) 25vw, 50vw" />
                      <span lang="en" className="title mt-4 block text-2xl group-hover:text-violet">{item.title}</span>
                      <span className="block text-sm text-mute">{formatDate(item.releaseDate, locale)}<span className="sr-only">{r("opensApple")}</span></span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : <p className="mt-5 text-mute">{group.empty}</p>}
          </section>
        ))}
      </div>
      <p className="wrap flex justify-center"><Link href="/voices" className="btn">{t("react")}</Link></p>
      <Listen />
    </>
  );
}
