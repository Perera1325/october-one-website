import type { Metadata } from "next";
import { use } from "react";
import { useTranslations } from "next-intl";
import { Strands } from "@/components/motion/Strands";
import { Intro } from "@/components/home/Intro";
import { SoundInvite } from "@/components/home/SoundInvite";
import { MusicExperience } from "@/components/music/MusicExperience";
import { VoicesTeaser } from "@/components/reviews/VoicesTeaser";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { Link } from "@/i18n/navigation";
import { Hero } from "@/components/sections/Hero";
import { FeaturedRelease } from "@/components/sections/FeaturedRelease";
import { DuoTeaser } from "@/components/sections/DuoTeaser";
import { VideoCard, VideoLinks } from "@/components/sections/VideoSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { NewsSection } from "@/components/sections/NewsSection";
import { Listen } from "@/components/sections/Listen";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { videos } from "@/data/media";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return pageMetadata((await params).locale as Locale, "/", "home");
}

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale = use(params).locale as Locale;
  setRequestLocale(locale);
  const t = useTranslations("home");
  return (
    <>
      <Intro />
      <Hero />
      <DuoTeaser />
      <MusicExperience />
      <FeaturedRelease />
      <SoundInvite />
      <GallerySection />
      <section aria-labelledby="home-video" className="wrap py-20 md:py-28">
        <SectionHeading id="home-video" title={t("video")} href="/videos" action={t("allVideos")} />
        {videos.length ? <div className="max-w-3xl"><VideoCard video={videos[0]} /></div> : <><p className="text-mute">{t("videoEmpty")}</p><VideoLinks /></>}
      </section>
      <VoicesTeaser />
      <section aria-labelledby="home-news" className="wrap py-20 md:py-28">
        <SectionHeading id="home-news" title={t("news")} href="/news" action={t("allNews")} />
        <NewsSection limit={3} level="h3" />
      </section>
      <Listen />
      <section aria-labelledby="home-booking" className="relative isolate overflow-hidden border-t border-line bg-violet-deep py-24 text-center md:py-36">
        <Strands lift={-0.72} />
        <div className="wrap">
          <h2 id="home-booking" className="heading mx-auto max-w-3xl text-4xl md:text-6xl">{t("booking")}</h2>
          <p className="mt-10"><Link href="/contact" className="btn btn-solid">{t("bookingCta")}</Link></p>
        </div>
      </section>
    </>
  );
}
