export const formatDate = (iso: string, locale: string) =>
  new Intl.DateTimeFormat(locale === "it" ? "it-IT" : "en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso));
