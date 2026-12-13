"use client";
import { useParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing, type Pathname, type StaticPathname } from "@/i18n/routing";

const names = { en: "English", it: "Italiano" };

export function LanguageSwitcher() {
  const current = useLocale();
  const pathname = usePathname() as Pathname;
  const t = useTranslations("nav");
  const { slug } = useParams<{ slug?: string }>();
  const href = pathname === "/music/[slug]" || pathname === "/news/[slug]" ? { pathname, params: { slug: slug! } } : pathname in routing.pathnames ? (pathname as StaticPathname) : "/";
  return (
    <div role="group" aria-label={t("language")} className="flex items-center text-sm">
      {routing.locales.map((locale, i) => (
        <span key={locale} className="flex items-center">
          {i > 0 && <span aria-hidden className="h-3 w-px bg-paper/40" />}
          <Link
            href={href}
            locale={locale}
            lang={locale}
            hrefLang={locale}
            prefetch={false}
            aria-current={locale === current ? "true" : undefined}
            onClick={() => { document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; samesite=lax`; }}
            className="grid min-h-11 min-w-9 place-items-center text-mute transition-colors hover:text-violet aria-[current=true]:text-paper aria-[current=true]:underline aria-[current=true]:decoration-violet aria-[current=true]:underline-offset-8"
          >
            {locale.toUpperCase()}<span className="sr-only">, {names[locale]}</span>
          </Link>
        </span>
      ))}
    </div>
  );
}
