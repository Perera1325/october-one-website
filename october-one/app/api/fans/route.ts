import { NextResponse } from "next/server";
import { countryPoints, fanMapConfigured, saveFan } from "@/lib/fans";
import { createLimiter } from "@/lib/rate-limit";
import { readForm } from "@/lib/request";

const limited = createLimiter(3);
const reply = (code: string, status: number) => NextResponse.json({ code }, { status });

export async function POST(request: Request) {
  const body = await readForm(request, 500);
  if (typeof body === "number") return reply("failed", body);
  if (body.website) return reply("sent", 200); // hidden field only bots fill in
  if (body.consent !== true || !countryPoints.some(([code]) => code === body.country)) return reply("invalid", 422);
  if (!fanMapConfigured()) return reply("unavailable", 503);
  if (limited(request)) return reply("limited", 429);
  // Only the country code is stored: no name, no IP address, no location.
  return (await saveFan(body.country as string)) ? reply("sent", 200) : reply("failed", 502);
}
