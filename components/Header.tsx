"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "@/lib/LanguageContext";
import { isOpenNow } from "@/lib/hours";

export default function Header() {
  const { lang, setLang, t } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(isOpenNow());
    const id = setInterval(() => setOpen(isOpenNow()), 60_000);
    return () => clearInterval(id);
  }, []);

  const navLinks = [
    { key: "nav_menu" as const, href: "#menu" },
    { key: "nav_location" as const, href: "#location" },
    { key: "nav_reviews" as const, href: "#reviews" },
  ];

  return (
    <header className="sticky top-0 z-50">
      <div className="kilim-band" aria-hidden="true" />
      <div
        className={`bg-flour/95 backdrop-blur-sm transition-shadow duration-300 ${
          scrolled ? "shadow-[0_2px_18px_rgba(38,32,26,0.12)]" : ""
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          {/* Wordmark */}
          <a href="#home" className="flex items-baseline gap-2 leading-tight">
            <span className="font-display text-lg sm:text-xl text-pot">
              Tryeza e Shtëpisë
            </span>
            {open !== null && (
              <span
                className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider"
                style={{
                  color: open ? "var(--color-oregano)" : "var(--color-qilim)",
                }}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    open ? "bg-oregano animate-pulse" : "bg-qilim"
                  }`}
                />
                {open ? t("open_now") : t("closed_now")}
              </span>
            )}
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map(({ key, href }) => (
              <a
                key={key}
                href={href}
                className="text-sm font-bold text-pot-soft hover:text-qilim transition-colors tracking-wide"
              >
                {t(key)}
              </a>
            ))}
            <LangToggle lang={lang} setLang={setLang} />
          </nav>

          {/* Mobile: lang toggle + hamburger */}
          <div className="flex md:hidden items-center gap-3">
            <LangToggle lang={lang} setLang={setLang} />
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-pot p-1"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {menuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile nav drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden overflow-hidden border-t border-clay bg-flour"
            >
              <div className="px-4 py-3 flex flex-col gap-1">
                {navLinks.map(({ key, href }) => (
                  <a
                    key={key}
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className="text-pot font-bold py-2 hover:text-qilim transition-colors"
                  >
                    {t(key)}
                  </a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

function LangToggle({
  lang,
  setLang,
}: {
  lang: string;
  setLang: (l: "sq" | "en") => void;
}) {
  return (
    <div className="flex items-center rounded-full overflow-hidden border border-clay-dark text-xs font-bold">
      {(["sq", "en"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`px-2.5 py-1 transition-colors uppercase ${
            lang === l
              ? "bg-qilim text-white"
              : "text-pot-soft hover:text-qilim"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
