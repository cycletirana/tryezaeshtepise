"use client";

import { useState } from "react";
import { dishPhotos } from "@/lib/dishPhotos";

interface DishImageProps {
  slug: string;
  name: string;
  className?: string;
}

export default function DishImage({ slug, name, className = "" }: DishImageProps) {
  const [failed, setFailed] = useState(false);
  const photoUrl = dishPhotos[slug];

  if (!photoUrl || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#5A1E30] via-[#3D1220] to-[#2A0C18] ${className}`}
        aria-label={name}
      >
        <span className="text-center px-4 py-3 text-xs font-semibold text-amber-300 leading-snug max-w-[90%]">
          {name}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photoUrl}
        alt={name}
        className="w-full h-full object-cover"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
