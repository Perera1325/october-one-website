import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { profiles } from "@/data/about";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function GallerySection() {
  const locale = useLocale() as Locale;
  const t = useTranslations("home");
  return (
    <section aria-labelledby="home-photos" className="wrap py-20 md:py-28">
      <SectionHeading id="home-photos" title={t("photos")} href="/gallery" action={t("allPhotos")} />
      <div className="grid grid-cols-2 gap-4 md:gap-12">
        {profiles.map((p, i) => (
          <Link key={p.name} href="/gallery" data-tilt="5" data-spot="" className={`block w-full max-w-sm justify-self-center ${i ? "drift-deep mt-12 md:mt-24" : "drift"}`}>
            <Image src={p.photo} alt={p.alt[locale]} width={p.width} height={p.height} sizes="(min-width: 768px) 24rem, 50vw" className="h-auto w-full transition-[filter] hover:brightness-110" />
          </Link>
        ))}
      </div>
    </section>
  );
}
