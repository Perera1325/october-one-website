"use client";
import { useEffect, useRef } from "react";

// A soft violet light that follows the mouse. Still on touch screens.
export function Glow() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current, area = el?.parentElement;
    if (!el || !area || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const box = area.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - box.left}px`);
      el.style.setProperty("--y", `${e.clientY - box.top}px`);
    };
    area.addEventListener("pointermove", move);
    return () => area.removeEventListener("pointermove", move);
  }, []);
  return <span ref={ref} aria-hidden className="glow" />;
}
