"use client";

import { useLang } from "@/lib/LanguageContext";
import { menuCategories } from "@/lib/menu";

/* Scrolling specials board: every dish and its price, like the
   chalkboard by the door. Pauses on hover. */
export default function Ticker() {
  const { lang } = useLang();

  const entries = menuCategories.flatMap((cat) =>
    cat.items.map((item) => `${item.name[lang]} ${item.price} Lek`)
  );

  const Row = ({ hidden }: { hidden?: boolean }) => (
    <div
      className="flex items-center shrink-0"
      aria-hidden={hidden ? "true" : undefined}
    >
      {entries.map((entry, i) => (
        <span
          key={i}
          className="flex items-center whitespace-nowrap text-flour text-sm font-bold tracking-wider uppercase"
        >
          <span className="px-5">{entry}</span>
          <span
            className="w-1.5 h-1.5 rotate-45 bg-qilim inline-block"
            aria-hidden="true"
          />
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee bg-pot py-3.5 border-y-4 border-qilim">
      <div className="marquee-track">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
