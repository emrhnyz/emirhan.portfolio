import type { LocalizedString } from "@/lib/i18n/types";

export type ExperienceItem = {
  id: string;
  period: LocalizedString;
  title: LocalizedString;
  organization: LocalizedString;
  description: LocalizedString;
  type: "education" | "work" | "project" | "award";
  /** Page where the entry can be checked, e.g. a certificate. */
  proofUrl?: string;
};

export const experienceItems: ExperienceItem[] = [
  {
    id: "teknofest-2025",
    period: { tr: "2025", en: "2025" },
    type: "award",
    title: {
      tr: "TEKNOFEST 2025 Finalisti",
      en: "TEKNOFEST 2025 Finalist",
    },
    organization: {
      tr: "Üniversite Öğrencileri Araştırma Proje Yarışmaları (2242)",
      en: "University Students Research Project Competitions (2242)",
    },
    description: {
      tr: "Sosyal Yenilikçilik ve Girişimcilik kategorisinde finale kaldım.",
      en: "Reached the final in the Social Innovation and Entrepreneurship category.",
    },
    proofUrl: "https://drdogrulama.sanayi.gov.tr/tr/verify/61251571549717/",
  },
  {
    id: "orion-robot-team",
    period: { tr: "2024 – 2025", en: "2024 – 2025" },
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
    period: { tr: "2023 – Devam ediyor", en: "2023 – Present" },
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
    period: { tr: "2022 – Devam ediyor", en: "2022 – Present" },
    type: "education",
    title: {
      tr: "Elektrik-Elektronik Mühendisliği",
      en: "Electrical & Electronics Engineering",
    },
    organization: {
      tr: "Kütahya Dumlupınar Üniversitesi",
      en: "Kütahya Dumlupınar University",
    },
    description: {
      tr: "Gömülü sistemler, sinyal işleme ve elektronik devre tasarımı alanlarında akademik eğitim.",
      en: "Academic training in embedded systems, signal processing, and electronic circuit design.",
    },
  },
];
