import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import localFont from "next/font/local";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import "../globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Analytics } from "@/components/analytics/Analytics";
import { Interactions } from "@/components/motion/Interactions";
import { Footer } from "@/components/layout/Footer";
import { routing } from "@/i18n/routing";
import { site, links } from "@/data/site";

const newsreader = localFont({
  variable: "--font-newsreader",
  src: [
    { path: "../../node_modules/@fontsource/newsreader/files/newsreader-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "../../node_modules/@fontsource/newsreader/files/newsreader-latin-300-italic.woff2", weight: "300", style: "italic" },
  ],
});
const instrument = localFont({
  variable: "--font-instrument",
  src: [
    { path: "../../node_modules/@fontsource/instrument-sans/files/instrument-sans-latin-400-normal.woff2", weight: "400" },
    { path: "../../node_modules/@fontsource/instrument-sans/files/instrument-sans-latin-500-normal.woff2", weight: "500" },
  ],
});

export const metadata: Metadata = { metadataBase: new URL(site.url), title: { default: site.name, template: `%s | ${site.name}` }, ...(!site.launched && { robots: { index: false, follow: false } }) };
export const viewport: Viewport = { themeColor: "#000000" };
export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export default async function RootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("nav");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    name: site.name,
    member: site.members.map((name) => ({ "@type": "Person", name })),
    sameAs: [links.linktree, links.appleMusic],
  };

  return (
    <html lang={locale} className={`${newsreader.variable} ${instrument.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="antialiased">
        <NextIntlClientProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:px-4 focus:py-2 focus:text-ink">{t("skip")}</a>
          <Navbar />
          <Interactions />
          <Analytics />
          <main id="main" tabIndex={-1} className="min-h-svh outline-none">{children}</main>
          <Footer />
        </NextIntlClientProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
