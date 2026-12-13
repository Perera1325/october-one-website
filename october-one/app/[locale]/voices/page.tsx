import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { ReviewForm } from "@/components/reviews/ReviewForm";
import { FanMap } from "@/components/community/FanMap";
import { ReviewWall } from "@/components/reviews/ReviewWall";
import { approvedReviews, reviewsConfigured } from "@/lib/reviews-db";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return pageMetadata((await params).locale as Locale, "/voices", "voices");
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale as Locale);
  const t = await getTranslations("reviews");
  const open = reviewsConfigured();
  return (
    <>
      <PageHeader title={t("title")}>{t("intro")}</PageHeader>
      <section aria-label={t("wall")} className="wrap pb-section"><ReviewWall reviews={await approvedReviews()} open={open} filterable /></section>
      <section aria-labelledby="share" className="wrap grid gap-10 border-t border-line py-section md:grid-cols-[2fr_3fr] md:gap-16">
        <h2 id="share" className="heading text-4xl md:text-5xl">{t("formTitle")}</h2>
        <ReviewForm open={open} />
      </section>
      <FanMap />
    </>
  );
}
