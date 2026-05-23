"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MenuItem, MenuItemPrice } from "@/lib/menu";
import { useLang } from "@/lib/LanguageContext";
import DishImage from "./DishImage";

function formatPrice(price: MenuItemPrice): string {
  return `${price} Lek`;
}

interface DishModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export default function DishModal({ item, onClose }: DishModalProps) {
  const { lang, t } = useLang();

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (item) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [item]);

  return (
    <AnimatePresence>
      {item && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal card */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              key="modal"
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 24 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-3xl overflow-hidden max-w-md w-full shadow-2xl pointer-events-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Photo */}
              <div className="relative">
                <DishImage
                  slug={item.slug}
                  name={item.name[lang]}
                  className="h-64 sm:h-72 w-full"
                />
                {/* Close button */}
                <button
                  onClick={onClose}
                  className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors backdrop-blur-sm"
                  aria-label="Close"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Info */}
              <div className="p-6">
                <h3 className="font-serif text-xl font-bold text-stone-800 leading-snug mb-2">
                  {item.name[lang]}
                </h3>

                {item.description ? (
                  <p className="text-stone-500 text-sm leading-relaxed mb-5">
                    {item.description[lang]}
                  </p>
                ) : (
                  <div className="mb-5" />
                )}

                <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                  <span className="text-xs font-semibold uppercase tracking-widest text-stone-400">
                    {t("menu_price_suffix")}
                  </span>
                  <span className="font-serif text-2xl font-bold text-amber-700">
                    {formatPrice(item.price)}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
