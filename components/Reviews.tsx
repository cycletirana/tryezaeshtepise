"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/lib/LanguageContext";

interface Review {
  author: string;
  text: string;
  rating: { food?: number; service?: number; atmosphere?: number };
  note?: string;
}

const reviews: Review[] = [
  {
    author: "Anonymous",
    text: "Lovely people, great food with quality ingredients. The restaurant is small and intimate with a big, friendly community atmosphere. They are kind, generous, and make delicious food. Thank you for your hospitality, faleminderit!",
    rating: { food: 5, service: 5, atmosphere: 5 },
  },
  {
    author: "Sara Zefi",
    text: "I had the best traditional food and the staff was lovely.",
    rating: {},
    note: "Dine in",
  },
  {
    author: "Klea Toshkesi",
    text: "A fantastic spot for authentic traditional food. The dishes are flavorful, fresh, and clearly made with care, capturing true local taste. The atmosphere is warm and inviting, and the staff are friendly and attentive. Great portions and fair prices.",
    rating: {},
  },
];

function Stars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  const { lang, t } = useLang();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const ratingLabels = {
    sq: { food: "Ushqimi", service: "Shërbimi", atmosphere: "Atmosfera" },
    en: { food: "Food", service: "Service", atmosphere: "Atmosphere" },
  };
  const labels = ratingLabels[lang];

  return (
    <section id="reviews" className="py-16 px-4 bg-amber-50" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-stone-800 mb-3">
            {t("reviews_heading")}
          </h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.55, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4, boxShadow: "0 12px 32px -8px rgba(0,0,0,0.12)" }}
              className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6 flex flex-col gap-4"
            >
              <Stars count={5} />

              <blockquote className="text-stone-600 text-sm leading-relaxed flex-1 italic">
                &ldquo;{review.text}&rdquo;
              </blockquote>

              {(review.rating.food !== undefined || review.rating.service !== undefined || review.rating.atmosphere !== undefined) && (
                <div className="flex flex-col gap-1">
                  {review.rating.food !== undefined && (
                    <div className="flex items-center gap-1.5 text-xs text-stone-500">
                      <span>{labels.food}:</span><Stars count={review.rating.food} />
                    </div>
                  )}
                  {review.rating.service !== undefined && (
                    <div className="flex items-center gap-1.5 text-xs text-stone-500">
                      <span>{labels.service}:</span><Stars count={review.rating.service} />
                    </div>
                  )}
                  {review.rating.atmosphere !== undefined && (
                    <div className="flex items-center gap-1.5 text-xs text-stone-500">
                      <span>{labels.atmosphere}:</span><Stars count={review.rating.atmosphere} />
                    </div>
                  )}
                </div>
              )}

              <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                <div className="font-semibold text-stone-800 text-sm">— {review.author}</div>
                {review.note && (
                  <span className="text-xs text-stone-400 bg-stone-100 px-2 py-0.5 rounded-full">
                    {review.note}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
