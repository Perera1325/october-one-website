import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "it"],
  defaultLocale: "en",
  localePrefix: "always",
  localeCookie: { maxAge: 60 * 60 * 24 * 365 },
  alternateLinks: false, // hreflang tags come from lib/seo.ts
  pathnames: {
    "/": "/",
    "/about": { en: "/about", it: "/chi-siamo" },
    "/music": { en: "/music", it: "/musica" },
    "/music/[slug]": { en: "/music/[slug]", it: "/musica/[slug]" },
    "/videos": { en: "/videos", it: "/video" },
    "/gallery": { en: "/gallery", it: "/galleria" },
    "/voices": { en: "/voices", it: "/voci" },
    "/live": { en: "/live", it: "/eventi" },
    "/news": { en: "/news", it: "/novita" },
    "/news/[slug]": { en: "/news/[slug]", it: "/novita/[slug]" },
    "/press-kit": "/press-kit",
    "/contact": { en: "/contact", it: "/contatti" },
  },
});

export type Locale = (typeof routing.locales)[number];
export type Pathname = keyof typeof routing.pathnames;
export type StaticPathname = Exclude<Pathname, "/music/[slug]" | "/news/[slug]">;
