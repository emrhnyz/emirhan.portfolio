import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { ContactFooter } from "@/components/contact-footer";
import { SiteHeader } from "@/components/site-header";
import { profile } from "@/content/profile";
import { locales, type Locale } from "@/lib/i18n/types";
import { uiText } from "@/lib/i18n/translations";
import { pageMetadata, siteUrl } from "@/lib/seo";

export const viewport: Viewport = {
  themeColor: "#1d3be3",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) return {};
  const l = locale as Locale;

  return {
    metadataBase: new URL(siteUrl),
    ...pageMetadata({
      locale: l,
      title: `${profile.name} | ${uiText("hero", "role", l)}`,
      description: uiText("seo", "home", l),
    }),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  return (
    <html lang={locale}>
      <body className="relative">
        <SiteHeader locale={locale as Locale} />
        <main>{children}</main>
        <ContactFooter locale={locale as Locale} />
      </body>
    </html>
  );
}
