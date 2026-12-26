import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects/types";
import { t, type Locale } from "@/lib/i18n/types";
import { uiText } from "@/lib/i18n/translations";

export function ProjectFeature({
  project,
  locale,
  as: Heading = "h3",
}: {
  project: Project;
  locale: Locale;
  as?: "h2" | "h3";
}) {
  return (
    <article className="group relative grid md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] gap-x-12 gap-y-5 py-7 border-t-2 border-navy">
      <div className="relative aspect-[16/10] md:aspect-[4/3] self-start overflow-hidden bg-mist">
        <Image
          src={project.thumbnail}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 30vw"
          className="object-cover object-[50%_70%]"
        />
      </div>
      <div>
        <Heading className="text-2xl">
          <Link
            href={`/${locale}/projects/${project.slug}`}
            className="after:absolute after:inset-0 group-hover:underline decoration-2 underline-offset-4"
          >
            {t(project.title, locale)}
          </Link>
        </Heading>
        <div className="mt-2 text-slate max-w-[42em]">
          <p className="text-navy">{t(project.shortDescription, locale)}</p>
          <p className="mt-3">
            {project.year}, {t(project.status, locale).toLocaleLowerCase(locale)}.{" "}
            {[...project.hardware, ...project.software].join(", ")}.
          </p>
          <p className="mt-4 font-bold text-blue group-hover:underline decoration-2 underline-offset-4">
            {uiText("projects", "open", locale)}
          </p>
        </div>
      </div>
    </article>
  );
}
