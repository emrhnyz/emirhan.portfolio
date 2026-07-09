"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Check, Copy, Github, Linkedin } from "lucide-react";
import type { Locale } from "@/lib/i18n/types";
import { uiText } from "@/lib/i18n/translations";
import { profile } from "@/content/profile";
import { SectionHeading } from "@/components/ui/section-heading";
import { MagneticButton } from "@/components/ui/magnetic-button";

export function Contact({ locale }: { locale: Locale }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title={uiText("contact", "title", locale)}
          subtitle={uiText("contact", "subtitle", locale)}
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 max-w-2xl mx-auto text-center"
        >
          <div className="p-10 md:p-14 rounded-3xl glass glow-border">
            <div className="inline-flex p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 mb-6">
              <Mail className="w-8 h-8 text-emerald-400" />
            </div>

            <p className="text-zinc-400 mb-2 text-sm uppercase tracking-widest">
              {uiText("contact", "email", locale)}
            </p>
            <p className="text-2xl md:text-3xl font-bold mb-8 font-mono">
              {profile.email}
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <MagneticButton
                onClick={copyEmail}
                className="px-6 py-3 rounded-2xl bg-emerald-500 text-black font-bold text-sm uppercase tracking-wider hover:bg-emerald-400 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    {uiText("projects", "copied", locale)}
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    {uiText("contact", "copyEmail", locale)}
                  </>
                )}
              </MagneticButton>

              <MagneticButton
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-2xl glass hover:border-emerald-500/40 transition-colors"
              >
                <Github className="w-5 h-5" />
              </MagneticButton>

              <MagneticButton
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-2xl glass hover:border-emerald-500/40 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </MagneticButton>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
