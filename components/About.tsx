"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/lib/LanguageContext";

export default function About() {
  const { lang, t } = useLang();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const stats = {
    sq: ["Çdo ditë i freskët", "Me shumë dashuri", "Zemra e qytetit"],
    en: ["Fresh daily", "Made with love", "Heart of the city"],
  };

  return (
    <section className="bg-amber-50 py-16 px-4" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-3xl mx-auto text-center"
      >
        <div className="flex justify-center mb-4">
          <span className="text-3xl">🏡</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-800 mb-6">
          {t("about_heading")}
        </h2>
        <p className="text-stone-600 text-lg leading-relaxed">
          {t("about_text")}
        </p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex justify-center gap-8 flex-wrap"
        >
          {[
            { value: "100%", label: stats[lang][0] },
            { value: "♥", label: stats[lang][1] },
            { value: "Tiranë", label: stats[lang][2] },
          ].map(({ value, label }, i) => (
            <motion.div
              key={value}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="text-center"
            >
              <div className="font-serif text-2xl font-bold text-amber-700">{value}</div>
              <div className="text-xs text-stone-500 mt-1 tracking-wide">{label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
