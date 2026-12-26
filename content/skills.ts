import type { LocalizedString } from "@/lib/i18n/types";

export type SkillCategory = {
  id: string;
  title: LocalizedString;
  description: LocalizedString;
  items: LocalizedString[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "embedded",
    title: { tr: "Gömülü Sistemler", en: "Embedded Systems" },
    description: {
      tr: "Mikrodenetleyiciye bağlı motor, sensör ve ekranları çalıştıran kodu yazıyorum.",
      en: "I write the code that runs motors, sensors, and displays on microcontrollers.",
    },
    items: [
      { tr: "Arduino", en: "Arduino" },
      { tr: "ESP32", en: "ESP32" },
      { tr: "C / C++", en: "C / C++" },
      { tr: "I2C ve Bluetooth", en: "I2C and Bluetooth" },
      { tr: "sensör entegrasyonu", en: "sensor integration" },
    ],
  },
  {
    id: "electronics",
    title: { tr: "Elektronik Tasarım", en: "Electronics Design" },
    description: {
      tr: "Şemayı çiziyor, prototipi kurup lehimliyor ve test ediyorum.",
      en: "I draw the schematic, then build, solder, and test the prototype.",
    },
    items: [
      { tr: "Devre şeması", en: "Circuit schematics" },
      { tr: "PCB prototipleme", en: "PCB prototyping" },
      { tr: "motor sürücüleri", en: "motor drivers" },
      { tr: "güç regülasyonu", en: "power regulation" },
    ],
  },
  {
    id: "software",
    title: { tr: "Yazılım Geliştirme", en: "Software Development" },
    description: {
      tr: "Python ile masaüstü araçları, Next.js ve React ile web uygulamaları yapıyorum.",
      en: "I make desktop tools with Python and web apps with Next.js and React.",
    },
    items: [
      { tr: "Python", en: "Python" },
      { tr: "TypeScript", en: "TypeScript" },
      { tr: "Next.js ve React", en: "Next.js and React" },
      { tr: "C#", en: "C#" },
    ],
  },
  {
    id: "web3",
    title: { tr: "Web3 & Blockchain", en: "Web3 & Blockchain" },
    description: {
      tr: "Akıllı kontratları yazıp test ediyor, cüzdanla çalışan arayüzlerini geliştiriyorum.",
      en: "I write and test smart contracts and build the wallet-connected interfaces for them.",
    },
    items: [
      { tr: "Solidity", en: "Solidity" },
      { tr: "Cairo / Starknet", en: "Cairo / Starknet" },
      { tr: "Hardhat ve Foundry", en: "Hardhat and Foundry" },
      { tr: "wagmi / viem", en: "wagmi / viem" },
    ],
  },
];
