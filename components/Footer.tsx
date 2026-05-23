"use client";

import { useLang } from "@/lib/LanguageContext";

export default function Footer() {
  const { lang, t } = useLang();

  const closedLabel = { sq: "E Diel: Mbyllur", en: "Sunday: Closed" };
  const madeWith = { sq: "Bërë me ♥ në Tiranë", en: "Made with ♥ in Tirana" };

  return (
    <footer className="bg-stone-900 text-stone-400 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-xl font-bold text-amber-100 mb-2">
              Tryeza e Shtëpisë
            </h3>
            <p className="text-sm italic text-amber-400 mb-3">
              {t("footer_tagline")}
            </p>
          </div>

          {/* Address */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-500 mb-2">
              {t("address_label")}
            </p>
            <p className="text-sm text-stone-300 leading-relaxed">
              {t("address_value")}
            </p>
          </div>

          {/* Hours */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-500 mb-2">
              {t("hours_heading")}
            </p>
            <p className="text-sm text-stone-300">{t("footer_hours_summary")}</p>
            <p className="text-sm text-stone-500 mt-1">{closedLabel[lang]}</p>
          </div>
        </div>

        {/* Divider & copyright */}
        <div className="border-t border-stone-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-stone-600">{t("footer_copyright")}</p>
          <p className="text-xs text-stone-700">{madeWith[lang]}</p>
        </div>
      </div>
    </footer>
  );
}
