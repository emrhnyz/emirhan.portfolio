"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects/types";
import type { Locale } from "@/lib/i18n/types";
import { t } from "@/lib/i18n/types";
import { categoryLabels } from "@/content/projects/types";

type ProjectCardProps = {
  project: Project;
  locale: Locale;
  viewLabel: string;
};

export function ProjectCard({ project, locale, viewLabel }: ProjectCardProps) {
  return (
    <Link href={`/${locale}/projects/${project.slug}`}>
      <motion.article
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="group relative overflow-hidden rounded-3xl glass glow-border cursor-pointer h-full"
      >
        <div className="aspect-[16/10] relative overflow-hidden">
          <Image
            src={project.thumbnail}
            alt={t(project.title, locale)}
            fill
            className="object-cover transition-all duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 backdrop-blur-sm">
              {t(categoryLabels[project.category], locale)}
            </span>
            <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-white/10 text-zinc-300 border border-white/10 backdrop-blur-sm">
              {t(project.status, locale)}
            </span>
          </div>
        </div>
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-xl md:text-2xl font-bold mb-2 group-hover:text-emerald-400 transition-colors">
                {t(project.title, locale)}
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                {t(project.shortDescription, locale)}
              </p>
            </div>
            <div className="shrink-0 p-2 rounded-xl bg-white/5 border border-white/10 group-hover:bg-emerald-500 group-hover:text-black transition-all">
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </div>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-emerald-500/70 group-hover:text-emerald-400 transition-colors">
            {viewLabel} →
          </p>
        </div>
      </motion.article>
    </Link>
  );
}
