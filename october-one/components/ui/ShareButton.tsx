"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Share2 } from "lucide-react";

export function ShareButton({ title, hash }: { title: string; hash: string }) {
  const t = useTranslations("upcoming");
  const [message, setMessage] = useState("");
  async function share() {
    const url = `${window.location.origin}${window.location.pathname}${hash}`;
    try {
      if (navigator.share) await navigator.share({ title, url });
      else {
        await navigator.clipboard.writeText(url);
        setMessage(t("copied"));
      }
    } catch (error) {
      if ((error as Error).name !== "AbortError") setMessage(t("copy", { url }));
    }
  }
  return (
    <div className="flex flex-col items-center">
      <button type="button" onClick={share} className="btn w-full"><Share2 size={18} aria-hidden /> {t("share")}</button>
      <p role="status" className="text-sm text-mute empty:hidden">{message}</p>
    </div>
  );
}
