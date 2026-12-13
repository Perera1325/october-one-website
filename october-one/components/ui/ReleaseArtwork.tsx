import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { Release } from "@/data/releases";

export function ReleaseArtwork({ release, sizes }: { release: Release; sizes: string }) {
  const t = useTranslations("release");
  const u = useTranslations("upcoming");
  const found = release.artwork && existsSync(path.join(process.cwd(), "public", release.artwork));
  return (
    <div className="relative aspect-square w-full overflow-hidden border border-line bg-violet-deep">
      {found ? (
        <Image src={release.artwork} alt={u("cover", { title: release.title })} fill sizes={sizes} className="object-cover" />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-5 p-6 text-center" role="img" aria-label={t("coverSoon", { title: release.title })}>
          <span className="h-px w-16 bg-paper" />
          <span className="title text-3xl">{release.title}</span>
          <span className="h-px w-16 bg-paper" />
        </div>
      )}
    </div>
  );
}
