import type { LocalizedString } from "@/lib/i18n/types";

export type ProjectCategory = "hardware" | "software" | "automation" | "web3";

export type ProjectPart = {
  name: string;
  role: LocalizedString;
  /** Where it is on the thumbnail photo, in percent from the left and top. */
  at?: [number, number];
};

export type ProjectTable = {
  title: LocalizedString;
  rows: [string, LocalizedString][];
};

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
  parts: ProjectPart[];
  tables?: ProjectTable[];
};

export const categoryLabels: Record<ProjectCategory, LocalizedString> = {
  hardware: { tr: "Donanım", en: "Hardware" },
  software: { tr: "Yazılım", en: "Software" },
  automation: { tr: "Otomasyon", en: "Automation" },
  web3: { tr: "Web3", en: "Web3" },
};
