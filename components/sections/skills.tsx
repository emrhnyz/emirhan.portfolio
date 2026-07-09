"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Code, Globe, Zap, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/types";
import { t } from "@/lib/i18n/types";
import { uiText } from "@/lib/i18n/translations";
import { skillCategories } from "@/content/skills";
import { SectionHeading } from "@/components/ui/section-heading";

const iconMap = {
  cpu: Cpu,
  code: Code,
  globe: Globe,
  zap: Zap,
};

const colorMap: Record<string, string> = {
  emerald: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
  blue: "text-blue-400 border-blue-500/30 bg-blue-500/10",
  purple: "text-purple-400 border-purple-500/30 bg-purple-500/10",
  amber: "text-amber-400 border-amber-500/30 bg-amber-500/10",
};

export function Skills({ locale }: { locale: Locale }) {
  const [selected, setSelected] = useState<string | null>(null);
  const active = skillCategories.find((s) => s.id === selected);

  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title={uiText("skills", "title", locale)}
          subtitle={uiText("skills", "subtitle", locale)}
        />

        <div className="mt-12">
          <AnimatePresence mode="wait">
            {!selected ? (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
              >
                {skillCategories.map((skill, i) => {
                  const Icon = iconMap[skill.icon as keyof typeof iconMap];
                  return (
                    <motion.button
                      key={skill.id}
                      type="button"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ y: -6, scale: 1.02 }}
                      onClick={() => setSelected(skill.id)}
                      className="p-8 rounded-3xl glass text-left hover:glow-border transition-all group"
                    >
                      <div
                        className={`inline-flex p-4 rounded-2xl border mb-6 ${colorMap[skill.color]}`}
                      >
                        <Icon className="w-7 h-7" />
                      </div>
                      <h3 className="font-bold text-sm uppercase tracking-widest">
                        {t(skill.title, locale)}
                      </h3>
                    </motion.button>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key="detail"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="grid lg:grid-cols-3 gap-6"
              >
                <div className="lg:col-span-2 p-8 md:p-12 rounded-3xl glass glow-border relative">
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <X className="w-5 h-5 text-zinc-400" />
                  </button>

                  {active && (
                    <>
                      <div
                        className={`inline-flex p-4 rounded-2xl border mb-6 ${colorMap[active.color]}`}
                      >
                        {(() => {
                          const Icon = iconMap[active.icon as keyof typeof iconMap];
                          return <Icon className="w-8 h-8" />;
                        })()}
                      </div>
                      <h3 className="text-3xl md:text-4xl font-black mb-4">
                        {t(active.title, locale)}
                      </h3>
                      <p className="text-zinc-400 text-lg leading-relaxed mb-8">
                        {t(active.description, locale)}
                      </p>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {active.items.map((item) => (
                          <div
                            key={item.tr}
                            className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/5"
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                            <span className="text-sm font-semibold text-zinc-300">
                              {t(item, locale)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                <div className="flex flex-col gap-3">
                  {skillCategories
                    .filter((s) => s.id !== selected)
                    .map((skill) => {
                      const Icon = iconMap[skill.icon as keyof typeof iconMap];
                      return (
                        <button
                          key={skill.id}
                          type="button"
                          onClick={() => setSelected(skill.id)}
                          className="flex items-center gap-4 p-5 rounded-2xl glass hover:glow-border transition-all text-left group"
                        >
                          <div
                            className={`p-3 rounded-xl border ${colorMap[skill.color]} group-hover:scale-110 transition-transform`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 group-hover:text-white transition-colors">
                            {t(skill.title, locale)}
                          </span>
                        </button>
                      );
                    })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
