import { NextResponse } from "next/server";
import { createLimiter } from "@/lib/rate-limit";
import { validateReview, type ReviewFields, type ReviewSong } from "@/lib/reviews";
import { reviewsConfigured, saveReview } from "@/lib/reviews-db";

const limited = createLimiter(3);
const reply = (code: string, status: number, extra = {}) => NextResponse.json({ code, ...extra }, { status });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && URL.parse(origin)?.host !== request.headers.get("host")) return reply("failed", 403);
  if (!request.headers.get("content-type")?.includes("application/json")) return reply("failed", 415);

  const raw = await request.text();
  if (raw.length > 5000) return reply("failed", 413);
  let body: Record<string, unknown>;
  try { body = JSON.parse(raw); } catch { return reply("failed", 400); }
  if (!body || typeof body !== "object") return reply("failed", 400);

  // Spam traps: a hidden field people never see, and forms sent faster than a person can type.
  if (body.website || Number(body.elapsed) < 4000) return reply("sent", 200);

  const text = (v: unknown) => (typeof v === "string" ? v : "");
  const fields: ReviewFields = {
    name: text(body.name), country: text(body.country), song: text(body.song), rating: Number(body.rating),
    review: text(body.review), moment: text(body.moment), consent: body.consent === true,
  };
  const errors = validateReview(fields);
  if (Object.keys(errors).length) return reply("invalid", 422, { errors });
  if (!reviewsConfigured()) return reply("unavailable", 503);
  if (limited(request)) return reply("limited", 429);

  const clean = (v: string) => v.trim() || null;
  const saved = await saveReview({
    locale: body.locale === "it" ? "it" : "en",
    name: clean(fields.name), country: clean(fields.country), song: fields.song as ReviewSong,
    rating: fields.rating, review: fields.review.trim(), moment: clean(fields.moment),
  });
  return saved ? reply("sent", 200) : reply("failed", 502);
}
