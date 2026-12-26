import type { Metadata } from "next";
import { locales, type Locale } from "@/lib/i18n/types";
import { uiText } from "@/lib/i18n/translations";
import { pageMetadata } from "@/lib/seo";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { ProjectFeature } from "@/components/project-feature";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) return {};
  const l = locale as Locale;

  return pageMetadata({
    locale: l,
    path: "/projects",
    title: `${uiText("projects", "title", l)} | ${profile.name}`,
    description: uiText("seo", "projects", l),
  });
}

export default async function ProjectsPage({ params }: { params: Params }) {
  const { locale } = await params;
  const l = locale as Locale;

  return (
    <>
      <div className="bg-blue text-white">
        <div className="wrap pt-36 lg:pt-44 pb-14 lg:pb-20">
          <h1 className="text-[clamp(2.25rem,5vw,4rem)]">{uiText("projects", "title", l)}</h1>
        </div>
      </div>
      <div className="on-light wrap py-14 lg:py-20">
        {projects.map((project) => (
          <ProjectFeature key={project.slug} project={project} locale={l} as="h2" />
        ))}
      </div>
    </>
  );
}
