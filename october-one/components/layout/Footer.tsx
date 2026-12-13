import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { site } from "@/data/site";
import { nav } from "@/data/nav";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { NewsletterForm } from "@/components/newsletter/NewsletterForm";
import { hasExtras } from "@/lib/members";
import { newsletterConfigured } from "@/lib/newsletter";
import { SocialLinks } from "./SocialLinks";

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="heading mb-5 text-2xl">{title}</h2>
      {children}
    </div>
  );
}

export function Footer() {
  const locale = useLocale() as Locale;
  const t = useTranslations("footer");
  const n = useTranslations("nav");
  const news = useTranslations("newsletter");
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col items-center py-20 text-center md:py-28">
        <span className="mark" aria-hidden />
        <Image src="/brand/wordmark.png" alt={site.name} width={1607} height={214} sizes="(min-width: 768px) 28rem, 80vw" className="brand-rise my-9 h-auto w-full max-w-md" />
        <span className="mark" aria-hidden />
        <p className="mt-10 max-w-md text-mute">{site.intro[locale]}</p>
      </div>

      <div id="newsletter" className="wrap grid scroll-mt-24 gap-8 border-t border-line py-14 md:grid-cols-[2fr_3fr] md:gap-16">
        <div>
          <h2 className="heading text-3xl">{news("title")}</h2>
          <p className="mt-3 max-w-sm text-mute">{news("intro")}</p>
          {hasExtras() && <p className="mt-3 max-w-sm text-mute">{news("extras")}</p>}
        </div>
        <NewsletterForm open={newsletterConfigured()} />
      </div>

      <div className="wrap grid gap-12 border-t border-line py-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] lg:gap-16">
        <Column title={t("explore")}>
          <nav aria-label={t("nav")}>
            <ul className="grid max-w-xs grid-cols-2 gap-x-6">
              {nav.map(({ key, href }) => <li key={key}><Link href={href} className="foot-link">{n(key)}</Link></li>)}
              <li><Link href="/voices" className="foot-link">{t("voices")}</Link></li>
            </ul>
          </nav>
        </Column>
        <Column title={t("listen")}><SocialLinks /></Column>
        <Column title={t("booking")}>
          <ul>
            <li><Link href="/contact" className="foot-link">{t("bookingLink")}</Link></li>
            <li><Link href="/contact" className="foot-link">{t("contactLink")}</Link></li>
            <li><Link href="/press-kit" className="foot-link">{t("pressLink")}</Link></li>
            {site.email && <li><a href={`mailto:${site.email}`} className="foot-link">{site.email}</a></li>}
          </ul>
        </Column>
      </div>

      <div className="wrap flex flex-col items-center gap-4 border-t border-line-soft py-8 text-center text-sm text-mute md:flex-row md:justify-between md:text-left">
        <p>{t("rights", { year: String(new Date().getFullYear()) })}</p>
        <LanguageSwitcher />
        <p>{t("credit", { name: site.credit })}</p>
      </div>
    </footer>
  );
}
