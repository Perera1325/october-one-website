"use client";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const input = "mt-2 w-full border border-line-strong bg-ink px-4 py-3 text-paper aria-[invalid=true]:border-red";

export function NewsletterForm({ open }: { open: boolean }) {
  const t = useTranslations("newsletter");
  const [email, setEmail] = useState("");
  const [language, setLanguage] = useState<string>(useLocale());
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState("");
  const badEmail = status === "invalid" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !consent) return setStatus("invalid");
    setStatus("sending");
    const website = new FormData(e.currentTarget).get("website");
    try {
      const response = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, language, consent, website }) });
      const { code } = await response.json();
      setStatus(code);
      if (code === "sent") { setEmail(""); setConsent(false); }
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form onSubmit={submit} noValidate aria-label={t("title")} className="grid gap-4 sm:grid-cols-[2fr_1fr]">
      {!open && <p className="border-l-2 border-red pl-4 sm:col-span-2">{t("closed")}</p>}
      <div><label htmlFor="news-email">{t("email")}</label><input id="news-email" type="email" autoComplete="email" maxLength={200} value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={badEmail} className={input} /></div>
      <div>
        <label htmlFor="news-language">{t("language")}</label>
        <select id="news-language" value={language} onChange={(e) => setLanguage(e.target.value)} className={input}><option value="en" lang="en">English</option><option value="it" lang="it">Italiano</option></select>
      </div>
      <label className="flex items-start gap-3 text-sm sm:col-span-2"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} aria-invalid={status === "invalid" && !consent} className="mt-0.5 size-5 shrink-0 accent-violet" /><span>{t("consent")}</span></label>
      <div className="absolute -left-[9999px]" aria-hidden><input name="website" tabIndex={-1} autoComplete="off" aria-label="website" /></div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className="btn disabled:opacity-60">{t("subscribe")}</button>
        <p role="status" className="mt-3 empty:hidden">{status && status !== "sending" ? t(`status.${status}`) : ""}</p>
        <p className="mt-3 text-sm text-mute">{t("privacy")} <Link href="/contact" className="text-link">{t("privacyContact")}</Link></p>
      </div>
    </form>
  );
}
