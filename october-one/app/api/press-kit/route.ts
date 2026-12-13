import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { profiles } from "@/data/about";
import { photos, press } from "@/data/media";
import { pressSheet } from "@/lib/press-sheet";
import { zip } from "@/lib/zip";

export const dynamic = "force-static"; // built once, at build time

export function GET() {
  const files = (["en", "it"] as const).map((l) => ({ name: `October One press sheet ${l.toUpperCase()}.txt`, data: Buffer.from(pressSheet(l)) }));
  // Only material the duo approved for press use goes in.
  const assets = [
    ...(press.logoApproved ? [["logo", "/brand/wordmark.png"]] : []),
    ...(press.photosApproved ? [...new Set([...profiles.map((p) => p.photo), ...photos.map((p) => p.src)])].map((src) => ["photos", src]) : []),
  ];
  for (const [folder, src] of assets) {
    const file = path.join(process.cwd(), "public", src);
    if (existsSync(file)) files.push({ name: `${folder}/${path.basename(src)}`, data: readFileSync(file) });
  }
  return new Response(new Uint8Array(zip(files)), { headers: { "Content-Type": "application/zip", "Content-Disposition": 'attachment; filename="October One press kit.zip"' } });
}
