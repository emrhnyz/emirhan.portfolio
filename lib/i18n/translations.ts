import type { Locale } from "./types";

export const ui = {
  seo: {
    home: {
      tr: "Kütahya Dumlupınar Üniversitesi Elektrik-Elektronik Mühendisliği öğrencisi ve TEKNOFEST 2025 finalisti Emirhan Yıldız: gömülü sistemler, devre tasarımı, yazılım ve Web3 çalışmaları.",
      en: "Emirhan Yıldız, Electrical & Electronics Engineering student at Kütahya Dumlupınar University and TEKNOFEST 2025 finalist: embedded systems, circuit design, software, and Web3 work.",
    },
    projects: {
      tr: "Emirhan Yıldız’ın projeleri: devre şemaları, kaynak kodları ve parça listeleri.",
      en: "Projects by Emirhan Yıldız, with circuit schematics, source code, and parts lists.",
    },
  },
  nav: {
    home: { tr: "Ana sayfa", en: "Home" },
    projects: { tr: "Projeler", en: "Projects" },
    about: { tr: "Hakkımda", en: "About" },
    experience: { tr: "Deneyim", en: "Experience" },
    contact: { tr: "İletişim", en: "Contact" },
    menu: { tr: "Menü", en: "Menu" },
    language: { tr: "Dil", en: "Language" },
  },
  hero: {
    role: {
      tr: "Elektrik-Elektronik Mühendisliği Öğrencisi",
      en: "Electrical & Electronics Engineering Student",
    },
    intro: {
      tr: "Elektrik-elektronik mühendisliği öğrencisi ve TEKNOFEST 2025 finalistiyim. Devreyi kuruyor, onu çalıştıran kodu yazıyorum.",
      en: "I’m an electrical and electronics engineering student and a TEKNOFEST 2025 finalist. I build the circuit and write the code that runs it.",
    },
    projects: { tr: "Projelere bak", en: "See projects" },
    cv: { tr: "CV", en: "CV" },
  },
  // Direction words also go on the 16x2 display: use only characters in lib/lcd-font.ts
  drive: {
    title: { tr: "Bu benim Bluetooth arabam, sürebilirsin", en: "This is my Bluetooth car. Take it for a drive" },
    hint: {
      tr: "Düğmeye basılı tut. Komutlar gerçek arabadakiyle aynı.",
      en: "Press and hold a button. The real car uses the same commands.",
    },
    keyboard: {
      tr: "Bir kez tıkladıktan sonra ok tuşları da çalışır.",
      en: "After one click the arrow keys work too.",
    },
    command: { tr: "Komut", en: "Command" },
    speed: { tr: "Hız", en: "Speed" },
    forward: { tr: "İleri", en: "Forward" },
    back: { tr: "Geri", en: "Back" },
    left: { tr: "Sola", en: "Left" },
    right: { tr: "Sağa", en: "Right" },
    stop: { tr: "Dur", en: "Stop" },
  },
  projects: {
    title: { tr: "Projeler", en: "Projects" },
    open: { tr: "Şemasına ve koduna bak", en: "See the schematic and code" },
    all: { tr: "Bütün projeler", en: "All projects" },
    parts: { tr: "Parçalar", en: "Parts" },
    how: { tr: "Nasıl çalışıyor", en: "How it works" },
    schematic: { tr: "Devre şeması", en: "Circuit schematic" },
    openImage: { tr: "Büyük aç", en: "Open full size" },
    code: { tr: "Arduino kodu", en: "Arduino code" },
    copyCode: { tr: "Kodu kopyala", en: "Copy code" },
    repository: { tr: "GitHub’da aç", en: "Open on GitHub" },
  },
  about: {
    title: { tr: "Hakkımda", en: "About me" },
    body: {
      tr: "Kütahya Dumlupınar Üniversitesi’nde okuyorum. Asıl alanım gömülü sistemler: motor sürücüler, sensörler, ekranlar ve bunları çalıştıran kod. Orion Robot Takımı’nda TEKNOFEST hazırlığı için robot kol ve örümcek robot üzerinde çalıştım. Yazılım tarafında Solidity ve Cairo ile akıllı kontratlar, Next.js ile de arayüzlerini yazıyorum.",
      en: "I study at Kütahya Dumlupınar University. My main field is embedded systems: motor drivers, sensors, displays, and the code that runs them. With the Orion Robot Team I worked on a robotic arm and a spider robot in preparation for TEKNOFEST. On the software side I write smart contracts in Solidity and Cairo, and their interfaces in Next.js.",
    },
  },
  skills: {
    title: { tr: "Neler kullanıyorum", en: "What I work with" },
  },
  experience: {
    title: { tr: "Deneyim ve eğitim", en: "Experience and education" },
    proof: { tr: "Sertifikayı doğrula", en: "Verify the certificate" },
  },
  contact: {
    title: { tr: "Bana yaz", en: "Write to me" },
    body: {
      tr: "Bir proje, staj ya da soru için bana e-posta atabilirsin.",
      en: "For a project, an internship, or a question, send me an email.",
    },
    copy: { tr: "Adresi kopyala", en: "Copy address" },
    copied: { tr: "Kopyalandı", en: "Copied" },
  },
  notFound: {
    title: { tr: "Bu sayfa yok", en: "This page doesn’t exist" },
    lcd: { tr: "404 Bu sayfa yok", en: "404 No such page" },
    body: {
      tr: "Adres değişmiş ya da yanlış yazılmış olabilir.",
      en: "The address may have changed or been mistyped.",
    },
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
