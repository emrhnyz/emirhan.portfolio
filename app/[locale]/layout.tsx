import { notFound } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n/types";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SmoothScroll } from "@/components/providers/smooth-scroll";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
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
    <SmoothScroll>
      <Navbar locale={locale as Locale} />
      <main>{children}</main>
      <Footer locale={locale as Locale} />
    </SmoothScroll>
  );
}
