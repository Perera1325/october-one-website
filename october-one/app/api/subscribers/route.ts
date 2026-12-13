import { exclusive } from "@/data/exclusive";
import { memberId } from "@/lib/members";
import { escape, plainPage } from "@/lib/plain-page";
import { databaseConfigured, db } from "@/lib/supabase";
import { https } from "@/lib/url";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const lang = params.get("lang") === "it" ? "it" : "en";
  const words = lang === "it"
    ? { title: "Per gli iscritti", empty: "Non c'è ancora nulla qui.", open: "Apri", denied: "Questo link non è valido o l'iscrizione non è più attiva." }
    : { title: "For subscribers", empty: "There is nothing here yet.", open: "Open", denied: "This link is not valid, or the subscription is no longer active." };
  const deny = () => plainPage(lang, words.title, `<p>${words.denied}</p>`, 403);

  if (!databaseConfigured()) return deny();
  const id = memberId(params.get("key") ?? "");
  if (!id) return deny();
  const rows = await db(`subscribers?id=eq.${id}&select=status`, { cache: "no-store" }).then((r) => (r.ok ? r.json() : [])).catch(() => []);
  if (rows[0]?.status !== "confirmed") return deny();

  const items = exclusive.map((x) => {
    const url = https(x.url);
    return `<h2>${escape(x.title[lang])}</h2><p>${escape(x.text[lang])}</p>${url ? `<p><a href="${escape(url)}" rel="noreferrer">${words.open}</a></p>` : ""}`;
  });
  return plainPage(lang, words.title, items.join("") || `<p>${words.empty}</p>`);
}
