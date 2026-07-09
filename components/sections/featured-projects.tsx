"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/types";
import { uiText } from "@/lib/i18n/translations";
import { getFeaturedProjects } from "@/content/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/ui/project-card";

export function FeaturedProjects({ locale }: { locale: Locale }) {
  const featured = getFeaturedProjects();

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            title={uiText("projects", "title", locale)}
            subtitle={uiText("projects", "subtitle", locale)}
          />
          <Link
            href={`/${locale}/projects`}
            className="group flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500 transition-all shrink-0"
          >
            <span className="text-sm font-bold uppercase tracking-widest text-emerald-400 group-hover:text-black transition-colors">
              {uiText("projects", "viewAll", locale)}
            </span>
            <ArrowRight className="w-4 h-4 text-emerald-400 group-hover:text-black transition-colors" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {featured.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <ProjectCard
                project={project}
                locale={locale}
                viewLabel={uiText("projects", "viewProject", locale)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
