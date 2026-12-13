"use client";
import { useEffect, useRef } from "react";

// Loads the 3D code only when the area first comes on screen, and stops drawing when it leaves.
// Without WebGL, with reduced motion or with data saving on, the page simply stays as it is.
export function Strands({ lift = 0 }: { lift?: number }) {
  const holder = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = holder.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;

    let scene: { play(): void; pause(): void; destroy(): void } | null = null;
    let canvas: HTMLCanvasElement | null = null;
    let visible = false, loading = false, gone = false;
    const sync = () => (visible && !document.hidden ? scene?.play() : scene?.pause());

    async function load() {
      loading = true;
      const { startStrands } = await import("./strands-gl");
      if (gone) return;
      canvas = document.createElement("canvas");
      canvas.className = "strands";
      canvas.dataset.lift = String(lift);
      box.appendChild(canvas);
      scene = startStrands(canvas);
      sync();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !loading) load();
      sync();
    });
    observer.observe(box);
    document.addEventListener("visibilitychange", sync);
    return () => {
      gone = true;
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      scene?.destroy();
      canvas?.remove();
    };
  }, [lift]);
  return <div ref={holder} aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" />;
}
