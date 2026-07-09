"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, FolderKanban } from "lucide-react";
import type { Locale } from "@/lib/i18n/types";
import { t } from "@/lib/i18n/types";
import { uiText } from "@/lib/i18n/translations";
import { experienceItems } from "@/content/experience";
import { SectionHeading } from "@/components/ui/section-heading";

const typeIcons = {
  education: GraduationCap,
  work: Briefcase,
  project: FolderKanban,
};

export function Experience({ locale }: { locale: Locale }) {
  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title={uiText("experience", "title", locale)}
          subtitle={uiText("experience", "subtitle", locale)}
        />

        <div className="mt-12 relative">
          <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-emerald-500/50 via-white/10 to-transparent md:-translate-x-px" />

          <div className="space-y-8">
            {experienceItems.map((item, i) => {
              const Icon = typeIcons[item.type];
              const isEven = i % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`relative flex flex-col md:flex-row gap-6 md:gap-0 ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="hidden md:block md:w-1/2" />

                  <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 z-10">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center backdrop-blur-sm">
                      <Icon className="w-4 h-4 text-emerald-400" />
                    </div>
                  </div>

                  <div
                    className={`md:w-1/2 pl-14 md:pl-0 ${
                      isEven ? "md:pr-12 md:text-right" : "md:pl-12"
                    }`}
                  >
                    <div className="p-6 md:p-8 rounded-3xl glass hover:glow-border transition-all">
                      <span className="text-xs font-mono text-emerald-500 uppercase tracking-widest">
                        {item.period}
                      </span>
                      <h3 className="text-xl font-bold mt-2 mb-1">
                        {t(item.title, locale)}
                      </h3>
                      <p className="text-sm text-zinc-500 font-medium mb-3">
                        {t(item.organization, locale)}
                      </p>
                      <p className="text-zinc-400 text-sm leading-relaxed">
                        {t(item.description, locale)}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
