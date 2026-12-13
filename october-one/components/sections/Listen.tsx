import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { links } from "@/data/site";
import { platforms } from "@/data/social";
import { BrandIcon } from "@/components/ui/BrandIcon";

export function Listen() {
  const t = useTranslations("listen");
  const f = useTranslations("footer");
  return (
    <section aria-labelledby="listen-title" className="wrap py-section">
      <h2 id="listen-title" className="heading reveal mb-10 text-4xl md:text-5xl">{t("title")}</h2>
      <ul className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {platforms.map((p) => (
          <li key={p.name}>
            <a href={p.url || links.linktree} target="_blank" rel="noreferrer" data-tilt="8" data-spot="" className="social group flex h-full flex-col border border-line p-7">
              <BrandIcon name={p.name} className="size-12 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110" />
              <span className="heading mt-10 text-3xl">{p.name}</span>
              <span className="mt-4 flex items-center gap-2">{t(p.action)}<ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
              <span className="mt-1 min-h-6 text-sm text-mute">{p.url ? "" : t("viaLinktree")}</span>
              <span className="sr-only">{f("newTab")}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
