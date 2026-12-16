import type { Metadata } from "next";
import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { Intro } from "@/components/home/Intro";
import { Hero } from "@/components/sections/Hero";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return pageMetadata((await params).locale as Locale, "/", "home");
}

// The home page shows only the first screen. Everything else lives on its own page.
export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale(use(params).locale as Locale);
  return (
    <>
      <Intro />
      <Hero />
    </>
  );
}
