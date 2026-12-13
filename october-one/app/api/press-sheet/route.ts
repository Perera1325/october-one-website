import { pressSheet } from "@/lib/press-sheet";

export function GET(request: Request) {
  const locale = new URL(request.url).searchParams.get("locale") === "it" ? "it" : "en";
  return new Response(pressSheet(locale), { headers: { "Content-Type": "text/plain; charset=utf-8", "Content-Disposition": `attachment; filename="October One press sheet ${locale.toUpperCase()}.txt"` } });
}
