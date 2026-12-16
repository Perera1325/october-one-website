import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { site } from "@/data/site";
import { upcoming } from "@/data/releases";
import { photos } from "@/data/media";
import { Strands } from "@/components/motion/Strands";
import { Glow } from "@/components/home/Glow";

export function Hero() {
  const locale = useLocale() as Locale;
  const t = useTranslations("hero");
  return (
    <section className="relative isolate overflow-hidden">
      <Glow />
      <Strands lift={-0.66} />
      <div className="wrap grid gap-14 pb-16 pt-32 lg:min-h-svh lg:grid-cols-[1fr_auto] lg:items-center lg:gap-20 lg:pb-12">
        {/* The frame has the photograph's own shape, so nothing is cut off. */}
        <div data-tilt="3" className="relative mx-auto aspect-[780/1058] w-full max-w-[calc(70svh*780/1058)] md:min-w-96 lg:order-2 lg:h-[calc(100svh-11rem)] lg:min-h-[32rem] lg:w-auto lg:min-w-0 lg:max-w-none">
          <div className="aperture absolute inset-0 overflow-hidden">
            <Image src={photos[0].src} alt={photos[0].alt[locale]} fill loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 45vw, 100vw" className="settle object-cover" />
          </div>
          <span className="rule rule-top" aria-hidden />
          <span className="rule rule-bottom" aria-hidden />
        </div>
        <div className="hero-exit text-center md:mx-auto md:max-w-2xl lg:mx-0 lg:text-left">
          <h1 className="heading text-hero">
            <span className="sr-only">{site.name}. </span>
            {t("headline").split(/(?<=\.) /).map((line, i) => (
              <span key={line} className="line-mask"><span className="line-rise" style={{ "--i": i } as React.CSSProperties}>{line} </span></span>
            ))}
          </h1>
          <p className="mx-auto mt-7 max-w-md text-lg text-mute lg:mx-0">{t("support")}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Link href="/music" className="btn btn-solid">{t("discover")}</Link>
            <Link href="/about" className="btn">{t("story")}</Link>
          </div>
          <p className="mt-10 border-t border-line pt-5">
            <span className="mr-2.5 inline-block size-2 rounded-full bg-red align-middle" aria-hidden />
            {t("announced")} <Link href={{ pathname: "/music/[slug]", params: { slug: "ironic-joke" } }} className="text-link font-serif text-xl italic">{upcoming.title}</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
