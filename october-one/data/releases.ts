import type { Text } from "./site";

// Releases, newest first. Only add releases that are actually out, with links you have checked.
export type Release = {
  slug: string;
  title: string;
  type: "Single" | "Album" | "EP";
  releaseDate: string; // "YYYY-MM-DD"
  description: Text; // the artists' own words
  artwork: string; // file in /public, e.g. "/covers/name.jpg"
  appleUrl: string;
  appleEmbed: string;
  spotifyUrl: string;
  // Optional clip in /public/audio that Paolo and Anna own and allow, e.g. "/audio/preview.mp3".
  // It adds a play button, progress bar and live sound spectrum.
  preview: string;
};

export const releases: Release[] = [
  {
    slug: "no-more-shadows",
    title: "No More Shadows",
    type: "Single",
    releaseDate: "2026-11-07",
    description: { en: "", it: "" },
    artwork: "/covers/no-more-shadows.jpg",
    appleUrl: "https://music.apple.com/in/album/no-more-shadows-single/6831983155",
    appleEmbed: "https://embed.music.apple.com/in/album/no-more-shadows-single/6831983155",
    spotifyUrl: "",
    preview: "",
  },
];

export const featured = releases[0];

// Announced, not confirmed as released.
export const upcoming = {
  title: "Ironic Joke",
  releaseDate: "", // "YYYY-MM-DD" once confirmed
  description: { en: "", it: "" } as Text,
  artwork: "",
};
