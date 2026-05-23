"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/lib/LanguageContext";
import { weeklyHours, isOpenNow } from "@/lib/hours";

export default function LocationHours() {
  const { t } = useLang();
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
    <section id="location" className="py-16 px-4 bg-white" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-stone-800 mb-3">
            {t("location_heading")}
          </h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl overflow-hidden shadow-md border border-stone-200 h-80 lg:h-96"
          >
            <iframe
              src="https://maps.google.com/maps?q=Rruga%20Bardhok%20Biba%2C%20Tiran%C3%AB%201001%2C%20Albania&output=embed"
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
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold ${
                    open
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      open ? "bg-emerald-500 animate-pulse" : "bg-red-400"
                    }`}
                  />
                  {open ? t("open_now") : t("closed_now")}
                </span>
              </div>
            )}

            {/* Address */}
            <div>
              <p className="text-xs font-semibold text-stone-400 uppercase tracking-widest mb-1">
                {t("address_label")}
              </p>
              <p className="text-stone-700 font-medium text-lg">
                {t("address_value")}
              </p>
            </div>

            {/* Hours table */}
            <div>
              <p className="text-xs font-semibold text-stone-400 uppercase tracking-widest mb-3">
                {t("hours_heading")}
              </p>
              <div className="divide-y divide-stone-100 rounded-xl overflow-hidden border border-stone-100">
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
                        isToday ? "bg-amber-50 font-semibold" : "bg-white"
                      }`}
                    >
                      <span
                        className={`${
                          isToday ? "text-amber-800" : "text-stone-600"
                        }`}
                      >
                        {t(dayKey)}
                        {isToday && (
                          <span className="ml-2 text-xs text-amber-600">←</span>
                        )}
                      </span>
                      <span
                        className={`${
                          hours.open
                            ? isToday
                              ? "text-amber-900"
                              : "text-stone-800"
                            : "text-stone-400 italic"
                        }`}
                      >
                        {hours.open
                          ? `${hours.open} – ${hours.close}`
                          : t("closed")}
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
