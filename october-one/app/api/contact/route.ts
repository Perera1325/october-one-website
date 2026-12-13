import { NextResponse } from "next/server";
import { createLimiter } from "@/lib/rate-limit";
import { mailConfigured, validate, type Fields } from "@/lib/contact";

const limited = createLimiter();

const reply = (code: string, status: number, extra = {}) => NextResponse.json({ code, ...extra }, { status });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && URL.parse(origin)?.host !== request.headers.get("host")) return reply("failed", 403);
  if (!request.headers.get("content-type")?.includes("application/json")) return reply("failed", 415);

  const raw = await request.text();
  if (raw.length > 20_000) return reply("failed", 413);
  let body: Record<string, unknown>;
  try { body = JSON.parse(raw); } catch { return reply("failed", 400); }
  if (!body || typeof body !== "object") return reply("failed", 400);

  // Spam traps: a hidden field people never see, and forms sent faster than a person can type.
  if (body.website || Number(body.elapsed) < 3000) return reply("sent", 200);

  const text = (v: unknown) => (typeof v === "string" ? v : "");
  const fields: Fields = { name: text(body.name), email: text(body.email), type: text(body.type), message: text(body.message), consent: body.consent === true };
  const errors = validate(fields);
  if (Object.keys(errors).length) return reply("invalid", 422, { errors });
  if (!mailConfigured()) return reply("unavailable", 503);
  if (limited(request)) return reply("limited", 429);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL,
        to: [process.env.CONTACT_TO_EMAIL],
        reply_to: fields.email.trim(),
        subject: `October One website (${fields.type}): ${fields.name.trim().replace(/\s+/g, " ")}`,
        text: `From: ${fields.name.trim()} <${fields.email.trim()}>\nType: ${fields.type}\n\n${fields.message.trim()}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    return response.ok ? reply("sent", 200) : reply("failed", 502);
  } catch {
    return reply("failed", 502);
  }
}
