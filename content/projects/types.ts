import type { LocalizedString } from "@/lib/i18n/types";

export type ProjectCategory = "hardware" | "software" | "automation" | "web3";

export type Project = {
  slug: string;
  featured: boolean;
  category: ProjectCategory;
  year: number;
  thumbnail: string;
  images: string[];
  githubUrl?: string;
  codePath?: string;
  schematicImg?: string;
  status: LocalizedString;
  title: LocalizedString;
  shortDescription: LocalizedString;
  description: LocalizedString;
  hardware: string[];
  software: string[];
  schematicDesc: LocalizedString;
};

export const categoryLabels: Record<ProjectCategory, LocalizedString> = {
  hardware: { tr: "Donanım", en: "Hardware" },
  software: { tr: "Yazılım", en: "Software" },
  automation: { tr: "Otomasyon", en: "Automation" },
  web3: { tr: "Web3", en: "Web3" },
};
