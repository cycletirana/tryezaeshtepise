"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLang } from "@/lib/LanguageContext";
import { heroPhoto } from "@/lib/dishPhotos";

const heroVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const lineVariant = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export default function Hero() {
  const { t } = useLang();
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="home" className="relative min-h-[88vh] flex flex-col">
      {/* Background */}
      {!imgFailed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={heroPhoto}
          alt="Tryeza e Shtëpisë restaurant"
          className="absolute inset-0 w-full h-full object-cover"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-stone-900 via-amber-950 to-stone-800" />
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-stone-900/55 via-stone-900/35 to-stone-900/80" />

      {/* Content */}
      <motion.div
        variants={heroVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center justify-center flex-1 text-center px-4 py-24"
      >
        <motion.p
          variants={lineVariant}
          className="text-amber-400 text-sm font-semibold tracking-[0.2em] uppercase mb-4"
        >
          Tiranë, Shqipëri
        </motion.p>

        <motion.h1
          variants={lineVariant}
          className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4 drop-shadow-lg"
        >
          Tryeza e Shtëpisë
        </motion.h1>

        <motion.p
          variants={lineVariant}
          className="font-serif italic text-xl sm:text-2xl text-amber-200 mb-8 drop-shadow"
        >
          {t("hero_tagline")}
        </motion.p>

        <motion.a
          variants={lineVariant}
          href="#menu"
          whileHover={{ scale: 1.05, boxShadow: "0 8px 30px rgba(245,158,11,0.4)" }}
          whileTap={{ scale: 0.97 }}
          className="inline-block bg-amber-500 hover:bg-amber-400 text-stone-900 font-bold px-8 py-3 rounded-full text-base tracking-wide transition-colors shadow-lg"
        >
          {t("hero_cta")}
        </motion.a>
      </motion.div>

      {/* Scroll chevron */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="relative z-10 flex justify-center pb-8"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        >
          <svg className="w-6 h-6 text-amber-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
