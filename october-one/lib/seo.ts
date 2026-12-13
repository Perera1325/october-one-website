import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { routing, type Locale, type StaticPathname } from "@/i18n/routing";
import { site } from "@/data/site";

type Href = StaticPathname | { pathname: "/music/[slug]" | "/news/[slug]"; params: { slug: string } };

export const absolute = (locale: Locale, href: Href) => new URL(getPathname({ locale, href }), site.url).toString();

export function alternates(href: Href) {
  return {
    ...Object.fromEntries(routing.locales.map((l) => [l, absolute(l, href)])),
    "x-default": absolute(routing.defaultLocale, href),
  };
}

function build(locale: Locale, href: Href, title: string, description: string, fullTitle = false): Metadata {
  return {
    title: fullTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: absolute(locale, href), languages: alternates(href) },
    openGraph: {
      type: "website", siteName: site.name, title, description, url: absolute(locale, href),
      locale: locale === "it" ? "it_IT" : "en_GB", images: ["/opengraph-image.png"],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image.png"] },
  };
}

export async function pageMetadata(locale: Locale, href: StaticPathname, key: string): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: `meta.${key}` });
  return build(locale, href, t("title"), t("description"), key === "home");
}

export const songMetadata = (locale: Locale, slug: string, title: string, description: string) =>
  build(locale, { pathname: "/music/[slug]", params: { slug } }, title, description);

export function articleMetadata(locale: Locale, slug: string, title: string, description: string, date: string): Metadata {
  const base = build(locale, { pathname: "/news/[slug]", params: { slug } }, title, description);
  return { ...base, openGraph: { ...base.openGraph, type: "article", publishedTime: date } };
}
