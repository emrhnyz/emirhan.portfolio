"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, FileText } from "lucide-react";
import type { Locale } from "@/lib/i18n/types";
import { uiText } from "@/lib/i18n/translations";
import { profile } from "@/content/profile";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { HeroScene } from "@/components/three/hero-scene-wrapper";

export function Hero({ locale }: { locale: Locale }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden mesh-bg">
      <HeroScene />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#030303_70%)]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-20 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative shrink-0"
          >
            <div className="absolute -inset-4 rounded-3xl bg-emerald-500/20 blur-2xl animate-pulse-glow" />
            <Image
              src={profile.avatar}
              alt={profile.name}
              width={280}
              height={280}
              className="relative rounded-3xl object-cover border border-white/10 shadow-2xl"
              priority
            />
          </motion.div>

          <div className="flex-1 text-center lg:text-left">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-emerald-500 font-mono text-sm uppercase tracking-[0.3em] mb-4"
            >
              {uiText("hero", "greeting", locale)}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-4"
            >
              <span className="gradient-text">{profile.name}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-zinc-400 font-mono text-sm md:text-base uppercase tracking-widest mb-6"
            >
              {uiText("hero", "role", locale)}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-zinc-400 text-lg md:text-xl max-w-xl leading-relaxed mb-10 mx-auto lg:mx-0"
            >
              {uiText("hero", "tagline", locale)}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start items-center"
            >
              <MagneticButton
                href={profile.cvPath}
                target="_blank"
                className="px-8 py-4 rounded-2xl bg-white text-black font-bold text-sm uppercase tracking-wider hover:bg-emerald-500 hover:text-white transition-colors shadow-lg shadow-emerald-500/10"
              >
                <FileText className="w-4 h-4" />
                {uiText("hero", "viewCv", locale)}
              </MagneticButton>

              <MagneticButton
                href={`/${locale}/projects`}
                className="px-8 py-4 rounded-2xl glass font-bold text-sm uppercase tracking-wider hover:border-emerald-500/40 transition-colors"
              >
                {uiText("hero", "viewProjects", locale)}
              </MagneticButton>

              <MagneticButton
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl glass hover:border-emerald-500/40 transition-colors"
              >
                <Github className="w-5 h-5" />
              </MagneticButton>

              <MagneticButton
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl glass hover:border-emerald-500/40 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </MagneticButton>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500"
        >
          <span className="text-xs uppercase tracking-widest">
            {uiText("hero", "scroll", locale)}
          </span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
