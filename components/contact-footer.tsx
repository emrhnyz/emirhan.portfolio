import { CopyButton } from "@/components/copy-button";
import { profile } from "@/content/profile";
import type { Locale } from "@/lib/i18n/types";
import { uiText } from "@/lib/i18n/translations";

export function ContactFooter({ locale }: { locale: Locale }) {
  return (
    <footer id="contact" className="on-light bg-yellow text-navy">
      <div className="wrap pt-20 lg:pt-28 pb-8">
        <h2 className="text-[clamp(2.25rem,5vw,4rem)]">{uiText("contact", "title", locale)}</h2>
        <p className="mt-4 text-lg max-w-[34rem]">{uiText("contact", "body", locale)}</p>

        <a
          href={`mailto:${profile.email}`}
          className="link mt-10 inline-block font-bold tracking-tight text-[clamp(1.35rem,5.2vw,4.25rem)] leading-tight [font-stretch:104%]"
        >
          {profile.email}
        </a>

        <div className="mt-10 flex flex-wrap items-center gap-x-5 sm:gap-x-8 gap-y-4 font-bold">
          <CopyButton
            text={profile.email}
            label={uiText("contact", "copy", locale)}
            doneLabel={uiText("contact", "copied", locale)}
            className="bg-navy text-white px-6 h-12 hover:bg-blue"
          />
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link">
            LinkedIn
          </a>
        </div>

        <p className="mt-20 lg:mt-28 text-sm">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}
