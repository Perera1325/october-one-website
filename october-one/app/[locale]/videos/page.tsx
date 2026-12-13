import type { Metadata } from "next";
import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { VideoCard, VideoLinks } from "@/components/sections/VideoSection";
import { allVideos } from "@/lib/content";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return pageMetadata((await params).locale as Locale, "/videos", "videos");
}

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale = use(params).locale as Locale;
  setRequestLocale(locale);
  const t = useTranslations("videos");
  const videos = allVideos();
  return (
    <>
      <PageHeader title={t("title")}>{videos.length ? t("intro") : t("empty")}</PageHeader>
      <div className="wrap pb-24 md:pb-36">
        {(["official", "performance", "backstage", "clips"] as const).map((category) => {
          const list = videos.filter((v) => v.category === category);
          if (!list.length) return null;
          return (
            <section key={category} aria-labelledby={category} className="border-t border-line py-10">
              <h2 id={category} className="heading text-4xl">{t(category)}</h2>
              <ul className="mt-8 grid gap-10 md:grid-cols-2">{list.map((v) => <li key={v.id}><VideoCard video={v} /></li>)}</ul>
            </section>
          );
        })}
        <VideoLinks />
      </div>
    </>
  );
}
