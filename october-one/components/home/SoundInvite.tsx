import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { sound } from "@/data/about";
import { WaveLines } from "@/components/motion/WaveLines";

export function SoundInvite() {
  const locale = useLocale() as Locale;
  const t = useTranslations("sound");
  return (
    <section aria-labelledby="sound-title" className="border-y border-line py-section text-center">
      <div className="wrap">
        <WaveLines />
        <h2 id="sound-title" className="text-lg text-violet">{t("title")}</h2>
        <ul className="mt-6">
          {sound.genres.map((g) => <li key={g.en} className="title word reveal text-[clamp(4rem,14vw,11rem)]">{g[locale]}</li>)}
        </ul>
        <p className="mx-auto mt-8 max-w-lg text-lg text-mute">{sound.themes.map((x) => x[locale]).join(", ")}</p>
        <p className="mt-10"><Link href="/music" className="btn btn-solid">{t("cta")}</Link></p>
      </div>
    </section>
  );
}
