import { existsSync } from "node:fs";
import path from "node:path";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { releases, upcoming } from "@/data/releases";
import { stories } from "@/data/stories";
import { links } from "@/data/site";
import { formatDate } from "@/lib/format";
import type { Track } from "./TrackExplorer";

// Server side: decides which covers and files exist before a player is shown.
const has = (file: string) => (file && existsSync(path.join(process.cwd(), "public", file)) ? file : "");

export function useTracks(): Track[] {
  const locale = useLocale() as Locale;
  const t = useTranslations("player");
  const r = useTranslations("release");
  const u = useTranslations("upcoming");
  const about = (slug: string, own: string) => own || stories[slug]?.description[locale] || "";
  return [
    ...releases.map((x) => {
      const spotify = x.spotifyUrl || links.spotify;
      return {
        slug: x.slug, title: x.title, meta: r("meta", { type: r(x.type), date: formatDate(x.releaseDate, locale) }),
        description: about(x.slug, x.description[locale]), art: has(x.artwork) || null, embed: x.appleEmbed, preview: has(x.preview),
        links: [{ label: r("apple"), url: x.appleUrl }, { label: spotify ? r("spotify") : r("spotifyVia"), url: spotify || links.linktree }],
      };
    }),
    // Announced only: no player or store links until it is confirmed as released.
    { slug: "ironic-joke", title: upcoming.title, meta: t("announced"), description: about("ironic-joke", upcoming.description[locale]), art: has(upcoming.artwork) || null, embed: "", preview: "", links: [{ label: u("follow"), url: links.linktree }] },
  ];
}
