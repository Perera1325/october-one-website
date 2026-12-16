import type { Metadata } from "next";
import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/sections/ContactForm";
import { Listen } from "@/components/sections/Listen";
import { links, site } from "@/data/site";
import { mailConfigured } from "@/lib/contact";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return pageMetadata((await params).locale as Locale, "/contact", "contact");
}

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale = use(params).locale as Locale;
  setRequestLocale(locale);
  const t = useTranslations("contact");
  return (
    <>
      <PageHeader title={t("title")}>{t("intro")}</PageHeader>
      <div className="wrap pb-24">
        {!mailConfigured() && (
          <div className="mb-10 max-w-2xl border-l-2 border-red pl-5">
            <p>{t("unavailable")}</p>
            {site.email && <p className="mt-3"><a className="text-link" href={`mailto:${site.email}`}>{site.email}</a></p>}
            <p className="mt-3"><a className="text-link" href={links.linktree} target="_blank" rel="noreferrer">{t("linktree")}</a></p>
          </div>
        )}
        <ContactForm />
      </div>
      <Listen />
    </>
  );
}
