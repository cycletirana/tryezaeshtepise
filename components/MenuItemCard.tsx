"use client";

import { motion } from "framer-motion";
import { MenuItem, MenuItemPrice } from "@/lib/menu";
import { useLang } from "@/lib/LanguageContext";
import DishImage from "./DishImage";

function formatPrice(price: MenuItemPrice, suffix: string): string {
  return `${price} ${suffix}`;
}

interface MenuItemCardProps {
  item: MenuItem;
  onClick: (item: MenuItem) => void;
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

export default function MenuItemCard({ item, onClick }: MenuItemCardProps) {
  const { lang, t } = useLang();
  const name = item.name[lang];

  return (
    <motion.button
      variants={cardVariants}
      whileHover={{ y: -4, boxShadow: "0 12px 32px -8px rgba(0,0,0,0.5)" }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      onClick={() => onClick(item)}
      className="bg-[#3D1220] rounded-2xl shadow-md border border-[#5A1E30] overflow-hidden flex flex-col text-left w-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
      aria-label={name}
    >
      <DishImage slug={item.slug} name={name} className="h-40 w-full" />

      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-stone-100 text-sm leading-snug flex-1 line-clamp-3">
          {name}
        </h3>
        {item.description && (
          <p className="text-xs text-stone-400 mt-1 leading-relaxed line-clamp-2">
            {item.description[lang]}
          </p>
        )}
        <div className="mt-3 pt-3 border-t border-[#5A1E30] flex items-center justify-between">
          <span className="font-bold text-amber-400 text-sm">
            {formatPrice(item.price, t("menu_price_suffix"))}
          </span>
          <span className="text-xs text-stone-500 flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 105 11a6 6 0 0012 0z" />
            </svg>
            {lang === "sq" ? "Shiko" : "View"}
          </span>
        </div>
      </div>
    </motion.button>
  );
}
