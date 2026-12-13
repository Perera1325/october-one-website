// Shared checks for public form routes. Returns the JSON body, or a status code to reject with.
export async function readForm(request: Request, maxLength = 5000): Promise<Record<string, unknown> | number> {
  const origin = request.headers.get("origin");
  if (origin && URL.parse(origin)?.host !== request.headers.get("host")) return 403;
  if (!request.headers.get("content-type")?.includes("application/json")) return 415;
  const raw = await request.text();
  if (raw.length > maxLength) return 413;
  try {
    const body = JSON.parse(raw);
    return body && typeof body === "object" ? body : 400;
  } catch {
    return 400;
  }
}
