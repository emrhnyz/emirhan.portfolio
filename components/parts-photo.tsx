"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProjectPart } from "@/content/projects/types";
import { t, type Locale } from "@/lib/i18n/types";

type PartsPhotoProps = {
  src: string;
  alt: string;
  title: string;
  parts: ProjectPart[];
  locale: Locale;
};

/** The project photo with numbered parts; the list and the photo point at each other. */
export function PartsPhoto({ src, alt, title, parts, locale }: PartsPhotoProps) {
  const [active, setActive] = useState<number | null>(null);
  const onPhoto = parts.filter((part) => part.at);

  return (
    <div className="grid lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] gap-8 lg:gap-12">
      <div className="relative aspect-[4/3] self-start">
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(max-width: 1024px) 62vw"
          className="object-cover"
        />
        {onPhoto.map((part, i) => (
          <button
            key={part.name}
            type="button"
            aria-label={part.name}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            onClick={() => setActive(i)}
            style={{ left: `${part.at![0]}%`, top: `${part.at![1]}%` }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 size-6 text-xs sm:size-8 sm:text-sm rounded-full font-bold border-2 ${
              active === i
                ? "bg-yellow text-navy border-navy z-10"
                : "bg-blue text-white border-white"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      <div>
        <h2 className="text-2xl mb-3">{title}</h2>
        <ol>
          {parts.map((part) => {
            const n = onPhoto.indexOf(part);
            return (
              <li
                key={part.name}
                onMouseEnter={() => setActive(n >= 0 ? n : null)}
                onMouseLeave={() => setActive(null)}
                className={`grid grid-cols-[1.75rem_1fr] py-3 border-t border-line ${
                  n >= 0 && active === n ? "bg-yellow shadow-[-0.5rem_0_0_var(--color-yellow),0.5rem_0_0_var(--color-yellow)]" : ""
                }`}
              >
                <span className="font-bold text-blue">{n >= 0 ? n + 1 : ""}</span>
                <span>
                  <strong className="font-bold">{part.name}</strong>
                  <span className="block text-[0.95rem] leading-snug text-slate">
                    {t(part.role, locale)}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
