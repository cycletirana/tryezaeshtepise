"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/lib/LanguageContext";
import { weeklyHours, isOpenNow } from "@/lib/hours";

export default function LocationHours() {
  const { lang, t } = useLang();
  const [open, setOpen] = useState<boolean | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    setOpen(isOpenNow());
    const id = setInterval(() => setOpen(isOpenNow()), 60_000);
    return () => clearInterval(id);
  }, []);

  const dayKeys = [
    "day_sunday",
    "day_monday",
    "day_tuesday",
    "day_wednesday",
    "day_thursday",
    "day_friday",
    "day_saturday",
  ] as const;

  const displayOrder = [1, 2, 3, 4, 5, 6, 0];

  return (
    <section
      id="location"
      className="py-16 sm:py-24 px-4 bg-flour scroll-mt-16 overflow-x-clip"
      ref={ref}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-qilim text-xs font-bold tracking-[0.25em] uppercase mb-4">
            {lang === "sq" ? "Na gjeni" : "Find us"}
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-pot">
            {t("location_heading")}
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl overflow-hidden shadow-[0_18px_44px_-18px_rgba(38,32,26,0.35)] border-[6px] border-white h-80 lg:h-[26rem]"
          >
            <iframe
              src="https://maps.google.com/maps?q=41.3319413,19.8186344&z=17&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Restaurant location"
            />
          </motion.div>

          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            {/* Open/Closed badge */}
            {open !== null && (
              <span
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold ${
                  open ? "bg-oregano/15 text-oregano" : "bg-qilim/10 text-qilim"
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    open ? "bg-oregano animate-pulse" : "bg-qilim"
                  }`}
                />
                {open ? t("open_now") : t("closed_now")}
              </span>
            )}

            {/* Address */}
            <div>
              <p className="text-xs font-bold text-pot-soft/70 uppercase tracking-widest mb-1">
                {t("address_label")}
              </p>
              <p className="text-pot font-bold text-lg">{t("address_value")}</p>
            </div>

            {/* Hours table */}
            <div>
              <p className="text-xs font-bold text-pot-soft/70 uppercase tracking-widest mb-3">
                {t("hours_heading")}
              </p>
              <div className="divide-y divide-clay/70 rounded-2xl overflow-hidden border border-clay bg-white/60">
                {displayOrder.map((dayIndex, i) => {
                  const hours = weeklyHours[dayIndex];
                  const dayKey = dayKeys[dayIndex];
                  const isToday =
                    new Date(
                      new Date().toLocaleString("en-US", {
                        timeZone: "Europe/Tirane",
                      })
                    ).getDay() === dayIndex;

                  return (
                    <motion.div
                      key={dayIndex}
                      initial={{ opacity: 0, x: 20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                      transition={{ duration: 0.4, delay: 0.3 + i * 0.05 }}
                      className={`flex justify-between items-center px-4 py-2.5 text-sm ${
                        isToday ? "bg-qilim/[0.07] font-bold" : ""
                      }`}
                    >
                      <span className={isToday ? "text-qilim" : "text-pot-soft"}>
                        {isToday && (
                          <span
                            className="inline-block w-1.5 h-1.5 rotate-45 bg-qilim mr-2 align-middle"
                            aria-hidden="true"
                          />
                        )}
                        {t(dayKey)}
                      </span>
                      <span
                        className={
                          hours.open
                            ? isToday
                              ? "text-pot"
                              : "text-pot"
                            : "text-pot-soft/60 italic"
                        }
                      >
                        {hours.open ? `${hours.open} – ${hours.close}` : t("closed")}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
