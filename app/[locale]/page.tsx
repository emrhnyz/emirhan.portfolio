import type { Locale } from "@/lib/i18n/types";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Experience } from "@/components/sections/experience";
import { Contact } from "@/components/sections/contact";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <>
      <Hero locale={locale as Locale} />
      <About locale={locale as Locale} />
      <Skills locale={locale as Locale} />
      <FeaturedProjects locale={locale as Locale} />
      <Experience locale={locale as Locale} />
      <Contact locale={locale as Locale} />
    </>
  );
}
