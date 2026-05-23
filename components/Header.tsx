"use client";

import { useState } from "react";
import { useLang } from "@/lib/LanguageContext";

export default function Header() {
  const { lang, setLang, t } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { key: "nav_home" as const, href: "#home" },
    { key: "nav_menu" as const, href: "#menu" },
    { key: "nav_location" as const, href: "#location" },
    { key: "nav_reviews" as const, href: "#reviews" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-stone-900/95 backdrop-blur-sm shadow-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#home" className="flex flex-col leading-tight">
          <span className="font-serif text-lg font-bold text-amber-100 tracking-wide">
            Tryeza e Shtëpisë
          </span>
          <span className="text-xs text-amber-400 tracking-widest uppercase">
            Tiranë, Shqipëri
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map(({ key, href }) => (
            <a
              key={key}
              href={href}
              className="text-sm text-stone-300 hover:text-amber-300 transition-colors font-medium tracking-wide"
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
            className="text-amber-100 p-1"
            aria-label="Toggle menu"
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
      {menuOpen && (
        <nav className="md:hidden bg-stone-800 border-t border-stone-700 px-4 py-3 flex flex-col gap-3">
          {navLinks.map(({ key, href }) => (
            <a
              key={key}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="text-stone-200 hover:text-amber-300 font-medium py-1 transition-colors"
            >
              {t(key)}
            </a>
          ))}
        </nav>
      )}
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
    <div className="flex items-center rounded-full overflow-hidden border border-stone-600 text-xs font-semibold">
      <button
        onClick={() => setLang("sq")}
        className={`px-2.5 py-1 transition-colors ${
          lang === "sq"
            ? "bg-amber-500 text-stone-900"
            : "text-stone-400 hover:text-amber-300"
        }`}
      >
        SQ
      </button>
      <button
        onClick={() => setLang("en")}
        className={`px-2.5 py-1 transition-colors ${
          lang === "en"
            ? "bg-amber-500 text-stone-900"
            : "text-stone-400 hover:text-amber-300"
        }`}
      >
        EN
      </button>
    </div>
  );
}
