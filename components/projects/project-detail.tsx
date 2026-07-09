"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CircuitBoard,
  Code2,
  Cpu,
  Github,
  Terminal,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/types";
import { t } from "@/lib/i18n/types";
import { uiText } from "@/lib/i18n/translations";
import type { Project } from "@/content/projects/types";
import { TechBadge } from "@/components/ui/tech-badge";
import { CodeBlock } from "@/components/ui/code-block";

type ProjectDetailProps = {
  project: Project;
  locale: Locale;
};

export function ProjectDetail({ project, locale }: ProjectDetailProps) {
  const [currentImg, setCurrentImg] = useState(0);
  const [isCodeOpen, setIsCodeOpen] = useState(false);
  const [projectCode, setProjectCode] = useState("");

  useEffect(() => {
    if (!project.codePath) {
      setProjectCode("");
      return;
    }

    fetch(project.codePath)
      .then((res) => {
        if (!res.ok) throw new Error("not found");
        return res.text();
      })
      .then(setProjectCode)
      .catch(() =>
        setProjectCode(uiText("projects", "codeNotFound", locale)),
      );
  }, [project.codePath, locale]);

  return (
    <div className="min-h-screen mesh-bg pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        <Link
          href={`/${locale}/projects`}
          className="inline-flex items-center gap-2 text-zinc-500 hover:text-white mb-12 transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          {uiText("projects", "backToProjects", locale)}
        </Link>

        <header className="mb-16">
          <div className="flex flex-wrap gap-3 mb-6">
            <TechBadge label={t(project.status, locale)} variant="emerald" />
            <TechBadge label={String(project.year)} />
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight leading-tight">
            {t(project.title, locale)}
          </h1>
        </header>

        <div className="grid lg:grid-cols-4 gap-12">
          <div className="lg:col-span-3 space-y-16">
            <section className="relative group overflow-hidden rounded-3xl glass glow-border">
              <div className="aspect-video relative">
                <Image
                  src={project.images[currentImg]}
                  alt={t(project.title, locale)}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 75vw"
                  priority
                />
              </div>
              {project.images.length > 1 && (
                <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentImg((p) =>
                        p === 0 ? project.images.length - 1 : p - 1,
                      )
                    }
                    className="p-3 bg-black/60 backdrop-blur-md rounded-full border border-white/10 hover:bg-emerald-500 transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentImg((p) =>
                        p === project.images.length - 1 ? 0 : p + 1,
                      )
                    }
                    className="p-3 bg-black/60 backdrop-blur-md rounded-full border border-white/10 hover:bg-emerald-500 transition-colors"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </section>

            <section>
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-500 mb-6">
                / {uiText("projects", "description", locale)}
              </h2>
              <p className="text-xl md:text-2xl text-zinc-400 leading-relaxed font-light">
                {t(project.description, locale)}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-6 flex items-center gap-3 text-zinc-300">
                <CircuitBoard className="text-blue-400 w-5 h-5" />
                {uiText("projects", "schematic", locale)}
              </h2>
              <div className="p-4 rounded-3xl glass overflow-hidden">
                {project.schematicImg ? (
                  <div className="space-y-4">
                    <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/10">
                      <Image
                        src={project.schematicImg}
                        alt="Schematic"
                        fill
                        className="object-contain bg-zinc-950 grayscale hover:grayscale-0 transition-all duration-700"
                        sizes="(max-width: 1024px) 100vw, 75vw"
                      />
                    </div>
                    <p className="text-center text-zinc-600 font-mono text-xs uppercase tracking-widest">
                      {t(project.schematicDesc, locale)}
                    </p>
                  </div>
                ) : (
                  <div className="p-16 flex items-center justify-center text-zinc-700 font-mono text-xs uppercase tracking-widest bg-[radial-gradient(#ffffff05_1px,transparent_1px)] [background-size:20px_20px] rounded-2xl">
                    {t(project.schematicDesc, locale)}
                  </div>
                )}
              </div>
            </section>

            {project.codePath && (
              <section>
                <button
                  type="button"
                  onClick={() => setIsCodeOpen(!isCodeOpen)}
                  className="flex items-center justify-between w-full p-6 rounded-3xl glass hover:glow-border transition-all"
                >
                  <div className="flex items-center gap-4">
                    <Code2 className="text-emerald-400 w-5 h-5" />
                    <span className="font-bold uppercase tracking-widest text-sm">
                      {uiText("projects", "sourceCode", locale)}
                    </span>
                  </div>
                  {isCodeOpen ? (
                    <ChevronUp className="text-emerald-400" />
                  ) : (
                    <ChevronDown className="text-emerald-400" />
                  )}
                </button>

                <AnimatePresence>
                  {isCodeOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden mt-4"
                    >
                      <CodeBlock
                        code={
                          projectCode ||
                          uiText("projects", "loadingCode", locale)
                        }
                        copyLabel={uiText("projects", "copy", locale)}
                        copiedLabel={uiText("projects", "copied", locale)}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </section>
            )}
          </div>

          <aside>
            <div className="p-8 rounded-3xl glass glow-border sticky top-28 space-y-8">
              <div>
                <h3 className="flex items-center gap-2 text-xs font-bold text-zinc-500 uppercase tracking-[0.2em] mb-4">
                  <Cpu className="w-4 h-4 text-emerald-400" />
                  {uiText("projects", "hardware", locale)}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.hardware.map((h) => (
                    <TechBadge key={h} label={h} variant="emerald" />
                  ))}
                </div>
              </div>

              <div>
                <h3 className="flex items-center gap-2 text-xs font-bold text-zinc-500 uppercase tracking-[0.2em] mb-4">
                  <Terminal className="w-4 h-4 text-blue-400" />
                  {uiText("projects", "software", locale)}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.software.map((s) => (
                    <TechBadge key={s} label={s} variant="blue" />
                  ))}
                </div>
              </div>

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full py-4 bg-white text-black rounded-2xl font-bold hover:bg-emerald-500 hover:text-white transition-all uppercase text-xs tracking-widest"
                >
                  <Github className="w-5 h-5" />
                  {uiText("projects", "repository", locale)}
                </a>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
