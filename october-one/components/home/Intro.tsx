"use client";
import { useEffect } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Strands } from "@/components/motion/Strands";

// Shown once per device. The small script decides before the first paint, so nothing flashes.
const boot = `try{if(!localStorage.getItem('oo-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var r=document.documentElement;r.setAttribute('data-intro','');localStorage.setItem('oo-intro','1');setTimeout(function(){r.removeAttribute('data-intro')},3400)}}catch(e){}`;
const skip = () => document.documentElement.removeAttribute("data-intro");

export function Intro() {
  const t = useTranslations("intro");
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") skip(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <>
      <script type={typeof window === "undefined" ? "text/javascript" : "text/plain"} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: boot }} />
      <div className="intro" role="dialog" aria-label={t("label")}>
        <Strands />
        <div className="intro-mark">
          <span className="intro-line intro-line-top" aria-hidden />
          <Image src="/brand/wordmark.png" alt="October One" width={1607} height={214} sizes="(min-width: 640px) 32rem, 80vw" className="intro-word h-auto w-full" />
          <span className="intro-line intro-line-bottom" aria-hidden />
        </div>
        <button type="button" onClick={skip} className="btn absolute bottom-8 right-6">{t("skip")}</button>
      </div>
    </>
  );
}
