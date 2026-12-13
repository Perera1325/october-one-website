import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { news } from "@/data/media";
import { formatDate } from "@/lib/format";

export function NewsSection({ limit, level: Heading = "h2" }: { limit?: number; level?: "h2" | "h3" }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("news");
  const list = [...news].sort((a, b) => b.date.localeCompare(a.date)).slice(0, limit);
  if (!list.length) return <p className="text-mute">{t("empty")}</p>;
  return (
    <ul>
      {list.map((n) => (
        <li key={n.id} className="grid gap-3 border-b border-line py-8 md:grid-cols-[1fr_2fr]">
          <p className="text-violet"><time dateTime={n.date}>{formatDate(n.date, locale)}</time><span className="block text-sm text-mute">{t(n.category)}</span></p>
          <div>
            <Heading className="heading text-3xl md:text-4xl">{n.title[locale]}</Heading>
            <p className="mt-3 text-mute">{n.text[locale]}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
