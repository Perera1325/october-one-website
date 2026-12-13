import type { Metadata } from "next";
import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { Link } from "@/i18n/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { Listen } from "@/components/sections/Listen";
import { officialBio, profiles } from "@/data/about";
import { photos, press } from "@/data/media";
import { links, site } from "@/data/site";
import { releases } from "@/data/releases";
import { bioApproved, facts, pressBio } from "@/data/press";
import { PrintButton } from "@/components/ui/PrintButton";

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-line py-12 md:grid-cols-[1fr_2fr]">
      <h2 className="heading text-4xl">{title}</h2>
      <div className="max-w-xl space-y-4">{children}</div>
    </section>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return pageMetadata((await params).locale as Locale, "/press-kit", "press");
}

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale = use(params).locale as Locale;
  setRequestLocale(locale);
  const t = useTranslations("press");
  const a = useTranslations("about");
  const bio = officialBio[locale].length ? officialBio[locale] : bioApproved ? pressBio[locale] : [];
  const files = [
    ...(press.photosApproved ? photos.map((p, i) => ({ label: t("photo", { number: i + 1 }), href: p.src })) : []),
    ...(press.logoApproved ? [{ label: t("logo"), href: "/brand/wordmark.png" }] : []),
  ];
  return (
    <>
      <PageHeader title={t("title")} />
      <div className="wrap pb-24">
        <Row title={t("official")}>
          <p className="text-lg">{site.intro[locale]}</p>
          {bio.length ? bio.map((p) => <p key={p}>{p}</p>) : <p className="text-mute">{t("officialSoon")}</p>}
          <dl className="pt-4">{facts.map((f) => <div key={f.label.en} className="grid grid-cols-[8rem_1fr] gap-4 border-t border-line-soft py-2"><dt className="text-mute">{f.label[locale]}</dt><dd>{f.value[locale]}</dd></div>)}</dl>
        </Row>
        <Row title={t("individual")}>
          {profiles.map((person) => (
            <div key={person.name}>
              <h3 className="title text-3xl">{person.name}</h3>
              {person.bio[locale].length ? person.bio[locale].map((p) => <p key={p}>{p}</p>) : <p className="text-mute">{a("bioSoon", { name: person.name })}</p>}
            </div>
          ))}
        </Row>
        <Row title={t("music")}>
          <ul className="space-y-2">
            {releases.map((r) => <li key={r.slug}><a className="text-link" href={r.appleUrl} target="_blank" rel="noreferrer">{r.title} (Apple Music)</a></li>)}
            <li><a className="text-link" href={links.appleMusic} target="_blank" rel="noreferrer">{t("artistPage")}</a></li>
            <li><a className="text-link" href={links.linktree} target="_blank" rel="noreferrer">Linktree</a></li>
          </ul>
        </Row>
        <Row title={t("assets")}>
          <div className="no-print flex flex-col items-start gap-3 sm:flex-row">
            <a className="btn btn-solid" href="/api/press-kit" download>{t("pack")}</a>
            <a className="btn" href={`/api/press-sheet?locale=${locale}`} download>{t("sheet")}</a>
            <PrintButton label={t("print")} />
          </div>
          {files.length ? <ul className="flex flex-col items-start gap-3">{files.map((f) => <li key={f.href}><a className="btn" href={f.href} download>{f.label}</a></li>)}</ul> : <p className="text-mute">{t("assetsSoon")}</p>}
        </Row>
        <Row title={t("contact")}>
          <p>{site.email ? <a className="text-link" href={`mailto:${site.email}`}>{site.email}</a> : <Link href="/contact" className="text-link">{t("contactPage")}</Link>}</p>
        </Row>
      </div>
      <Listen />
    </>
  );
}
