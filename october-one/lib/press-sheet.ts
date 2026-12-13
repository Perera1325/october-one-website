import { officialBio, profiles } from "@/data/about";
import { bioApproved, facts, pressBio } from "@/data/press";
import { releases } from "@/data/releases";
import { links, site } from "@/data/site";

// A plain-text press sheet, built from the same content files as the website.
export function pressSheet(locale: "en" | "it") {
  const bio = officialBio[locale].length ? officialBio[locale] : bioApproved ? pressBio[locale] : [];
  const heading = locale === "it" ? ["Biografia", "Gli artisti", "Musica", "Contatto"] : ["Biography", "The artists", "Music", "Contact"];
  return [
    "OCTOBER ONE", site.intro[locale], "",
    ...facts.map((f) => `${f.label[locale]}: ${f.value[locale]}`), "",
    ...(bio.length ? [heading[0].toUpperCase(), ...bio, ""] : []),
    heading[1].toUpperCase(), ...profiles.flatMap((p) => [`${p.name}, ${p.role[locale]}`, ...p.bio[locale], ""]),
    heading[2].toUpperCase(), ...releases.map((r) => `${r.title}: ${r.appleUrl}`), `Apple Music: ${links.appleMusic}`, `Linktree: ${links.linktree}`, "",
    heading[3].toUpperCase(), site.email || new URL(locale === "it" ? "/it/contatti" : "/en/contact", site.url).toString(), "",
  ].join("\n");
}
