"use client";
import { useEffect } from "react";
import { https } from "@/lib/url";

// Cookie-free analytics with Umami. Off unless NEXT_PUBLIC_UMAMI_WEBSITE_ID is set, and off for
// visitors whose browser asks not to be tracked. Page views are counted by the Umami script itself.
const id = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
const script = https(process.env.NEXT_PUBLIC_UMAMI_SCRIPT) || "https://cloud.umami.is/script.js";
const music = /(^|\.)(music\.apple\.com|spotify\.com|youtube\.com|youtu\.be|tiktok\.com|linktr\.ee)$/;

declare global {
  interface Window { umami?: { track: (name: string, data?: Record<string, string>) => void } }
  interface Navigator { globalPrivacyControl?: boolean }
}

export function Analytics() {
  useEffect(() => {
    if (!id || navigator.globalPrivacyControl || navigator.doNotTrack === "1") return;
    if (!document.querySelector("script[data-website-id]")) {
      const tag = document.createElement("script");
      tag.src = script;
      tag.defer = true;
      Object.assign(tag.dataset, { websiteId: id, excludeSearch: "true", doNotTrack: "true" });
      document.head.append(tag);
    }
    // Which music service people leave for, and from which page. Nothing about the person.
    const clicked = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.("a[href^='https://']") as HTMLAnchorElement | null;
      if (link && music.test(link.hostname)) window.umami?.track("music-link", { service: link.hostname, page: location.pathname });
    };
    document.addEventListener("click", clicked);
    return () => document.removeEventListener("click", clicked);
  }, []);
  return null;
}
