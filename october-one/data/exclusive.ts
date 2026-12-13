import type { Text } from "./site";

// Extras for confirmed newsletter subscribers. This file stays on the server.
// Do not put private files in /public: anyone can open those. Use an unlisted https link.
export const exclusive: { title: Text; text: Text; url?: string }[] = [];
