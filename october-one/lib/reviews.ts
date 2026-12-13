// Listener reviews. Shared types and checks; the database calls run on the server only.
export const reviewSongs = ["no-more-shadows", "ironic-joke", "other"] as const;
export type ReviewSong = (typeof reviewSongs)[number];

export type ReviewFields = { name: string; country: string; song: string; rating: number; review: string; moment: string; consent: boolean };
export type ReviewErrors = Partial<Record<keyof ReviewFields, "required" | "short" | "long" | "links">>;
export type Review = { id: string; name: string | null; country: string | null; song: ReviewSong; rating: number; review: string; moment: string | null };

const link = /https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|ru|io|ly|me|xyz)\b/i;

export function validateReview(f: ReviewFields): ReviewErrors {
  const e: ReviewErrors = {};
  const review = f.review.trim();
  for (const [key, max] of [["name", 40], ["country", 40], ["moment", 120]] as const) {
    if (f[key].trim().length > max) e[key] = "long"; else if (link.test(f[key])) e[key] = "links";
  }
  if (!(reviewSongs as readonly string[]).includes(f.song)) e.song = "required";
  if (!Number.isInteger(f.rating) || f.rating < 1 || f.rating > 5) e.rating = "required";
  if (!review) e.review = "required"; else if (review.length < 10) e.review = "short"; else if (review.length > 600) e.review = "long"; else if (link.test(review)) e.review = "links";
  if (!f.consent) e.consent = "required";
  return e;
}
