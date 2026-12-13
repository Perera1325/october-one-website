import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { approvedReviews, reviewsConfigured } from "@/lib/reviews-db";
import { ReviewWall } from "./ReviewWall";

export async function VoicesTeaser() {
  const t = await getTranslations("reviews");
  return (
    <section aria-labelledby="voices-title" className="wrap py-section">
      <div className="mb-12 flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="voices-title" className="title reveal text-feature">{t("title")}</h2>
          <p className="mt-4 max-w-md text-mute">{t("intro")}</p>
        </div>
        <Link href="/voices" className="btn btn-solid">{t("share")}</Link>
      </div>
      <ReviewWall reviews={await approvedReviews(3)} open={reviewsConfigured()} />
      <p className="mt-8"><Link href={{ pathname: "/voices", hash: "fan-map" }} className="text-link">{t("fanMap")}</Link></p>
    </section>
  );
}
