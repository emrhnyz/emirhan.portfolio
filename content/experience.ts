import type { LocalizedString } from "@/lib/i18n/types";

export type ExperienceItem = {
  id: string;
  period: string;
  title: LocalizedString;
  organization: LocalizedString;
  description: LocalizedString;
  type: "education" | "work" | "project";
};

export const experienceItems: ExperienceItem[] = [
  {
    id: "university",
    period: "2022 — Present",
    type: "education",
    title: {
      tr: "Elektrik-Elektronik Mühendisliği",
      en: "Electrical & Electronics Engineering",
    },
    organization: {
      tr: "Üniversite",
      en: "University",
    },
    description: {
      tr: "Gömülü sistemler, sinyal işleme ve elektronik devre tasarımı alanlarında akademik eğitim.",
      en: "Academic training in embedded systems, signal processing, and electronic circuit design.",
    },
  },
  {
    id: "embedded-projects",
    period: "2023 — Present",
    type: "project",
    title: {
      tr: "Gömülü Sistem Projeleri",
      en: "Embedded System Projects",
    },
    organization: {
      tr: "Kişisel Projeler",
      en: "Personal Projects",
    },
    description: {
      tr: "Arduino, ESP32 ve STM32 tabanlı IoT prototipleri, motor kontrol sistemleri ve sensör entegrasyonları.",
      en: "IoT prototypes with Arduino, ESP32, and STM32, motor control systems, and sensor integrations.",
    },
  },
];
