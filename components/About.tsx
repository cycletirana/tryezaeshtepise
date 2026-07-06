"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/lib/LanguageContext";

export default function About() {
  const { lang, t } = useLang();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const facts = {
    sq: [
      ["08:00", "Gatimi nis çdo mëngjes"],
      ["100%", "Përbërës të freskët"],
      ["1", "Tryezë — e jotja"],
    ],
    en: [
      ["08:00", "Cooking starts every morning"],
      ["100%", "Fresh ingredients"],
      ["1", "Table — yours"],
    ],
  }[lang];

  return (
    <section className="bg-flour py-16 sm:py-20 px-4" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-3xl mx-auto text-center"
      >
        <p className="text-qilim text-xs font-bold tracking-[0.25em] uppercase mb-4">
          {t("about_heading")}
        </p>
        <h2 className="font-display text-3xl sm:text-4xl text-pot mb-6 leading-snug">
          {lang === "sq"
            ? "Si në shtëpinë tuaj, në zemër të Tiranës"
            : "Like your own home, in the heart of Tirana"}
        </h2>
        <p className="text-pot-soft text-lg leading-relaxed">{t("about_text")}</p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4">
          {facts.map(([value, label], i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.25 + i * 0.12 }}
              className="border-t-2 border-clay pt-4"
            >
              <div className="font-display text-2xl text-qilim">{value}</div>
              <div className="text-sm text-pot-soft mt-1 font-bold">{label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
