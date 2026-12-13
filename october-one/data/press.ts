import type { Text } from "./site";

// Draft written from the facts Paolo supplied. It appears only after you set bioApproved to true.
export const bioApproved = false;
export const pressBio: { en: string[]; it: string[] } = {
  en: [
    "October One is an independent music duo from Italy: Anna, vocalist, and Paolo, guitarist and music producer. The project was born in March 2026 and moved from live performances to original songwriting and production.",
    "Their sound blends pop, soul and electronic influences and stays open to experimentation. No More Shadows is their first single.",
  ],
  it: [
    "October One è un duo musicale indipendente italiano: Anna, cantante, e Paolo, chitarrista e produttore musicale. Il progetto nasce nel marzo 2026 ed è passato dai live alla scrittura e produzione di brani originali.",
    "Il loro suono unisce influenze pop, soul ed elettroniche e resta aperto alla sperimentazione. No More Shadows è il loro primo singolo.",
  ],
};

export const facts: { label: Text; value: Text }[] = [
  { label: { en: "Formed", it: "Nascita" }, value: { en: "March 2026", it: "Marzo 2026" } },
  { label: { en: "From", it: "Provenienza" }, value: { en: "Italy", it: "Italia" } },
  { label: { en: "Members", it: "Componenti" }, value: { en: "Anna (vocals), Paolo (guitar, production)", it: "Anna (voce), Paolo (chitarra, produzione)" } },
  { label: { en: "Sound", it: "Genere" }, value: { en: "Pop, soul, electronic", it: "Pop, soul, elettronica" } },
  { label: { en: "First single", it: "Primo singolo" }, value: { en: "No More Shadows, 7 November 2026", it: "No More Shadows, 7 novembre 2026" } },
];
