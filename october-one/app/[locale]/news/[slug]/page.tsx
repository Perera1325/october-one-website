import type { Metadata } from "next";
import { use } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { absolute, articleMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/format";
import { published } from "@/lib/journal";
import { ShareButton } from "@/components/ui/ShareButton";
import { site } from "@/data/site";

type Params = { params: Promise<{ locale: string; slug: string }> };

export const generateStaticParams = () => published().map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const a = published().find((x) => x.slug === slug);
  return a ? articleMetadata(locale as Locale, slug, a.title[locale as Locale], a.summary[locale as Locale], a.date) : {};
}

export default function Page({ params }: Params) {
  const { locale: raw, slug } = use(params);
  const locale = raw as Locale;
  setRequestLocale(locale);
  const t = useTranslations("journal");
  const a = published().find((x) => x.slug === slug);
  if (!a) notFound();
  const jsonLd = {
    "@context": "https://schema.org", "@type": "BlogPosting", headline: a.title[locale], description: a.summary[locale], datePublished: a.date, inLanguage: locale,
    mainEntityOfPage: absolute(locale, { pathname: "/news/[slug]", params: { slug } }), author: { "@type": "MusicGroup", name: site.name },
  };
  return (
    <article className="wrap pb-section pt-40 md:pt-52">
      <header className="mx-auto max-w-2xl">
        <time dateTime={a.date} className="text-violet">{formatDate(a.date, locale)}</time>
        <h1 className="heading mt-4 text-5xl md:text-7xl">{a.title[locale]}</h1>
        <p className="heading mt-8 text-2xl leading-snug text-mute">{a.summary[locale]}</p>
      </header>
      {a.image && <Image src={a.image.src} alt={a.image.alt[locale]} width={a.image.width} height={a.image.height} priority sizes="(min-width: 1024px) 60rem, 100vw" className="mx-auto mt-12 h-auto w-full max-w-4xl" />}
      <div className="mx-auto mt-12 max-w-2xl space-y-6 border-t border-line pt-10 text-lg">
        {a.body[locale].map((p, i) => <p key={i}>{p}</p>)}
        <div className="flex flex-wrap items-start gap-3 pt-8"><Link href="/news" className="btn">{t("back")}</Link><ShareButton title={a.title[locale]} hash="" /></div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </article>
  );
}
