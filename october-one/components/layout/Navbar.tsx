"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav } from "@/data/nav";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { SocialLinks } from "./SocialLinks";

export function Navbar() {
  const pathname = usePathname();
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  // Close the menu when the page changes (adjusted during render, so no extra effect pass).
  const [shownPath, setShownPath] = useState(pathname);
  if (pathname !== shownPath) { setShownPath(pathname); setOpen(false); }

  useEffect(() => {
    if (!open) return;
    const content = document.querySelectorAll<HTMLElement>("main, footer");
    content.forEach((el) => (el.inert = true));
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 64rem)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      content.forEach((el) => (el.inert = false));
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <MotionConfig reducedMotion="user">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-line-soft bg-ink">
        <div className="wrap flex h-header items-center justify-between">
          <Link href="/" onClick={() => setOpen(false)}>
            <Image src="/brand/wordmark.png" alt={t("logoHome")} width={1607} height={214} className="h-auto w-36" loading="eager" />
          </Link>
          <div className="flex items-center gap-2 lg:gap-6">
          <nav aria-label={t("main")} className="hidden gap-4 text-sm lg:flex xl:gap-7">
            {nav.map(({ key, href }) => (
              <Link key={href} href={href} className="navlink" aria-current={pathname === href ? "page" : undefined}>{t(key)}</Link>
            ))}
          </nav>
          <LanguageSwitcher />
          <button ref={button} type="button" className="grid size-11 place-items-center lg:hidden" aria-expanded={open} aria-controls="menu" aria-label={open ? t("close") : t("open")} onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav id="menu" aria-label={t("mobile")} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="h-[calc(100dvh-var(--spacing-header))] overflow-y-auto bg-ink lg:hidden">
              <ul className="wrap py-3">
                {nav.map(({ key, href }) => (
                  <li key={href} className="border-b border-line-soft">
                    <Link href={href} onClick={() => setOpen(false)} aria-current={pathname === href ? "page" : undefined} className="heading block py-3 text-3xl aria-[current=page]:text-violet">{t(key)}</Link>
                  </li>
                ))}
              </ul>
              <SocialLinks className="wrap flex flex-wrap gap-x-6 pb-10 pt-4" />
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}
