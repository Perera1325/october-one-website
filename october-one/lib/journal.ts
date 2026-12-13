import { articles } from "@/data/journal";

export const published = () =>
  articles
    .filter((a) => a.approved && /^[a-z0-9-]+$/.test(a.slug) && a.title.en && a.title.it && a.body.en.length && a.body.it.length)
    .sort((a, b) => b.date.localeCompare(a.date));
