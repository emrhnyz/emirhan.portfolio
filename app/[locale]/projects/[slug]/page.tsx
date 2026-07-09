import { notFound } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n/types";
import { projects, getProjectBySlug } from "@/content/projects";
import { ProjectDetail } from "@/components/projects/project-detail";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    projects.map((project) => ({
      locale,
      slug: project.slug,
    })),
  );
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  return <ProjectDetail project={project} locale={locale as Locale} />;
}
