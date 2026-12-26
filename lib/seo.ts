import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n/types";
import { locales, defaultLocale } from "@/lib/i18n/types";
import { profile } from "@/content/profile";

export const siteUrl = "https://www.emirhanyildiz.com";

type PageMetadataInput = {
  locale: Locale;
  /** Path after the locale, e.g. "/projects". Empty for the home page. */
  path?: string;
  title: string;
  description: string;
  image?: string;
};

export function pageMetadata({
  locale,
  path = "",
  title,
  description,
  image = `/og/${locale}.jpg`,
}: PageMetadataInput): Metadata {
  const url = `/${locale}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
        "x-default": `/${defaultLocale}${path}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: profile.name,
      locale: locale === "tr" ? "tr_TR" : "en_US",
      url,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
