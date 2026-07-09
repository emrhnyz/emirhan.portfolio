"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/types";
import { uiText } from "@/lib/i18n/translations";
import { LanguageSwitcher } from "./language-switcher";

const navItems = [
  { key: "about" as const, href: "#about" },
  { key: "skills" as const, href: "#skills" },
  { key: "experience" as const, href: "#experience" },
  { key: "contact" as const, href: "#contact" },
];

export function Navbar({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const sectionHref = (hash: string) =>
    isHome ? hash : `/${locale}${hash}`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-3 bg-black/60 backdrop-blur-xl border-b border-white/5"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <Link
          href={`/${locale}`}
          className="text-lg font-black tracking-tight hover:text-emerald-400 transition-colors"
        >
          EY<span className="text-emerald-500">.</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.key}
              href={sectionHref(item.href)}
              className="text-sm text-zinc-400 hover:text-white transition-colors font-medium"
            >
              {uiText("nav", item.key, locale)}
            </a>
          ))}
          <Link
            href={`/${locale}/projects`}
            className="text-sm text-zinc-400 hover:text-white transition-colors font-medium"
          >
            {uiText("nav", "projects", locale)}
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher locale={locale} />
          <button
            type="button"
            className="md:hidden p-2 rounded-xl bg-white/5 border border-white/10"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/5 bg-black/90 backdrop-blur-xl"
          >
            <nav className="flex flex-col p-6 gap-4">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={sectionHref(item.href)}
                  onClick={() => setMobileOpen(false)}
                  className="text-lg font-medium text-zinc-300"
                >
                  {uiText("nav", item.key, locale)}
                </a>
              ))}
              <Link
                href={`/${locale}/projects`}
                onClick={() => setMobileOpen(false)}
                className="text-lg font-medium text-zinc-300"
              >
                {uiText("nav", "projects", locale)}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
