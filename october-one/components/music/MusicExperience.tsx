import { useTranslations } from "next-intl";
import { TrackExplorer } from "./TrackExplorer";
import { useTracks } from "./useTracks";

export function MusicExperience() {
  const t = useTranslations("player");
  const tracks = useTracks();
  return (
    <section aria-labelledby="music-experience" className="wrap py-section">
      <h2 id="music-experience" className="heading reveal mb-12 text-feature">{t("title")}</h2>
      <TrackExplorer tracks={tracks} />
    </section>
  );
}
