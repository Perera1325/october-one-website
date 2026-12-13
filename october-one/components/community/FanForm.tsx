"use client";
import { useState, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const never = () => () => {};
const remembered = () => { try { return localStorage.getItem("oo-fan") !== null; } catch { return false; } };

export function FanForm({ countries, open }: { countries: [string, string][]; open: boolean }) {
  const t = useTranslations("fans");
  const [country, setCountry] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState("");
  // Remembered in this browser only, to avoid counting the same visitor twice.
  const before = useSyncExternalStore(never, remembered, () => false);
  const shown = status || (before ? "already" : "");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!country || !consent) return setStatus("invalid");
    setStatus("sending");
    const website = new FormData(e.currentTarget).get("website");
    try {
      const response = await fetch("/api/fans", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ country, consent, website }) });
      const { code } = await response.json();
      setStatus(code);
      if (code === "sent") try { localStorage.setItem("oo-fan", "1"); } catch {}
    } catch {
      setStatus("failed");
    }
  }

  const done = shown === "sent" || shown === "already";
  return (
    <form onSubmit={submit} noValidate aria-label={t("formTitle")} className="max-w-md space-y-5">
      {!open && <p className="border-l-2 border-red pl-4">{t("closed")}</p>}
      {!done && (
        <>
          <div>
            <label htmlFor="fan-country">{t("country")}</label>
            <select id="fan-country" value={country} onChange={(e) => setCountry(e.target.value)} aria-invalid={status === "invalid" && !country} className="mt-2 w-full border border-line-strong bg-ink px-4 py-3 text-paper aria-[invalid=true]:border-red">
              <option value="">{t("choose")}</option>
              {countries.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
            </select>
          </div>
          <label className="flex items-start gap-3"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} aria-invalid={status === "invalid" && !consent} className="mt-1 size-5 shrink-0 accent-violet" /><span>{t("consent")}</span></label>
          <div className="absolute -left-[9999px]" aria-hidden><input name="website" tabIndex={-1} autoComplete="off" aria-label="website" /></div>
          <button type="submit" disabled={status === "sending"} className="btn btn-solid disabled:opacity-60">{t("add")}</button>
        </>
      )}
      <p role="status">{shown && shown !== "sending" ? t(`status.${shown}`) : ""}</p>
      <p className="text-sm text-mute">{t("privacy")} <Link href="/contact" className="text-link">{t("privacyContact")}</Link></p>
    </form>
  );
}
