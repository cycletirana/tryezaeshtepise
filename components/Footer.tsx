"use client";

import { useLang } from "@/lib/LanguageContext";

export default function Footer() {
  const { lang, t } = useLang();

  const closedLabel = { sq: "E Diel: Mbyllur", en: "Sunday: Closed" };
  const madeWith = { sq: "Bërë me ♥ në Tiranë", en: "Made with ♥ in Tirana" };

  return (
    <footer className="bg-pot text-clay">
      <div className="kilim-band" aria-hidden="true" />
      <div className="max-w-5xl mx-auto py-12 px-4">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <h3 className="font-display text-xl text-flour mb-2">
              Tryeza e Shtëpisë
            </h3>
            <p className="text-sm text-clay-dark">{t("footer_tagline")}</p>
          </div>

          {/* Address */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-clay-dark mb-2">
              {t("address_label")}
            </p>
            <p className="text-sm text-clay leading-relaxed">
              {t("address_value")}
            </p>
          </div>

          {/* Hours */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-clay-dark mb-2">
              {t("hours_heading")}
            </p>
            <p className="text-sm text-clay">{t("footer_hours_summary")}</p>
            <p className="text-sm text-clay-dark mt-1">{closedLabel[lang]}</p>
          </div>
        </div>

        {/* Divider & copyright */}
        <div className="border-t border-pot-soft/40 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-clay-dark">{t("footer_copyright")}</p>
          <p className="text-xs text-clay-dark">{madeWith[lang]}</p>
        </div>
      </div>
    </footer>
  );
}
