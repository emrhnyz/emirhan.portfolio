"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { HeartMark } from "@/components/heart-mark";
import { profile } from "@/content/profile";
import { locales, type Locale } from "@/lib/i18n/types";
import { uiText } from "@/lib/i18n/translations";

const items = [
  { key: "projects", href: "/projects" },
  { key: "about", href: "#about" },
  { key: "experience", href: "#experience" },
  { key: "contact", href: "#contact" },
] as const;

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const onHome = pathname === `/${locale}`;

  const hrefFor = (href: string) => {
    if (href === "#contact" || onHome) {
      return href.startsWith("#") ? href : `/${locale}${href}`;
    }
    return `/${locale}${href}`;
  };

  const otherLocale = (next: Locale) => {
    const parts = pathname.split("/");
    parts[1] = next;
    return parts.join("/");
  };

  return (
    <header className="absolute inset-x-0 top-0 z-40 text-white">
      <div className="wrap h-20 flex items-center justify-between gap-6">
        <Link
          href={`/${locale}`}
          aria-label={uiText("nav", "home", locale)}
          className="flex items-center gap-3 font-bold"
        >
          <HeartMark className="h-7 w-auto text-yellow" />
          {!onHome && <span className="hidden sm:inline">{profile.name}</span>}
        </Link>

        <div className="flex items-center gap-5 lg:gap-8">
          <nav className="hidden md:flex gap-5 lg:gap-8 font-medium">
            {items.map((item) => (
              <Link
                key={item.key}
                href={hrefFor(item.href)}
                className="underline decoration-transparent decoration-2 underline-offset-8 hover:decoration-yellow"
              >
                {uiText("nav", item.key, locale)}
              </Link>
            ))}
          </nav>

          <div role="group" aria-label={uiText("nav", "language", locale)} className="flex">
            {locales.map((l) => (
              <Link
                key={l}
                href={otherLocale(l)}
                hrefLang={l}
                aria-current={l === locale ? "true" : undefined}
                className={`px-2.5 py-1.5 text-sm font-bold ${
                  l === locale ? "bg-white text-navy" : "hover:bg-deep"
                }`}
              >
                {l.toUpperCase()}
              </Link>
            ))}
          </div>

          <button
            type="button"
            aria-label={uiText("nav", "menu", locale)}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 -mr-2"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu" className="md:hidden bg-navy">
          <div className="wrap py-4 flex flex-col">
            {items.map((item) => (
              <Link
                key={item.key}
                href={hrefFor(item.href)}
                onClick={() => setOpen(false)}
                className="py-3 text-2xl font-bold"
              >
                {uiText("nav", item.key, locale)}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
