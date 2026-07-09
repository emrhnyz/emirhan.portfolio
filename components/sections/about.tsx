"use client";

import { motion } from "framer-motion";
import type { Locale } from "@/lib/i18n/types";
import { uiText } from "@/lib/i18n/translations";
import { SectionHeading } from "@/components/ui/section-heading";

export function About({ locale }: { locale: Locale }) {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title={uiText("about", "title", locale)}
          subtitle={uiText("about", "subtitle", locale)}
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-12 p-8 md:p-12 rounded-3xl glass glow-border"
        >
          <p className="text-xl md:text-2xl text-zinc-300 leading-relaxed font-light">
            {uiText("about", "body", locale)}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
