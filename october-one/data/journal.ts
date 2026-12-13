import type { Text } from "./site";

// The Journal: release stories and announcements. An article is public only when approved is true
// and both languages have a title and text.
export type Article = {
  slug: string; // used in the address, lowercase with dashes
  date: string; // "YYYY-MM-DD"
  approved: boolean;
  title: Text;
  summary: Text; // one or two sentences, also used by search engines
  body: { en: string[]; it: string[] }; // one entry per paragraph
  image?: { src: string; width: number; height: number; alt: Text };
};

export const articles: Article[] = [
  {
    slug: "the-first-single",
    date: "2026-11-07",
    approved: false, // draft written from Paolo's story: ask both of them to check it
    title: { en: "The first single", it: "Il primo singolo" },
    summary: {
      en: "No More Shadows is the first thing Anna and Paolo made together and released.",
      it: "No More Shadows è la prima cosa che Anna e Paolo hanno creato insieme e pubblicato.",
    },
    body: {
      en: [
        "October One began in March 2026. What started with live performances grew into writing and producing original songs.",
        "No More Shadows was released on 7 November 2026. It carries the emotions, ideas and experiences that brought the two of them together.",
      ],
      it: [
        "October One nasce nel marzo 2026. Ciò che è iniziato con i live è diventato scrittura e produzione di brani originali.",
        "No More Shadows è uscito il 7 novembre 2026. Racchiude le emozioni, le idee e le esperienze che li hanno uniti.",
      ],
    },
  },
];
