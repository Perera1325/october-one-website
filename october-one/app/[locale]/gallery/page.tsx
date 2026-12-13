import type { Metadata } from "next";
import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { VideoCard } from "@/components/sections/VideoSection";
import { allVideos } from "@/lib/content";
import { Gallery } from "@/components/sections/Gallery";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return pageMetadata((await params).locale as Locale, "/gallery", "gallery");
}

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale = use(params).locale as Locale;
  setRequestLocale(locale);
  const t = useTranslations("gallery");
  const films = allVideos().filter((v) => v.category === "backstage");
  return (
    <>
      <PageHeader title={t("title")}>{t("intro")}</PageHeader>
      <div className="wrap pb-24 md:pb-36">
        <Gallery />
        {films.length > 0 && (
          <section aria-labelledby="films" className="mt-20 border-t border-line pt-12">
            <h2 id="films" className="heading text-4xl">{t("films")}</h2>
            <ul className="mt-8 grid gap-10 md:grid-cols-2">{films.map((v) => <li key={v.id}><VideoCard video={v} /></li>)}</ul>
          </section>
        )}
      </div>
    </>
  );
}
