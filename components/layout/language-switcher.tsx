"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n/types";
import { locales } from "@/lib/i18n/types";

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();

  const switchTo = (newLocale: Locale) => {
    const segments = pathname.split("/");
    segments[1] = newLocale;
    return segments.join("/") || `/${newLocale}`;
  };

  return (
    <div className="flex items-center rounded-xl bg-white/5 border border-white/10 p-1">
      {locales.map((l) => (
        <Link
          key={l}
          href={switchTo(l)}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
            locale === l
              ? "bg-emerald-500 text-black"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}
