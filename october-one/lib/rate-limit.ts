// Simple per-server limit. On serverless hosting each instance counts separately,
// so add Vercel's firewall rules or a CAPTCHA if spam becomes a problem.
export function createLimiter(max = 5, windowMs = 10 * 60_000) {
  const hits = new Map<string, number[]>();
  return (request: Request) => {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
    const now = Date.now();
    const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
    recent.push(now);
    if (hits.size > 5000) hits.clear();
    hits.set(ip, recent);
    return recent.length > max;
  };
}
