import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { formatDate } from "@/lib/format";
import { published } from "@/lib/journal";

export function JournalList() {
  const locale = useLocale() as Locale;
  const t = useTranslations("journal");
  const list = published();
  if (!list.length) return null;
  return (
    <section aria-labelledby="journal" className="mb-20">
      <h2 id="journal" className="heading mb-8 text-4xl">{t("title")}</h2>
      <ul className="grid gap-x-12 border-t border-line md:grid-cols-6">
        {list.map((a, i) => (
          <li key={a.slug} className={`border-b border-line py-10 ${i ? "md:col-span-3" : "md:col-span-6"}`}>
            <article>
              <Link href={{ pathname: "/news/[slug]", params: { slug: a.slug } }} className="group block">
                {a.image && <Image src={a.image.src} alt="" width={a.image.width} height={a.image.height} sizes="(min-width: 768px) 50vw, 100vw" className="mb-6 aspect-[3/2] w-full object-cover" />}
                <time dateTime={a.date} className="text-violet">{formatDate(a.date, locale)}</time>
                <h3 className={`heading mt-2 group-hover:text-violet ${i ? "text-3xl" : "text-4xl md:text-6xl"}`}>{a.title[locale]}</h3>
                <p className="mt-4 max-w-xl text-mute">{a.summary[locale]}</p>
              </Link>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
