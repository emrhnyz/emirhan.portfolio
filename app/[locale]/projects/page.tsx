import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Locale } from "@/lib/i18n/types";
import { uiText } from "@/lib/i18n/translations";
import { projects } from "@/content/projects";
import { ProjectCard } from "@/components/ui/project-card";

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const l = locale as Locale;

  return (
    <div className="min-h-screen mesh-bg pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        <Link
          href={`/${l}`}
          className="inline-flex items-center gap-2 text-zinc-500 hover:text-white mb-12 transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          {uiText("projects", "backToHome", l)}
        </Link>

        <header className="mb-16">
          <p className="text-emerald-500 font-mono text-xs uppercase tracking-[0.3em] mb-3">
            //
          </p>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight">
            {uiText("projects", "title", l)}
          </h1>
          <p className="text-zinc-400 text-lg mt-4 max-w-2xl">
            {uiText("projects", "subtitle", l)}
          </p>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              locale={l}
              viewLabel={uiText("projects", "viewProject", l)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
