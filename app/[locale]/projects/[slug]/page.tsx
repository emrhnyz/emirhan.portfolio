import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { locales, t, type Locale } from "@/lib/i18n/types";
import { pageMetadata } from "@/lib/seo";
import { profile } from "@/content/profile";
import { projects, getProjectBySlug } from "@/content/projects";
import { CopyButton } from "@/components/copy-button";
import { PartsPhoto } from "@/components/parts-photo";
import { uiText } from "@/lib/i18n/translations";

type Params = Promise<{ locale: string; slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    projects.map((project) => ({
      locale,
      slug: project.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || !locales.includes(locale as Locale)) return {};
  const l = locale as Locale;

  return pageMetadata({
    locale: l,
    path: `/projects/${slug}`,
    title: `${t(project.title, l)} | ${profile.name}`,
    description: t(project.shortDescription, l),
    image: project.thumbnail,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Params;
}) {
  const { locale, slug } = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  // Read at build time, so the page needs no extra request for the source.
  const code = project.codePath
    ? await readFile(
        path.join(process.cwd(), "public", "codes", path.basename(project.codePath)),
        "utf8",
      )
    : undefined;

  const l = locale as Locale;

  return (
    <>
      <div className="bg-blue text-white">
        <div className="wrap pt-36 lg:pt-44 pb-14 lg:pb-20">
          <h1 className="text-[clamp(2.25rem,5vw,4rem)] max-w-[16em]">{t(project.title, l)}</h1>
          <p className="mt-5 text-xl lg:text-2xl leading-snug max-w-[34em]">
            {t(project.shortDescription, l)}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-yellow text-navy px-6 h-12 inline-flex items-center font-bold hover:bg-white"
              >
                {uiText("projects", "repository", l)}
              </a>
            )}
            <p>
              {project.year}, {t(project.status, l).toLocaleLowerCase(l)}
            </p>
          </div>
        </div>
      </div>

      <div className="on-light">
        <div className="wrap py-14 lg:py-20">
          <PartsPhoto
            src={project.thumbnail}
            alt={t(project.title, l)}
            title={uiText("projects", "parts", l)}
            parts={project.parts}
            locale={l}
          />
        </div>

        <section className="bg-mist">
          <div className="wrap py-16 lg:py-24">
            <h2 className="text-[clamp(1.75rem,3.2vw,2.75rem)] mb-6">
              {uiText("projects", "how", l)}
            </h2>
            <p className="text-lg lg:text-xl max-w-[42em]">{t(project.description, l)}</p>

            <div className="mt-12 grid md:grid-cols-2 gap-x-16 gap-y-12">
              {project.tables?.map((table) => (
                <table key={table.title.en} className="w-full text-left self-start">
                  <caption className="text-left text-xl font-bold pb-3">
                    {t(table.title, l)}
                  </caption>
                  <tbody>
                    {table.rows.map(([key, value]) => (
                      <tr key={key} className="border-t border-navy/25 align-top">
                        <th scope="row" className="py-2.5 pr-4 w-32 font-bold">
                          {key}
                        </th>
                        <td className="py-2.5">{t(value, l)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ))}
            </div>
          </div>
        </section>

        {project.schematicImg && (
          <section className="wrap py-16 lg:py-24">
            <h2 className="text-[clamp(1.75rem,3.2vw,2.75rem)] mb-6">
              {uiText("projects", "schematic", l)}
            </h2>
            <a
              href={project.schematicImg}
              target="_blank"
              rel="noopener noreferrer"
              className="block border-2 border-navy max-w-[960px]"
            >
              <Image
                src={project.schematicImg}
                alt={t(project.schematicDesc, l)}
                width={956}
                height={791}
                sizes="(max-width: 1024px) 100vw, 956px"
                className="w-full h-auto"
              />
              <span className="sr-only">{uiText("projects", "openImage", l)}</span>
            </a>
          </section>
        )}

        {code && (
          <section className="wrap pb-20 lg:pb-28">
            <details className="border-t-2 border-navy group">
              <summary className="py-5 cursor-pointer text-[clamp(1.75rem,3.2vw,2.75rem)] font-[750] tracking-tight [font-stretch:112%]">
                {uiText("projects", "code", l)}
              </summary>
              <CopyButton
                text={code}
                label={uiText("projects", "copyCode", l)}
                doneLabel={uiText("contact", "copied", l)}
                className="bg-blue text-white px-6 h-12 font-bold hover:bg-navy"
              />
              <pre
                tabIndex={0}
                className="mt-4 max-h-[36rem] overflow-auto bg-navy text-white p-5 lg:p-8 text-sm leading-relaxed"
              >
                <code>{code}</code>
              </pre>
            </details>
          </section>
        )}
      </div>
    </>
  );
}
