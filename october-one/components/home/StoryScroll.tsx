"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export type Chapter = { title: string; text: string; src: string; width: number; height: number; alt: string };

// The photograph changes as each chapter reaches the middle of the screen.
// Text comes in as props, so unapproved story content never reaches the browser.
export function StoryScroll({ chapters }: { chapters: Chapter[] }) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    list.current?.querySelectorAll("li").forEach((li) => observer.observe(li));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="md:grid md:grid-cols-2 md:gap-20">
      <div className="hidden md:block">
        <div className="sticky top-28 h-[calc(100svh-10rem)]">
          {chapters.map((c, i) => (
            <Image key={c.src} src={c.src} alt={i === active ? c.alt : ""} aria-hidden={i !== active} fill sizes="45vw" className={`object-contain transition-[opacity,clip-path] duration-700 ${i === active ? "opacity-100 [clip-path:inset(0)]" : "opacity-0 [clip-path:inset(12%_0)]"}`} />
          ))}
        </div>
      </div>
      <ol ref={list}>
        {chapters.map((c, i) => (
          <li key={c.title} data-i={i} className="py-10 md:flex md:min-h-[75svh] md:flex-col md:justify-center">
            <Image src={c.src} alt={c.alt} width={c.width} height={c.height} sizes="100vw" className="reveal-img mx-auto mb-8 h-auto w-full max-w-sm md:hidden" />
            <h3 className={`title text-6xl transition-colors md:text-7xl ${i === active ? "md:text-paper" : "md:text-mute"}`}>{c.title}</h3>
            <p className="mt-6 max-w-md text-xl">{c.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
