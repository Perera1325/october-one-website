import type { Text } from "./site";

// Gallery, videos, concerts, news and press. Never add anything unconfirmed.

export type Photo = { src: string; width: number; height: number; category: "artist" | "studio" | "process" | "rehearsal"; alt: Text; caption?: Text };

export const photos: Photo[] = [
  { src: "/photos/duo-table.jpg", width: 780, height: 1058, category: "process", alt: { en: "Anna singing across a wooden table from a hooded musician playing a MIDI keyboard", it: "Anna canta a un tavolo di legno di fronte a un musicista incappucciato che suona una tastiera MIDI" } },
  { src: "/photos/duo-room.jpg", width: 896, height: 1270, category: "artist", alt: { en: "Anna leaning on a leather armchair while a hooded musician plays a keyboard behind her", it: "Anna appoggiata a una poltrona di pelle mentre un musicista incappucciato suona la tastiera alle sue spalle" } },
];

// Short videos. YouTube or TikTok: id is the video id. Your own file: platform "file",
// put it in /public/video and use the file name as id, e.g. "studio-day.mp4".
export const videos: { id: string; platform: "youtube" | "tiktok" | "file"; title: string; category: "official" | "performance" | "backstage" | "clips"; poster?: string; captions?: string }[] = [];

// Concerts. date "YYYY-MM-DD", time "21:00" (local to the venue). Links must start with https://
export const events: { date: string; venue: string; city: string; url?: string; time?: string; title?: string; country?: string; ticketUrl?: string; status?: "soldOut" | "cancelled" }[] = [];

export const news: { id: string; date: string; category: "music" | "release" | "studio" | "collaboration" | "artist"; title: Text; text: Text }[] = [
  {
    id: "no-more-shadows",
    date: "2026-11-07",
    category: "release",
    title: { en: "No More Shadows is out", it: "No More Shadows è fuori" },
    text: { en: "The single is available on Apple Music.", it: "Il singolo è disponibile su Apple Music." },
  },
];

// Set to true only after Paolo and Anna approve the files for press use.
export const press = { photosApproved: false, logoApproved: false };
