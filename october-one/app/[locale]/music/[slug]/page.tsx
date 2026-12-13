import type { Metadata } from "next";
import { use } from "react";
import { notFound } from "next/navigation";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { songMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { SongStage } from "@/components/music/SongStage";
import { Countdown } from "@/components/music/Countdown";
import { useTracks } from "@/components/music/useTracks";
import { releases, upcoming } from "@/data/releases";
import { stories } from "@/data/stories";
import { countdown } from "@/data/countdown";
import { commentary } from "@/data/commentary";
import { parseLyrics } from "@/lib/lyrics";

type Params = { params: Promise<{ locale: string; slug: string }> };
const slugs = () => [...releases.map((r) => r.slug), "ironic-joke"];

export const generateStaticParams = () => slugs().map((slug) => ({ slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!slugs().includes(slug)) return {};
  const title = releases.find((r) => r.slug === slug)?.title ?? upcoming.title;
  const t = await getTranslations({ locale: locale as Locale, namespace: "song" });
  return songMetadata(locale as Locale, slug, title, t("description", { title }));
}

export default function Page({ params }: Params) {
  const { locale: raw, slug } = use(params);
  const locale = raw as Locale;
  setRequestLocale(locale);
  const t = useTranslations("song");
  const tracks = useTracks();
  const track = tracks.find((x) => x.slug === slug);
  if (!track) notFound();
  const story = stories[slug];
  const others = tracks.filter((x) => x.slug !== slug);
  const inspiration = story?.inspiration[locale];
  const { plain, timed } = parseLyrics(story?.lyricsApproved ? story.lyrics : "");
  // Timestamps only mean something when this site plays the audio.
  const lines = track.preview ? timed : [];
  const lyrics = lines.length ? "" : plain.trim();
  const notes = commentary[slug] ?? [];

  return (
    <>
      <PageHeader title={track.title}>{track.meta}</PageHeader>
      <div className="wrap pb-section">
        {slug === countdown.slug && <div className="mb-12 w-fit max-w-full"><Countdown /></div>}
        <SongStage track={track} lines={lines} />
      </div>
      <section aria-labelledby="song-about" className="wrap grid gap-8 border-t border-line py-16 md:grid-cols-[2fr_3fr] md:gap-16">
        <h2 id="song-about" className="heading reveal text-4xl">{t("about")}</h2>
        <div className="max-w-xl text-lg">
          {track.description && <p className="heading text-3xl leading-snug">{track.description}</p>}
          <h3 className="mt-8 text-violet">{t("inspiration")}</h3>
          <p className={`mt-2 ${inspiration ? "" : "text-mute"}`}>{inspiration || t("inspirationSoon")}</p>
          {notes.map((n) => (
            <figure key={n.by + n.text.en} className="mt-8 border-l border-violet pl-5">
              <blockquote>{n.text[locale]}</blockquote>
              <figcaption className="mt-2 text-sm text-mute">{n.by}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      {lyrics && (
        <section aria-labelledby="song-lyrics" className="wrap grid gap-8 border-t border-line py-16 md:grid-cols-[2fr_3fr] md:gap-16">
          <h2 id="song-lyrics" className="heading text-4xl">{t("lyrics")}</h2>
          <p lang="en" className="max-w-xl whitespace-pre-line text-lg">{lyrics}</p>
        </section>
      )}
      <section aria-labelledby="song-more" className="wrap border-t border-line py-16">
        <h2 id="song-more" className="heading mb-8 text-4xl">{t("related")}</h2>
        <ul className="border-t border-line">
          {others.map((x) => (
            <li key={x.slug} className="border-b border-line">
              <Link href={{ pathname: "/music/[slug]", params: { slug: x.slug } }} className="flex flex-wrap items-baseline justify-between gap-3 py-6 hover:text-violet">
                <span lang="en" className="title text-4xl">{x.title}</span><span className="text-mute">{x.meta}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-12 flex flex-wrap gap-3"><Link href="/voices" className="btn btn-solid">{t("react")}</Link><Link href="/music" className="btn">{t("all")}</Link></p>
      </section>
    </>
  );
}
