import { NextResponse } from "next/server";
import { newsletterConfigured, subscribe, validEmail } from "@/lib/newsletter";
import { createLimiter } from "@/lib/rate-limit";
import { readForm } from "@/lib/request";

const limited = createLimiter(3);
const reply = (code: string, status: number) => NextResponse.json({ code }, { status });

export async function POST(request: Request) {
  const body = await readForm(request, 1000);
  if (typeof body === "number") return reply("failed", body);
  if (body.website) return reply("sent", 200); // hidden field only bots fill in
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!validEmail(email) || body.consent !== true) return reply("invalid", 422);
  if (!newsletterConfigured()) return reply("unavailable", 503);
  if (limited(request)) return reply("limited", 429);
  return (await subscribe(email, body.language === "it" ? "it" : "en")) ? reply("sent", 200) : reply("failed", 502);
}
