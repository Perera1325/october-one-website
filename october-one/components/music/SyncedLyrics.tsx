"use client";
import { useEffect, useRef } from "react";
import type { Line } from "@/lib/lyrics";

export function SyncedLyrics({ lines, time, title }: { lines: Line[]; time: number; title: string }) {
  const box = useRef<HTMLOListElement>(null);
  const current = time > 0 ? lines.filter((l) => l.at <= time).length - 1 : -1; // lines are sorted by time
  useEffect(() => {
    const list = box.current, item = list?.children[current] as HTMLElement | undefined;
    // Scrolls only the lyrics box, never the page.
    if (list && item) list.scrollTo({ top: item.offsetTop - list.clientHeight / 2, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [current]);
  return (
    <ol ref={box} lang="en" aria-label={title} tabIndex={0} className="relative max-h-80 space-y-2 overflow-y-auto">
      {lines.map((l, i) => (
        <li key={i} aria-current={i === current ? "true" : undefined} className={`heading text-2xl transition-colors ${i === current ? "text-paper" : "text-mute"}`}>{l.text || " "}</li>
      ))}
    </ol>
  );
}
