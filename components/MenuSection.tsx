"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/lib/LanguageContext";
import { menuCategories, MenuItem } from "@/lib/menu";
import MenuItemCard, { cardVariants } from "./MenuItemCard";
import DishModal from "./DishModal";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

function CategorySection({
  category,
  onItemClick,
}: {
  category: (typeof menuCategories)[number];
  onItemClick: (item: MenuItem) => void;
}) {
  const { lang } = useLang();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} id={`menu-${category.slug}`} className="scroll-mt-28">
      {/* Course heading */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center gap-4 mb-10"
      >
        <span className="w-2.5 h-2.5 rotate-45 bg-qilim shrink-0" aria-hidden="true" />
        <h3 className="font-display text-2xl sm:text-3xl text-pot whitespace-nowrap">
          {category.name[lang]}
        </h3>
        <div className="flex-1 h-px bg-clay-dark/60" />
      </motion.div>

      {/* Plates */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10"
      >
        {category.items.map((item) => (
          <motion.div key={item.slug} variants={cardVariants}>
            <MenuItemCard item={item} onClick={onItemClick} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default function MenuSection() {
  const { lang, t } = useLang();
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true });

  return (
    <>
      <section id="menu" className="linen py-16 sm:py-24 px-4 scroll-mt-16 overflow-x-clip">
        <div className="max-w-6xl mx-auto">
          {/* Heading */}
          <motion.div
            ref={headingRef}
            initial={{ opacity: 0, y: 30 }}
            animate={headingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-10"
          >
            <p className="text-qilim text-xs font-bold tracking-[0.25em] uppercase mb-4">
              {lang === "sq" ? "Sofra e ditës" : "Today's table"}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-pot">
              {t("menu_heading")}
            </h2>
          </motion.div>

          {/* Course shortcuts */}
          <motion.nav
            initial={{ opacity: 0 }}
            animate={headingInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-2 mb-14"
            aria-label={t("menu_heading")}
          >
            {menuCategories.map((category) => (
              <a
                key={category.slug}
                href={`#menu-${category.slug}`}
                className="px-4 py-1.5 rounded-full border border-clay-dark/70 bg-flour text-sm font-bold text-pot-soft hover:border-qilim hover:text-qilim transition-colors"
              >
                {category.name[lang]}
              </a>
            ))}
          </motion.nav>

          {/* Courses */}
          <div className="space-y-20">
            {menuCategories.map((category) => (
              <CategorySection
                key={category.slug}
                category={category}
                onItemClick={setSelectedItem}
              />
            ))}
          </div>
        </div>
      </section>

      <DishModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  );
}
