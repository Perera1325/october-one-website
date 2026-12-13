"use client";
import { useTranslations } from "next-intl";
import { links } from "@/data/site";
import { https } from "@/lib/url";
import { platforms } from "@/data/social";
import { BrandIcon } from "@/components/ui/BrandIcon";

export function SocialLinks({ className }: { className?: string }) {
  const t = useTranslations("footer");
  return (
    <ul className={className}>
      {platforms.map(({ name, url }) => (
        <li key={name}>
          <a href={https(url) || links.linktree} target="_blank" rel="noreferrer" className="foot-link group !inline-flex items-center gap-3">
            <BrandIcon name={name} className="size-4 transition-transform group-hover:scale-125" />
            {https(url) ? name : t("via", { name })}<span className="sr-only"> {t("newTab")}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
