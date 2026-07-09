import type { Locale } from "@/lib/i18n/types";
import { uiText } from "@/lib/i18n/translations";
import { profile } from "@/content/profile";

export function Footer({ locale }: { locale: Locale }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 py-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-zinc-500 text-sm">
          © {year} {profile.name}. {uiText("footer", "rights", locale)}
        </p>
        <p className="text-zinc-600 text-xs font-mono">
          Next.js + Three.js {uiText("footer", "builtWith", locale)}
        </p>
      </div>
    </footer>
  );
}
