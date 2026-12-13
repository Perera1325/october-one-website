import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { profiles, published, story } from "@/data/about";
import { photos } from "@/data/media";
import { StoryScroll } from "@/components/home/StoryScroll";

export function DuoTeaser() {
  const locale = useLocale() as Locale;
  const t = useTranslations("duo");
  const meeting = published(story).find((p) => !p.needs)!;
  const chapters = [
    ...profiles.map((p) => ({ title: p.name, text: p.bio[locale][0], src: p.photo, width: p.width, height: p.height, alt: p.alt[locale] })),
    { title: t("together"), text: meeting[locale], src: photos[1].src, width: photos[1].width, height: photos[1].height, alt: photos[1].alt[locale] },
  ];
  return (
    <section aria-labelledby="duo-title" className="wrap py-section">
      <h2 id="duo-title" className="heading reveal text-feature">{t("title")}</h2>
      <p className="mt-6 max-w-xl text-lg text-mute">{t("line")}</p>
      <StoryScroll chapters={chapters} />
      <p className="mt-8"><Link href="/about" className="btn">{t("meet")}</Link></p>
    </section>
  );
}
