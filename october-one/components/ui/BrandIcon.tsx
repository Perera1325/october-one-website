import { useId } from "react";
import { siApplemusic, siInstagram, siSpotify, siTiktok, siYoutube } from "simple-icons";

// Official platform marks from the Simple Icons library, in each brand's colours.
const icons = { Spotify: siSpotify, YouTube: siYoutube, TikTok: siTiktok, "Apple Music": siApplemusic, Instagram: siInstagram };
export type Platform = keyof typeof icons;

export function BrandIcon({ name, className = "size-6" }: { name: Platform; className?: string }) {
  const d = icons[name].path;
  const id = useId().replace(/\W/g, "");
  const gradient = name === "Instagram" || name === "Apple Music";
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`${className} shrink-0 overflow-visible`}>
      {name === "Instagram" && <linearGradient id={id} x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#feda75" /><stop offset=".35" stopColor="#fa7e1e" /><stop offset=".6" stopColor="#d62976" /><stop offset=".8" stopColor="#962fbf" /><stop offset="1" stopColor="#4f5bd5" /></linearGradient>}
      {name === "Apple Music" && <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fb5c74" /><stop offset="1" stopColor="#fa233b" /></linearGradient>}
      {name === "TikTok" && <><path d={d} fill="#25f4ee" transform="translate(-.9 -.6)" /><path d={d} fill="#fe2c55" transform="translate(.9 .6)" /></>}
      <path d={d} fill={gradient ? `url(#${id})` : name === "TikTok" ? "#fff" : `#${icons[name].hex}`} />
    </svg>
  );
}
