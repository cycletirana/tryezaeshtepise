"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLang } from "@/lib/LanguageContext";
import { heroPhoto } from "@/lib/dishPhotos";
import { weeklyHours, isOpenNow } from "@/lib/hours";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const heroVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13 } },
};

const lineVariant = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

function todayClose(): string | null {
  const tiranTime = new Date(
    new Date().toLocaleString("en-US", { timeZone: "Europe/Tirane" })
  );
  return weeklyHours[tiranTime.getDay()].close;
}

/* Rotating inscription around the plate rim */
function PlateInscription({ text }: { text: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className="absolute inset-0 w-full h-full spin-slow select-none"
      aria-hidden="true"
    >
      <defs>
        <path
          id="plate-rim"
          d="M 100,100 m -93,0 a 93,93 0 1,1 186,0 a 93,93 0 1,1 -186,0"
        />
      </defs>
      <text
        fill="var(--color-qilim)"
        fontSize="10.5"
        fontWeight="700"
        letterSpacing="3.5"
        style={{ fontFamily: "var(--font-karla)" }}
      >
        {/* textLength = circle circumference (2π × 93) so the inscription
            always closes the ring exactly, in any language */}
        <textPath href="#plate-rim" textLength="584" lengthAdjust="spacing">
          {text}
        </textPath>
      </text>
    </svg>
  );
}

export default function Hero() {
  const { lang, t } = useLang();
  const [imgFailed, setImgFailed] = useState(false);
  const [status, setStatus] = useState<{
    open: boolean;
    close: string | null;
  } | null>(null);

  useEffect(() => {
    const update = () => setStatus({ open: isOpenNow(), close: todayClose() });
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  const inscription = {
    sq: "GJELLË SHTËPIE · ÇDO DITË · GJELLË SHTËPIE · ÇDO DITË · ",
    en: "HOME COOKING · EVERY DAY · HOME COOKING · EVERY DAY · ",
  }[lang];

  const statusLine = status
    ? status.open && status.close
      ? { sq: `Hapur tani · deri në ${status.close}`, en: `Open now · until ${status.close}` }[lang]
      : { sq: "Mbyllur tani · Hën–Sht nga 08:00", en: "Closed now · Mon–Sat from 08:00" }[lang]
    : null;

  return (
    <section id="home" className="linen overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-24 grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-8 items-center">
        {/* Left: words */}
        <motion.div
          variants={heroVariants}
          initial="hidden"
          animate="visible"
          className="text-center lg:text-left"
        >
          <motion.p
            variants={lineVariant}
            className="inline-flex items-center gap-2 text-qilim text-xs font-bold tracking-[0.25em] uppercase mb-5"
          >
            <span className="w-2 h-2 rotate-45 bg-qilim inline-block" aria-hidden="true" />
            Tiranë, Shqipëri
          </motion.p>

          <motion.h1
            variants={lineVariant}
            className="font-display text-5xl sm:text-6xl lg:text-[4.4rem] text-pot leading-[1.05] mb-6"
          >
            Tryeza e<br />
            Shtëpisë
          </motion.h1>

          <motion.p
            variants={lineVariant}
            className="text-pot-soft text-lg sm:text-xl mb-8 max-w-md mx-auto lg:mx-0"
          >
            {t("hero_tagline")}
          </motion.p>

          <motion.div
            variants={lineVariant}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4"
          >
            <motion.a
              href="#menu"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-block bg-qilim hover:bg-qilim-dark text-white font-bold px-8 py-3.5 rounded-full text-base tracking-wide transition-colors shadow-[0_10px_28px_-10px_rgba(181,48,31,0.55)]"
            >
              {t("hero_cta")}
            </motion.a>
            <a
              href="#location"
              className="font-bold text-pot underline decoration-clay-dark decoration-2 underline-offset-4 hover:decoration-qilim transition-colors"
            >
              {t("nav_location")}
            </a>
          </motion.div>

          {statusLine && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="mt-7 text-sm font-bold"
              style={{
                color: status?.open
                  ? "var(--color-oregano)"
                  : "var(--color-pot-soft)",
              }}
            >
              {statusLine}
            </motion.p>
          )}
        </motion.div>

        {/* Right: the plate */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
          className="relative mx-auto w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[470px]"
        >
          {/* Placemat */}
          <div
            className="absolute -inset-4 translate-x-5 translate-y-4 rounded-full bg-clay/50"
            aria-hidden="true"
          />

          <div className="relative aspect-square">
            <PlateInscription text={inscription} />

            {/* Plate + photo */}
            <div className="absolute inset-[11%] rounded-full overflow-hidden ring-8 ring-white shadow-[0_24px_60px_-18px_rgba(38,32,26,0.45)]">
              {!imgFailed && heroPhoto ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={heroPhoto}
                  alt="Tryeza e Shtëpisë — gjellë tradicionale"
                  className="w-full h-full object-cover"
                  onError={() => setImgFailed(true)}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-clay via-linen to-clay-dark flex items-center justify-center">
                  <span className="font-display text-2xl text-pot">Mirë se vini!</span>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
