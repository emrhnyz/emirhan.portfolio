import type { LocalizedString } from "@/lib/i18n/types";

export type SkillCategory = {
  id: string;
  icon: string;
  color: string;
  title: LocalizedString;
  description: LocalizedString;
  items: LocalizedString[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "embedded",
    icon: "cpu",
    color: "emerald",
    title: { tr: "Gömülü Sistemler", en: "Embedded Systems" },
    description: {
      tr: "Elektronik devre tasarımı ve düşük seviyeli yazılım geliştirme. Donanım-yazılım entegrasyonunda optimize çözümler.",
      en: "Electronic circuit design and low-level software development. Optimized hardware-software integration solutions.",
    },
    items: [
      { tr: "ESP32 & Arduino", en: "ESP32 & Arduino" },
      { tr: "STM32 Kontrol", en: "STM32 Control" },
      { tr: "IoT Mimarisi", en: "IoT Architecture" },
      { tr: "Sensör Entegrasyonu", en: "Sensor Integration" },
    ],
  },
  {
    id: "software",
    icon: "code",
    color: "blue",
    title: { tr: "Yazılım Geliştirme", en: "Software Development" },
    description: {
      tr: "C# uygulamaları, Unity ile interaktif prototipler ve modern web teknolojileri geliştiriyorum.",
      en: "I build C# applications, interactive prototypes with Unity, and modern web technologies.",
    },
    items: [
      { tr: "C# Uygulamaları", en: "C# Applications" },
      { tr: "Unity 2D Oyunlar", en: "Unity 2D Games" },
      { tr: "Next.js & React", en: "Next.js & React" },
      { tr: "C / C++", en: "C / C++" },
    ],
  },
  {
    id: "web3",
    icon: "globe",
    color: "purple",
    title: { tr: "Web3 & Blockchain", en: "Web3 & Blockchain" },
    description: {
      tr: "Yeni nesil blockchain ağlarını takip ediyor, topluluk odaklı Web3 projelerinde teknik katkı sağlıyorum.",
      en: "I follow next-gen blockchain networks and contribute technically to community-driven Web3 projects.",
    },
    items: [
      { tr: "Smart Contracts", en: "Smart Contracts" },
      { tr: "Yeni Nesil Ağlar", en: "Next-gen Networks" },
      { tr: "Topluluk Teknolojileri", en: "Community Tech" },
    ],
  },
  {
    id: "electronics",
    icon: "zap",
    color: "amber",
    title: { tr: "Elektronik Tasarım", en: "Electronics Design" },
    description: {
      tr: "Devre şeması tasarımı, PCB prototipleme ve donanım test süreçlerinde çalışıyorum.",
      en: "I work on circuit schematic design, PCB prototyping, and hardware testing processes.",
    },
    items: [
      { tr: "Devre Tasarımı", en: "Circuit Design" },
      { tr: "Motor Sürücüleri", en: "Motor Drivers" },
      { tr: "Güç Yönetimi", en: "Power Management" },
      { tr: "Prototip Üretimi", en: "Prototype Manufacturing" },
    ],
  },
];
