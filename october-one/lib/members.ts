// Private subscriber links: the subscriber id signed with a server secret. No passwords, no accounts.
import { createHmac, timingSafeEqual } from "node:crypto";
import { exclusive } from "@/data/exclusive";

export const hasExtras = () => exclusive.length > 0;
const sign = (id: string) => createHmac("sha256", process.env.SUPABASE_SECRET_KEY!).update(`members:${id}`).digest("base64url");

export const memberPath = (id: string, lang: string) => `/api/subscribers?key=${id}.${sign(id)}&lang=${lang}`;

export function memberId(key: string): string | null {
  const [id, signature] = key.split(".");
  if (!/^[0-9a-f-]{36}$/i.test(id ?? "") || !signature) return null;
  const expected = Buffer.from(sign(id)), given = Buffer.from(signature);
  return given.length === expected.length && timingSafeEqual(given, expected) ? id : null;
}
