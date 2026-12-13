import type { Metadata } from "next";
import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { Link } from "@/i18n/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { formatDate } from "@/lib/format";
import { liveEvents, type LiveEvent } from "@/lib/content";
import { site } from "@/data/site";

export const revalidate = 86400; // re-sorts past and upcoming dates daily

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return pageMetadata((await params).locale as Locale, "/live", "live");
}

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale = use(params).locale as Locale;
  setRequestLocale(locale);
  const t = useTranslations("live");
  const today = new Date().toISOString().slice(0, 10);
  const all = liveEvents();
  const upcoming = all.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  const past = all.filter((e) => e.date < today).sort((a, b) => b.date.localeCompare(a.date));
  const years = [...new Set(past.map((e) => e.date.slice(0, 4)))];
  const jsonLd = upcoming.map((e) => ({
    "@context": "https://schema.org", "@type": "MusicEvent", name: e.title || `${site.name}, ${e.venue}`,
    startDate: e.time ? `${e.date}T${e.time}` : e.date,
    eventStatus: `https://schema.org/${e.status === "cancelled" ? "EventCancelled" : "EventScheduled"}`,
    location: { "@type": "Place", name: e.venue, address: [e.city, e.country].filter(Boolean).join(", ") },
    performer: { "@type": "MusicGroup", name: site.name },
    ...(e.ticketUrl && { offers: { "@type": "Offer", url: e.ticketUrl, availability: `https://schema.org/${e.status === "soldOut" ? "SoldOut" : "InStock"}` } }),
  }));

  const row = (e: LiveEvent, isPast: boolean) => (
    <li key={e.date + e.venue + (e.time ?? "")} className="grid gap-3 border-b border-line-soft py-6 md:grid-cols-[14rem_1fr_14rem] md:items-center md:gap-8">
      <p className="text-violet"><time dateTime={e.date}>{formatDate(e.date, locale)}</time>{e.time && <span className="block text-sm text-mute">{e.time}</span>}</p>
      <div>
        <h3 className="heading text-2xl md:text-3xl">{e.title || e.venue}</h3>
        <p className="text-mute">{[e.title && e.venue, e.city, e.country].filter(Boolean).join(", ")}</p>
      </div>
      <div className="flex flex-wrap items-center gap-4 md:justify-end">
        {e.status && <span className="text-red">{t(e.status)}</span>}
        {!isPast && !e.status && e.ticketUrl && <a className="btn btn-solid" href={e.ticketUrl} target="_blank" rel="noreferrer">{t("tickets")}<span className="sr-only">, {e.venue}, {formatDate(e.date, locale)}</span></a>}
        {e.url && <a className="text-link" href={e.url} target="_blank" rel="noreferrer">{t("details")}<span className="sr-only">, {e.venue}</span></a>}
      </div>
    </li>
  );

  return (
    <>
      <PageHeader title={t("title")} />
      <div className="wrap pb-24 md:pb-36">
        <section aria-labelledby="upcoming" className="border-t border-line py-12">
          <h2 id="upcoming" className="heading text-4xl">{t("upcoming")}</h2>
          {upcoming.length ? <ul className="mt-6">{upcoming.map((e) => row(e, false))}</ul> : (
            <>
              <p className="mt-5 text-mute">{t("noUpcoming")}</p>
              <p className="mt-3"><a className="text-link" href="#newsletter">{t("notify")}</a></p>
            </>
          )}
        </section>
        <section aria-labelledby="past" className="border-t border-line py-12">
          <h2 id="past" className="heading text-4xl">{t("past")}</h2>
          {years.length ? years.map((y) => <ul key={y} aria-label={y} className="mt-6">{past.filter((e) => e.date.startsWith(y)).map((e) => row(e, true))}</ul>) : <p className="mt-5 text-mute">{t("noPast")}</p>}
        </section>
        <Link href="/contact" className="btn">{t("booking")}</Link>
      </div>
      {jsonLd.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />}
    </>
  );
}
