"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Lcd } from "@/components/lcd";
import { defaultLocale, locales, type Locale } from "@/lib/i18n/types";
import { uiText } from "@/lib/i18n/translations";

export default function NotFound() {
  const { locale } = useParams<{ locale: string }>();
  const l = locales.includes(locale as Locale) ? (locale as Locale) : defaultLocale;

  return (
    <div className="bg-blue text-white">
      <div className="wrap min-h-[80svh] pt-32 pb-20 flex flex-col justify-center items-start">
        <h1 className="sr-only">{uiText("notFound", "title", l)}</h1>
        <Lcd lines={[uiText("notFound", "lcd", l), ""]} className="w-full max-w-3xl" />
        <p className="mt-8 text-xl">{uiText("notFound", "body", l)}</p>
        <Link
          href={`/${l}`}
          className="mt-6 bg-yellow text-navy px-6 h-12 inline-flex items-center font-bold hover:bg-white"
        >
          {uiText("nav", "home", l)}
        </Link>
      </div>
    </div>
  );
}
