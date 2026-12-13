"use client";
import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Star } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { reviewSongs, validateReview, type ReviewErrors, type ReviewFields } from "@/lib/reviews";

const empty: ReviewFields = { name: "", country: "", song: "", rating: 0, review: "", moment: "", consent: false };
const input = "mt-2 w-full border border-line-strong bg-ink px-4 py-3 text-paper aria-[invalid=true]:border-red";

export function ReviewForm({ open }: { open: boolean }) {
  const t = useTranslations("reviews");
  const locale = useLocale();
  const [fields, setFields] = useState(empty);
  const [errors, setErrors] = useState<ReviewErrors>({});
  const [status, setStatus] = useState("");
  const started = useRef(0);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => { started.current = Date.now(); }, []);

  const set = <K extends keyof ReviewFields>(key: K, value: ReviewFields[K]) => setFields((f) => ({ ...f, [key]: value }));
  const showErrors = (found: ReviewErrors) => {
    setErrors(found);
    setStatus("invalid");
    form.current?.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
  };

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validateReview(fields);
    if (Object.keys(found).length) return showErrors(found);
    setErrors({});
    setStatus("sending");
    const website = new FormData(e.currentTarget).get("website");
    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, locale, website, elapsed: Date.now() - started.current }),
      });
      const result = await response.json();
      if (result.code === "invalid") return showErrors(result.errors);
      setStatus(result.code);
      if (result.code === "sent") setFields(empty);
    } catch {
      setStatus("failed");
    }
  }

  const describe = (key: keyof ReviewFields) => ({ name: key, id: `review-${key}`, "aria-invalid": Boolean(errors[key]), "aria-describedby": errors[key] ? `review-${key}-error` : undefined });
  const error = (key: keyof ReviewFields) => errors[key] && <p id={`review-${key}-error`} className="mt-2 text-sm text-red">{t(`errors.${errors[key]}`)}</p>;
  const label = (key: "name" | "country" | "moment", max: number, extra?: string) => (
    <div className={extra}>
      <label htmlFor={`review-${key}`}>{t(key)} <span className="text-mute">({t("optional")})</span></label>
      <input {...describe(key)} maxLength={max} value={fields[key]} onChange={(e) => set(key, e.target.value)} className={input} />
      {error(key)}
    </div>
  );

  return (
    <form ref={form} onSubmit={submit} noValidate aria-label={t("formTitle")} className="grid max-w-2xl gap-6 md:grid-cols-2">
      {!open && <p className="border-l-2 border-red pl-4 md:col-span-2">{t("closed")}</p>}
      <div className="md:col-span-2">
        <label htmlFor="review-song">{t("song")}</label>
        <select {...describe("song")} required value={fields.song} onChange={(e) => set("song", e.target.value)} className={input}>
          <option value="">{t("choose")}</option>
          {reviewSongs.map((song) => <option key={song} value={song}>{t(`songs.${song}`)}</option>)}
        </select>
        {error("song")}
      </div>
      <fieldset className="md:col-span-2" aria-describedby={errors.rating ? "review-rating-error" : undefined}>
        <legend>{t("rating")}</legend>
        <div className="mt-2 flex">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="cursor-pointer p-1.5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-violet">
              <input type="radio" name="rating" value={n} checked={fields.rating === n} onChange={() => set("rating", n)} className="sr-only" />
              <Star aria-hidden className={`size-8 transition-transform hover:scale-110 ${n <= fields.rating ? "fill-violet text-violet" : "text-mute"}`} />
              <span className="sr-only">{t("stars", { count: n })}</span>
            </label>
          ))}
        </div>
        {error("rating")}
      </fieldset>
      <div className="md:col-span-2">
        <label htmlFor="review-review">{t("review")}</label>
        <textarea {...describe("review")} required rows={5} maxLength={600} value={fields.review} onChange={(e) => set("review", e.target.value)} className={input} />
        <p className="mt-1 text-right text-sm text-mute">{fields.review.length} / 600</p>
        {error("review")}
      </div>
      {label("moment", 120, "md:col-span-2")}
      {label("name", 40)}
      {label("country", 40)}
      <div className="absolute -left-[9999px]" aria-hidden><label>{t("website")}<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="md:col-span-2">
        <label className="flex items-start gap-3"><input {...describe("consent")} type="checkbox" checked={fields.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-1 size-5 shrink-0 accent-violet" /><span>{t("consent")}</span></label>
        {error("consent")}
        <p className="mt-3 text-sm text-mute">{t("privacy")} <Link href="/contact" className="text-link">{t("privacyContact")}</Link></p>
      </div>
      <div className="md:col-span-2">
        <button type="submit" disabled={status === "sending"} className="btn btn-solid disabled:opacity-60">{status === "sending" ? t("sending") : t("send")}</button>
        <p role="status" className="mt-4">{status && status !== "sending" ? t(`status.${status}`) : ""}</p>
      </div>
    </form>
  );
}
