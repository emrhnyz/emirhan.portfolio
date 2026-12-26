import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/hero";
import { ProjectFeature } from "@/components/project-feature";
import { experienceItems } from "@/content/experience";
import { profile } from "@/content/profile";
import { getFeaturedProjects, projects } from "@/content/projects";
import { skillCategories } from "@/content/skills";
import { t, type Locale } from "@/lib/i18n/types";
import { uiText } from "@/lib/i18n/translations";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const l = locale as Locale;
  const featured = getFeaturedProjects();
  // The CV link shows up once public/cv.pdf is in place.
  const hasCv = existsSync(path.join(process.cwd(), "public", "cv.pdf"));

  return (
    <>
      <Hero locale={l}>
        <p className="text-xl lg:text-2xl leading-snug font-medium">
          {uiText("hero", "intro", l)}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 sm:gap-x-7 gap-y-4 font-bold">
          <a
            href="#projects"
            className="bg-yellow text-navy px-6 h-12 inline-flex items-center hover:bg-white"
          >
            {uiText("hero", "projects", l)}
          </a>
          {hasCv && (
            <a href={profile.cvPath} target="_blank" className="link">
              {uiText("hero", "cv", l)}
            </a>
          )}
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link">
            LinkedIn
          </a>
        </div>
      </Hero>

      <div className="on-light">
        <section id="projects" className="wrap py-16 lg:py-20">
          <h2 className="h-section mb-6">{uiText("projects", "title", l)}</h2>
          <div>
            {featured.map((project) => (
              <ProjectFeature key={project.slug} project={project} locale={l} />
            ))}
          </div>
          {projects.length > featured.length && (
            <Link href={`/${l}/projects`} className="link mt-14 inline-block font-bold text-lg">
              {uiText("projects", "all", l)}
            </Link>
          )}
        </section>

        <section id="about" className="bg-mist">
          <div className="wrap py-16 lg:py-20">
            <div className="grid lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] gap-10 lg:gap-16 items-start">
              <div>
                <h2 className="h-section mb-6">{uiText("about", "title", l)}</h2>
                <p className="text-xl lg:text-[1.6rem] leading-normal max-w-[40em]">
                  {uiText("about", "body", l)}
                </p>
              </div>
              <Image
                src={profile.avatar}
                alt={profile.name}
                width={400}
                height={400}
                sizes="304px"
                className="w-1/2 lg:w-full max-w-[19rem] lg:justify-self-end h-auto"
              />
            </div>

            <h3 className="text-2xl mt-16 lg:mt-24 mb-2">{uiText("skills", "title", l)}</h3>
            <dl>
              {skillCategories.map((skill) => (
                <div
                  key={skill.id}
                  className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] gap-x-12 gap-y-1 py-6 border-t-2 border-navy"
                >
                  <dt className="text-xl font-bold">{t(skill.title, l)}</dt>
                  <dd>
                    <p className="text-xl">{skill.items.map((item) => t(item, l)).join(", ")}</p>
                    <p className="text-slate mt-1">{t(skill.description, l)}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="experience" className="wrap py-16 lg:py-20">
          <h2 className="h-section mb-6">{uiText("experience", "title", l)}</h2>
          <ol>
            {experienceItems.map((item) => (
              <li
                key={item.id}
                className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] gap-x-12 gap-y-1 py-7 border-t-2 border-navy"
              >
                <p className="text-xl font-bold">{t(item.period, l)}</p>
                <div>
                  <h3 className="text-2xl">{t(item.title, l)}</h3>
                  <p className="mt-1.5 font-medium">{t(item.organization, l)}</p>
                  <p className="mt-3 text-slate max-w-[42em]">{t(item.description, l)}</p>
                  {item.proofUrl && (
                    <a
                      href={item.proofUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link mt-3 inline-block font-bold text-blue"
                    >
                      {uiText("experience", "proof", l)}
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </>
  );
}
