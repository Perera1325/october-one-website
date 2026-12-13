import type { MetadataRoute } from "next";
import { nav } from "@/data/nav";
import { published } from "@/lib/journal";
import { releases } from "@/data/releases";
import { routing } from "@/i18n/routing";
import { absolute, alternates } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const songs = [...releases.map((r) => r.slug), "ironic-joke"].map((slug) => ({ pathname: "/music/[slug]" as const, params: { slug } }));
  return [...nav.map((n) => n.href), "/voices" as const, ...songs, ...published().map((a) => ({ pathname: "/news/[slug]" as const, params: { slug: a.slug } }))].flatMap((href) => routing.locales.map((locale) => ({ url: absolute(locale, href), alternates: { languages: alternates(href) } })));
}
