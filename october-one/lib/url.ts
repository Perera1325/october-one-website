/** Returns the address only when it is a well-formed https URL, otherwise an empty string. */
export function https(value: string | undefined): string {
  try {
    const url = new URL((value ?? "").trim()); // works in older browsers too
    return url.protocol === "https:" && url.hostname.includes(".") && !url.username ? url.href : "";
  } catch {
    return "";
  }
}
