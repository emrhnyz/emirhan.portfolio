import type { Locale } from "./types";

export const ui = {
  nav: {
    home: { tr: "Ana Sayfa", en: "Home" },
    about: { tr: "Hakkımda", en: "About" },
    skills: { tr: "Yetenekler", en: "Skills" },
    projects: { tr: "Projeler", en: "Projects" },
    experience: { tr: "Deneyim", en: "Experience" },
    contact: { tr: "İletişim", en: "Contact" },
  },
  hero: {
    greeting: { tr: "Merhaba, ben", en: "Hi, I'm" },
    role: {
      tr: "Elektrik-Elektronik Mühendisliği Öğrencisi",
      en: "Electrical & Electronics Engineering Student",
    },
    tagline: {
      tr: "Donanım ve yazılımı bir araya getirerek gerçek dünyada çalışan ürünler geliştiriyorum.",
      en: "I build real-world products by bridging hardware and software.",
    },
    viewCv: { tr: "CV Görüntüle", en: "View CV" },
    viewProjects: { tr: "Projeleri Keşfet", en: "Explore Projects" },
    scroll: { tr: "Kaydır", en: "Scroll" },
  },
  about: {
    title: { tr: "Hakkımda", en: "About Me" },
    subtitle: {
      tr: "Mühendislik tutkusuyla donanım ve yazılımı birleştiriyorum.",
      en: "I combine hardware and software with a passion for engineering.",
    },
    body: {
      tr: "Elektrik-Elektronik Mühendisliği öğrencisi olarak gömülü sistemler, elektronik devre tasarımı ve Web3 teknolojileri üzerine çalışıyorum. Prototip geliştirmeden üretim seviyesine kadar uçtan uca çözümler üretmeyi seviyorum.",
      en: "As an Electrical & Electronics Engineering student, I work on embedded systems, electronic circuit design, and Web3 technologies. I enjoy delivering end-to-end solutions from prototype to production.",
    },
  },
  skills: {
    title: { tr: "Yetenekler", en: "Skills" },
    subtitle: {
      tr: "Teknoloji yığınım ve uzmanlık alanlarım",
      en: "My tech stack and areas of expertise",
    },
  },
  projects: {
    title: { tr: "Projeler", en: "Projects" },
    subtitle: {
      tr: "Seçilmiş çalışmalarım ve teknik detaylar",
      en: "Selected work and technical deep-dives",
    },
    viewAll: { tr: "Tüm Projeler", en: "All Projects" },
    viewProject: { tr: "Detayları Gör", en: "View Details" },
    backToProjects: { tr: "Projelere Dön", en: "Back to Projects" },
    backToHome: { tr: "Ana Sayfaya Dön", en: "Back to Home" },
    notFound: { tr: "Proje bulunamadı", en: "Project not found" },
    description: { tr: "Açıklama", en: "Description" },
    schematic: { tr: "Devre Şeması", en: "Circuit Schematic" },
    sourceCode: { tr: "Kaynak Kod", en: "Source Code" },
    hardware: { tr: "Donanım", en: "Hardware" },
    software: { tr: "Yazılım", en: "Software" },
    repository: { tr: "GitHub Deposu", en: "Repository" },
    copy: { tr: "Kopyala", en: "Copy" },
    copied: { tr: "Kopyalandı", en: "Copied" },
    loadingCode: { tr: "Kod yükleniyor...", en: "Loading code..." },
    codeNotFound: {
      tr: "// Kod dosyası bulunamadı.",
      en: "// Code file not found.",
    },
  },
  experience: {
    title: { tr: "Deneyim & Eğitim", en: "Experience & Education" },
    subtitle: {
      tr: "Akademik yolculuğum ve teknik deneyimlerim",
      en: "My academic journey and technical experience",
    },
  },
  contact: {
    title: { tr: "İletişim", en: "Contact" },
    subtitle: {
      tr: "Bir proje fikrin mi var? Birlikte çalışalım.",
      en: "Have a project idea? Let's work together.",
    },
    email: { tr: "E-posta", en: "Email" },
    copyEmail: { tr: "E-postayı Kopyala", en: "Copy Email" },
  },
  footer: {
    rights: { tr: "Tüm hakları saklıdır.", en: "All rights reserved." },
    builtWith: { tr: "ile inşa edildi", en: "Built with" },
  },
} as const;

export function uiText<K extends keyof typeof ui>(
  section: K,
  key: keyof (typeof ui)[K],
  locale: Locale,
): string {
  const entry = ui[section][key] as { tr: string; en: string };
  return entry[locale];
}
