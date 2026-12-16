import type { Metadata } from "next";
import { use } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { closing, journey, lead, process, profiles, published, sound, story } from "@/data/about";
import { photos } from "@/data/media";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return pageMetadata((await params).locale as Locale, "/about", "about");
}

const sectionTitle = "heading text-[clamp(2.5rem,5.5vw,4.5rem)]";

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale = use(params).locale as Locale;
  setRequestLocale(locale);
  const t = useTranslations("about");
  const [first, ...rest] = published(story);
  const room = photos[1];

  return (
    <>
      <PageHeader title={t("title")} />

      <div className="wrap grid gap-12 md:grid-cols-[5fr_6fr] md:items-center md:gap-20">
        <Image src={room.src} alt={room.alt[locale]} width={room.width} height={room.height} loading="eager" sizes="(min-width: 768px) 40vw, 100vw" className="drift mx-auto h-auto w-full max-w-md" />
        <p className="heading text-[clamp(2.25rem,4.4vw,3.75rem)] leading-tight">{lead[locale]}</p>
      </div>

      <div className="wrap py-section">
        <div className="mx-auto max-w-2xl space-y-6 text-lg">
          {first && <p className="heading text-3xl leading-snug">{first[locale]}</p>}
          {rest.map((p) => <p key={p.en}>{p[locale]}</p>)}
        </div>
      </div>

      <figure className="wrap flex flex-col items-center pb-section text-center">
        <span className="mark" aria-hidden />
        <blockquote className="title max-w-4xl py-10 text-[clamp(2.25rem,5vw,4.25rem)] leading-tight">{closing[locale]}</blockquote>
        <span className="mark" aria-hidden />
      </figure>

      <section aria-labelledby="journey" className="border-t border-line py-section">
        <div className="wrap grid gap-14 md:grid-cols-[5fr_6fr] md:gap-20">
          <h2 id="journey" className={`${sectionTitle} md:sticky md:top-28 md:self-start`}>{t("journey")}</h2>
          <ol className="ml-2 border-l border-line">
            {journey.map((step) => (
              <li key={step.title.en} className="relative pb-12 pl-10 last:pb-0">
                <span aria-hidden className={`absolute -left-[7px] top-3 size-[13px] rounded-full border border-violet ${step.ahead ? "bg-ink" : "bg-violet"}`} />
                <h3 className="heading text-3xl md:text-4xl">{step.title[locale]}</h3>
                <p className="mt-2 max-w-md text-mute">{step.text[locale]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="create" className="bg-violet-deep py-section">
        <div className="wrap">
          <h2 id="create" className={sectionTitle}>{t("create")}</h2>
          <div className="mt-10 grid gap-8 text-lg md:grid-cols-2 md:gap-20">
            <p>{process.intro[locale]}</p>
            <p className="text-mute">{process.tools[locale]}</p>
          </div>
          {/* Two parts side by side, then what they do together. */}
          <div className="mt-16 grid md:grid-cols-2">
            {process.roles.map((role, i) => (
              <div key={role.who.en} className={`border-t border-line py-10 ${i ? "md:border-l md:pl-12" : "md:pr-12"}`}>
                <h3 className="title text-5xl">{role.who[locale]}</h3>
                <ul className="mt-6 space-y-3">{role.does[locale].map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="border-y border-line py-10 text-center">
            <h3 className="title text-4xl">{t("together")}</h3>
            <p className="mx-auto mt-4 max-w-2xl">{process.together[locale]}</p>
          </div>
          <figure className="mt-20 text-center">
            <blockquote className="heading mx-auto max-w-4xl text-[clamp(2rem,4.2vw,3.5rem)] leading-tight">{locale === "it" ? "«" : "“"}{process.philosophy[locale]}{locale === "it" ? "»" : "”"}</blockquote>
          </figure>
        </div>
      </section>

      <section aria-labelledby="sound" className="wrap py-section text-center">
        <h2 id="sound" className="text-lg text-violet">{t("sound")}</h2>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-1">
          {sound.genres.map((g) => <li key={g.en} className="font-serif text-2xl italic text-mute md:text-3xl">{g[locale]}</li>)}
        </ul>
        <p className="mx-auto mt-8 max-w-lg text-lg">{sound.intro[locale]}</p>
        <h3 className="mt-14 text-mute">{t("themes")}</h3>
        <ul className="stagger mt-5 flex flex-wrap justify-center gap-3">
          {sound.themes.map((theme) => <li key={theme.en} className="border border-line-strong px-5 py-2">{theme[locale]}</li>)}
        </ul>
      </section>

      <section aria-labelledby="profiles" className="wrap border-t border-line py-section">
        <h2 id="profiles" className={`${sectionTitle} text-center`}>{t("profiles")}</h2>
        <div className="mt-16 grid gap-16 sm:grid-cols-2 sm:gap-8 md:gap-16">
          {profiles.map((person, i) => (
            <article key={person.name} className={`w-full max-w-sm justify-self-center ${i ? "drift-deep sm:mt-32" : "drift"}`}>
              <Image src={person.photo} alt={person.alt[locale]} width={person.width} height={person.height} sizes="(min-width: 640px) 24rem, 100vw" className="h-auto w-full" />
              <h3 className="title mt-8 text-6xl md:text-7xl">{person.name}</h3>
              <p className="mt-3 text-violet">{person.role[locale]}</p>
              <div className="mt-4 space-y-4">{person.bio[locale].map((p) => <p key={p}>{p}</p>)}</div>
            </article>
          ))}
        </div>
        <p className="mt-20 flex justify-center"><Link href="/music" className="btn btn-solid">{t("hear")}</Link></p>
      </section>
    </>
  );
}
