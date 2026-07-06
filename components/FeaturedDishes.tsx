"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/lib/LanguageContext";
import { menuCategories, MenuItem } from "@/lib/menu";
import DishImage from "./DishImage";
import DishModal from "./DishModal";

/* The house signatures: the dishes this kitchen is known for.
   Edit the slugs to change which dishes are featured. */
const FEATURED_SLUGS = [
  "qofte-shtepie",
  "tave-dheu-me-mish",
  "fergese-me-gjize-veze",
];

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function FeaturedDishes() {
  const { lang, t } = useLang();
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const allItems = menuCategories.flatMap((cat) => cat.items);
  const featured = FEATURED_SLUGS.map((slug) =>
    allItems.find((item) => item.slug === slug)
  ).filter((item): item is MenuItem => item !== undefined);

  if (featured.length === 0) return null;

  const copy = {
    sq: {
      eyebrow: "Krenaria e kuzhinës",
      heading: "Specialitetet e Shtëpisë",
      sub: "Tri gjellët që na kanë bërë të njohur — gatuar çdo mëngjes, ashtu siç i gatuante gjyshja.",
      badge: "E preferuara e shtëpisë",
    },
    en: {
      eyebrow: "Pride of the kitchen",
      heading: "House Specialties",
      sub: "The three dishes we're known for — cooked every morning, the way grandmother made them.",
      badge: "House favorite",
    },
  }[lang];

  return (
    <>
      <section ref={ref} className="relative bg-pot py-20 sm:py-28 px-4 overflow-hidden">
        {/* Faint plate ring in the backdrop */}
        <div
          className="absolute -right-40 -top-40 w-[34rem] h-[34rem] rounded-full border-[3rem] border-flour/[0.03]"
          aria-hidden="true"
        />
        <div
          className="absolute -left-52 -bottom-52 w-[30rem] h-[30rem] rounded-full border-[3rem] border-qilim/10"
          aria-hidden="true"
        />

        <div className="relative max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="text-center mb-16"
          >
            <p className="text-copper text-xs font-bold tracking-[0.25em] uppercase mb-4">
              {copy.eyebrow}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-flour mb-4">
              {copy.heading}
            </h2>
            <p className="text-clay-dark text-lg max-w-xl mx-auto">{copy.sub}</p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-10 sm:gap-6 lg:gap-10">
            {featured.map((item, i) => (
              <motion.button
                key={item.slug}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.15, ease: EASE }}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedItem(item)}
                className="group flex flex-col items-center text-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-4 focus-visible:ring-offset-pot rounded-3xl py-2"
                aria-label={item.name[lang]}
              >
                <div className="relative w-full max-w-[240px]">
                  <DishImage
                    slug={item.slug}
                    name={item.name[lang]}
                    className="aspect-square w-full rounded-full ring-[7px] ring-flour/95 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] transition-transform duration-500 group-hover:rotate-2"
                  />
                  {i === 0 && (
                    <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-copper text-pot text-[11px] font-bold px-3 py-1 rounded-full shadow-md whitespace-nowrap uppercase tracking-wider">
                      {copy.badge}
                    </span>
                  )}
                  <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-qilim text-white text-sm font-bold px-4 py-1.5 rounded-full shadow-lg whitespace-nowrap">
                    {item.price} {t("menu_price_suffix")}
                  </span>
                </div>

                <h3 className="mt-7 font-display text-xl sm:text-2xl text-flour group-hover:text-copper transition-colors">
                  {item.name[lang]}
                </h3>
                {item.description && (
                  <p className="text-sm text-clay-dark mt-2 leading-relaxed max-w-[16rem]">
                    {item.description[lang]}
                  </p>
                )}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <DishModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  );
}
