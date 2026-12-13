// Reads the lists in data/media.ts and drops anything that would render a broken or unsafe link.
import { events, videos } from "@/data/media";
import { https } from "./url";

export type LiveEvent = { date: string; venue: string; city: string; url?: string; time?: string; title?: string; country?: string; ticketUrl?: string; status?: "soldOut" | "cancelled" };
export type Video = { id: string; platform: "youtube" | "tiktok" | "file"; title: string; category: "official" | "performance" | "backstage" | "clips"; poster?: string; captions?: string };

export function liveEvents(): LiveEvent[] {
  const list: LiveEvent[] = events;
  return list.filter((e) => /^\d{4}-\d{2}-\d{2}$/.test(e.date) && !Number.isNaN(Date.parse(e.date))).map((e) => ({ ...e, url: https(e.url), ticketUrl: https(e.ticketUrl) }));
}

export function allVideos(): Video[] {
  const list: Video[] = videos;
  return list.filter((v) => (v.platform === "file" ? /^[\w-]+\.(mp4|webm)$/.test(v.id) : /^[\w-]{5,30}$/.test(v.id)));
}
