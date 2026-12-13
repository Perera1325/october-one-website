import type { Review } from "./reviews";

import { databaseConfigured, db } from "./supabase";

export const reviewsConfigured = databaseConfigured;

/** Only reviews a person has marked "approved". */
export async function approvedReviews(limit = 60): Promise<Review[]> {
  if (!reviewsConfigured()) return [];
  try {
    const response = await db(`reviews?select=id,name,country,song,rating,review,moment&status=eq.approved&order=created_at.desc&limit=${limit}`, { next: { revalidate: 60 } });
    return response.ok ? await response.json() : [];
  } catch {
    return [];
  }
}

export async function saveReview(row: Omit<Review, "id"> & { locale: string }) {
  try {
    const response = await db("reviews", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ ...row, status: "pending" }) });
    return response.ok;
  } catch {
    return false;
  }
}
