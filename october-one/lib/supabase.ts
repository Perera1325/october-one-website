// Supabase REST API. The secret key must never reach the browser, so only server files import this.
export const databaseConfigured = () => Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SECRET_KEY);

export function db(path: string, init: RequestInit & { next?: { revalidate: number } } = {}) {
  const key = process.env.SUPABASE_SECRET_KEY!;
  const headers: Record<string, string> = { apikey: key, "Content-Type": "application/json", ...(init.headers as Record<string, string>) };
  if (key.startsWith("eyJ")) headers.Authorization = `Bearer ${key}`; // older service_role keys
  return fetch(`${process.env.SUPABASE_URL}/rest/v1/${path}`, { ...init, headers, signal: AbortSignal.timeout(8000) });
}
