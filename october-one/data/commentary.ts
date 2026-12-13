import type { Text } from "./site";

// Anna's and Paolo's own words about a song, shown on its page. Key = song slug.
// Example: "no-more-shadows": [{ by: "Anna", text: { en: "...", it: "..." } }]
export const commentary: Record<string, { by: "Anna" | "Paolo"; text: Text }[]> = {};
