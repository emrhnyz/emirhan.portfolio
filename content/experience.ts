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
    id: "orion-robot-team",
    period: "2024 — 2025",
    type: "project",
    title: {
      tr: "Orion Robot Takımı Üyesi",
      en: "Orion Robot Team Member",
    },
    organization: {
      tr: "DPÜ Robot ve Otomasyon Topluluğu",
      en: "DPÜ Robotics & Automation Society",
    },
    description: {
      tr: "TEKNOFEST’e hazırlanan okul takımında robot kol, örümcek robot ve benzeri mekanik-elektronik sistemlerin tasarımı, montajı ve kontrolünde görev aldım.",
      en: "Worked on the university team preparing for TEKNOFEST, contributing to the design, assembly, and control of robotic arms, spider robots, and related mechatronic systems.",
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
];
