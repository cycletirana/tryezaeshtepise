"use client";

import { motion } from "framer-motion";
import { MenuItem } from "@/lib/menu";
import { useLang } from "@/lib/LanguageContext";
import DishImage from "./DishImage";

interface MenuItemCardProps {
  item: MenuItem;
  onClick: (item: MenuItem) => void;
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.92 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: EASE },
  },
};

/* A dish served as a plate: round photo with a ceramic rim,
   name underneath, price on a small red tag. */
export default function MenuItemCard({ item, onClick }: MenuItemCardProps) {
  const { lang, t } = useLang();
  const name = item.name[lang];

  return (
    <motion.button
      whileHover={{ y: -8, rotate: -1.5 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 340, damping: 22 }}
      onClick={() => onClick(item)}
      className="group flex flex-col items-center text-center w-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-qilim focus-visible:ring-offset-4 focus-visible:ring-offset-flour rounded-3xl py-2"
      aria-label={name}
    >
      <div className="relative w-full max-w-[180px]">
        <DishImage
          slug={item.slug}
          name={name}
          className="aspect-square w-full rounded-full ring-[6px] ring-white shadow-[0_14px_30px_-12px_rgba(38,32,26,0.4)] transition-shadow duration-300 group-hover:shadow-[0_22px_44px_-14px_rgba(38,32,26,0.5)]"
        />
        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-qilim text-white text-xs font-bold px-3 py-1 rounded-full shadow-md whitespace-nowrap">
          {item.price} {t("menu_price_suffix")}
        </span>
      </div>

      <h3 className="mt-5 font-bold text-pot text-sm sm:text-[15px] leading-snug px-1 group-hover:text-qilim transition-colors">
        {name}
      </h3>
      {item.description && (
        <p className="text-xs text-pot-soft mt-1 leading-relaxed line-clamp-2 px-2">
          {item.description[lang]}
        </p>
      )}
    </motion.button>
  );
}
