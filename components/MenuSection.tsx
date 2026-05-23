"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/lib/LanguageContext";
import { menuCategories, MenuItem } from "@/lib/menu";
import MenuItemCard, { cardVariants } from "./MenuItemCard";
import DishModal from "./DishModal";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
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
    <div ref={ref}>
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center gap-4 mb-6"
      >
        <h3 className="font-serif text-2xl font-bold text-emerald-800 whitespace-nowrap">
          {category.name[lang]}
        </h3>
        <div className="flex-1 h-px bg-emerald-200" />
      </motion.div>

      {/* Cards grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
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
  const { t } = useLang();
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true });

  return (
    <>
      <section id="menu" className="py-16 px-4 bg-stone-50">
        <div className="max-w-6xl mx-auto">
          {/* Heading */}
          <motion.div
            ref={headingRef}
            initial={{ opacity: 0, y: 30 }}
            animate={headingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-stone-800 mb-3">
              {t("menu_heading")}
            </h2>
            <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full" />
          </motion.div>

          {/* Categories */}
          <div className="space-y-14">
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
