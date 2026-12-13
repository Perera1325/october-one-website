"use client";
import { useEffect } from "react";

// Mouse-only effects, added from one place so the components stay as they were.
//  .btn         is drawn slightly towards the pointer
//  [data-tilt]  turns a few degrees in 3D (the value is the maximum angle)
//  [data-spot]  gets a violet light where the pointer is
export function Interactions() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let magnet: HTMLElement | null = null, tilt: HTMLElement | null = null, frame = 0;
    let event: PointerEvent;
    const clamp = (v: number, max: number) => Math.max(-max, Math.min(max, v));

    function apply() {
      frame = 0;
      const at = event.target instanceof Element ? event.target : null;
      const button = at?.closest<HTMLElement>(".btn") ?? null;
      if (magnet !== button && magnet) magnet.style.translate = "";
      magnet = button;
      if (magnet) {
        const b = magnet.getBoundingClientRect();
        magnet.style.translate = `${clamp((event.clientX - b.left - b.width / 2) * 0.14, 6)}px ${clamp((event.clientY - b.top - b.height / 2) * 0.22, 5)}px`;
      }
      const card = at?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (tilt !== card && tilt) tilt.style.transform = "";
      tilt = card;
      if (tilt) {
        const b = tilt.getBoundingClientRect();
        const x = (event.clientX - b.left) / b.width - 0.5, y = (event.clientY - b.top) / b.height - 0.5;
        const max = Number(tilt.dataset.tilt) || 4;
        tilt.style.transform = `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg)`;
      }
      const lit = at?.closest<HTMLElement>("[data-spot]");
      if (lit) {
        const b = lit.getBoundingClientRect();
        lit.style.setProperty("--mx", `${event.clientX - b.left}px`);
        lit.style.setProperty("--my", `${event.clientY - b.top}px`);
      }
    }
    const move = (e: PointerEvent) => { event = e; frame ||= requestAnimationFrame(apply); };
    const leave = () => {
      if (magnet) magnet.style.translate = "";
      if (tilt) tilt.style.transform = "";
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);
  return null;
}
