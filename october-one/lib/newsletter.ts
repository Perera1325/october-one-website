import { databaseConfigured, db } from "./supabase";
import { sendMail } from "./mail";
import { hasExtras, memberPath } from "./members";
import { plainPage } from "./plain-page";

export const newsletterConfigured = () =>
  databaseConfigured() && Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL && process.env.NEXT_PUBLIC_SITE_URL);

export const validEmail = (v: string) => v.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

const copy = {
  en: {
    subject: "Confirm your October One newsletter signup",
    body: (confirm: string, leave: string) => `Please confirm that you want to receive news from October One:\n${confirm}\n\nIf this was not you, ignore this email.\nRemove your address at any time:\n${leave}`,
    confirm: ["Confirm your signup", "Confirm", "You are subscribed. Thank you."],
    unsubscribe: ["Leave the newsletter", "Unsubscribe", "You have been unsubscribed."],
    bad: "This link is not valid.",
    extras: "Open your subscriber page",
    linkSubject: "Your October One subscriber link",
  },
  it: {
    subject: "Conferma l'iscrizione alla newsletter di October One",
    body: (confirm: string, leave: string) => `Conferma di voler ricevere le novità di October One:\n${confirm}\n\nSe non sei stato tu, ignora questa email.\nPuoi rimuovere il tuo indirizzo quando vuoi:\n${leave}`,
    confirm: ["Conferma l'iscrizione", "Conferma", "Iscrizione completata. Grazie."],
    unsubscribe: ["Lascia la newsletter", "Annulla l'iscrizione", "Iscrizione annullata."],
    bad: "Questo link non è valido.",
    extras: "Apri la tua pagina per gli iscritti",
    linkSubject: "Il tuo link per gli iscritti di October One",
  },
};

/** Double opt-in: nothing counts as subscribed until the person confirms from their own inbox. */
export async function subscribe(email: string, locale: "en" | "it"): Promise<boolean> {
  try {
    const query = `subscribers?email=eq.${encodeURIComponent(email)}`;
    const found = await db(`${query}&select=id,token,status,last_sent_at`, { cache: "no-store" });
    if (!found.ok) return false;
    let [row] = await found.json();
    // At most one email per address every ten minutes, so the form cannot be used to flood someone.
    const recent = row?.last_sent_at && Date.now() - Date.parse(row.last_sent_at) < 10 * 60_000;
    const stamp = () => db(query, { method: "PATCH", body: JSON.stringify({ last_sent_at: new Date().toISOString() }) });
    if (row?.status === "confirmed") {
      // Signing up again is how a subscriber gets their private link back.
      if (!recent && hasExtras() && (await sendMail(email, copy[locale].linkSubject, new URL(memberPath(row.id, locale), process.env.NEXT_PUBLIC_SITE_URL).toString()))) await stamp();
      return true;
    }
    if (recent) return true;

    const values = { locale, status: "pending", consent_at: new Date().toISOString() };
    const written = await db(row ? query : "subscribers", {
      method: row ? "PATCH" : "POST", headers: { Prefer: "return=representation" }, body: JSON.stringify(row ? values : { email, ...values }),
    });
    if (!written.ok) return false;
    [row] = await written.json();

    const link = (action: string) => new URL(`/api/newsletter/${action}?token=${row.token}&lang=${locale}`, process.env.NEXT_PUBLIC_SITE_URL).toString();
    const sent = await sendMail(email, copy[locale].subject, copy[locale].body(link("confirm"), link("unsubscribe")));
    if (sent) await stamp();
    return sent;
  } catch {
    return false;
  }
}

/** The pages behind the email links. A button press is required, so inbox link scanners change nothing. */
export async function linkPage(request: Request, action: "confirm" | "unsubscribe") {
  const params = new URL(request.url).searchParams;
  const lang = params.get("lang") === "it" ? "it" : "en";
  const token = params.get("token") ?? "";
  const [title, button, done] = copy[lang][action];
  let message = "", extra = "", status = 200;
  if (!databaseConfigured() || !/^[0-9a-f-]{36}$/i.test(token)) { message = copy[lang].bad; status = 400; }
  else if (request.method === "POST") {
    const values = action === "confirm" ? { status: "confirmed", confirmed_at: new Date().toISOString() } : { status: "unsubscribed" };
    // An unsubscribed address can only come back through the signup form.
    const filter = action === "confirm" ? "&status=neq.unsubscribed" : "";
    const response = await db(`subscribers?token=eq.${token}${filter}`, { method: "PATCH", headers: { Prefer: "return=representation" }, body: JSON.stringify(values) }).catch(() => null);
    const rows = response?.ok ? await response.json() : [];
    const ok = rows.length;
    if (ok && action === "confirm" && hasExtras()) extra = `<p><a href="${memberPath(rows[0].id, lang).replace("&", "&amp;")}">${copy[lang].extras}</a></p>`;
    message = ok ? done : copy[lang].bad;
    status = ok ? 200 : 400;
  }
  const inner = message ? `<p>${message}</p>${extra}` : `<form method="post"><button>${button}</button></form>`;
  return plainPage(lang, title, inner, status);
}
