import { links } from "./site";

// url "" means "use the Linktree". Instagram is listed only once a real profile URL is added.
export const platforms = [
  { name: "Spotify", url: links.spotify, action: "listen" },
  { name: "Apple Music", url: links.appleMusic, action: "listen" },
  { name: "YouTube", url: links.youtube, action: "watch" },
  { name: "TikTok", url: links.tiktok, action: "watch" },
  { name: "Instagram", url: links.instagram, action: "follow" },
].filter((p) => p.name !== "Instagram" || p.url) as { name: "Spotify" | "Apple Music" | "YouTube" | "TikTok" | "Instagram"; url: string; action: "listen" | "watch" | "follow" }[];
