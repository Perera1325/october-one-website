"use client";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { inquiryTypes, validate, type FieldErrors, type Fields } from "@/lib/contact";

const empty: Fields = { name: "", email: "", type: "", message: "", consent: false };
type Status = "idle" | "sending" | "sent" | "failed" | "limited" | "unavailable" | "invalid";
const input = "mt-2 w-full border border-line-strong bg-ink px-4 py-3 text-paper aria-[invalid=true]:border-red";

export function ContactForm() {
  const t = useTranslations("contact");
  const [fields, setFields] = useState(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const started = useRef(0);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => { started.current = Date.now(); }, []);

  const set = (key: keyof Fields, value: string | boolean) => setFields((f) => ({ ...f, [key]: value }));
  const showErrors = (found: FieldErrors) => {
    setErrors(found);
    setStatus("invalid");
    form.current?.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
  };

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(fields);
    if (Object.keys(found).length) return showErrors(found);
    setErrors({});
    setStatus("sending");
    const website = new FormData(e.currentTarget).get("website");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, website, elapsed: Date.now() - started.current }),
      });
      const result = await response.json();
      if (result.code === "invalid") return showErrors(result.errors);
      setStatus(result.code);
      if (result.code === "sent") setFields(empty);
    } catch {
      setStatus("failed");
    }
  }

  const describe = (key: keyof Fields) => ({ name: key, id: key, "aria-invalid": Boolean(errors[key]), "aria-describedby": errors[key] ? `${key}-error` : undefined });
  const error = (key: keyof Fields) => errors[key] && <p id={`${key}-error`} className="mt-2 text-sm text-red">{t(`errors.${errors[key]}`)}</p>;
  const message = status === "idle" || status === "sending" ? "" : t(status === "invalid" ? "fix" : status);

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid max-w-2xl gap-6 md:grid-cols-2">
      <div><label htmlFor="name">{t("name")}</label><input {...describe("name")} autoComplete="name" required maxLength={100} value={fields.name} onChange={(e) => set("name", e.target.value)} className={input} />{error("name")}</div>
      <div><label htmlFor="email">{t("email")}</label><input {...describe("email")} type="email" autoComplete="email" required maxLength={200} value={fields.email} onChange={(e) => set("email", e.target.value)} className={input} />{error("email")}</div>
      <div className="md:col-span-2">
        <label htmlFor="type">{t("type")}</label>
        <select {...describe("type")} required value={fields.type} onChange={(e) => set("type", e.target.value)} className={input}>
          <option value="">{t("choose")}</option>
          {inquiryTypes.map((type) => <option key={type} value={type}>{t(type)}</option>)}
        </select>
        {error("type")}
      </div>
      <div className="md:col-span-2"><label htmlFor="message">{t("message")}</label><textarea {...describe("message")} required rows={7} maxLength={4000} value={fields.message} onChange={(e) => set("message", e.target.value)} className={input} />{error("message")}</div>
      <div className="absolute -left-[9999px]" aria-hidden><label>{t("website")}<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="md:col-span-2">
        <label className="flex items-start gap-3"><input {...describe("consent")} type="checkbox" checked={fields.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-1 size-5 accent-violet" /><span>{t("consent")}</span></label>
        {error("consent")}
      </div>
      <div className="md:col-span-2">
        <button type="submit" disabled={status === "sending"} className="btn btn-solid disabled:opacity-60">{status === "sending" ? t("sending") : t("send")}</button>
        <p role="status" className="mt-4">{message}</p>
      </div>
    </form>
  );
}
