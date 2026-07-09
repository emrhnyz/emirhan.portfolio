import type { Project } from "./types";

export const embeddedProto: Project = {
  slug: "embedded-proto",
  featured: true,
  category: "hardware",
  year: 2024,
  thumbnail: "/projeler/work1pic1.jpg",
  images: ["/projeler/work1pic1.jpg"],
  githubUrl: "https://github.com/emrhnyz/bluetooth-car-arduino",
  codePath: "/codes/bluetoothcar.ino",
  schematicImg: "/sematik/blcdsema.jpg",
  status: { tr: "Prototip", en: "Prototype" },
  title: {
    tr: "Bluetooth Kontrollü LCD/OLED Araba",
    en: "Bluetooth Controlled Car with LCD & OLED",
  },
  shortDescription: {
    tr: "Donanım ve yazılım entegrasyonlu gömülü sistem prototipi.",
    en: "Embedded system prototype with hardware-software integration.",
  },
  description: {
    tr: "L293D motor sürücü ile 2 ön tekerlek ve bir caster tekerlek kullanılarak Arduino Uno kartı ile sürülen bir araçtır. Üzerindeki HC06 Bluetooth modülü ile kontrol edilir. Ön taraftaki LCD ve OLED ekranlar Arduino Uno ile I2C üzerinden haberleşir. LM2596 güç modülü ile akım kontrolü sağlanmıştır.",
    en: "A vehicle driven by Arduino Uno using an L293D motor driver with 2 front wheels and one caster wheel. Controlled via Bluetooth with an HC06 module. LCD and OLED screens on the front communicate with Arduino Uno over I2C. Current control is provided with an LM2596 power module.",
  },
  hardware: ["Arduino Uno", "HC-06", "LCD I2C", "OLED", "L293D", "LM2596"],
  software: ["Arduino IDE", "C/C++"],
  schematicDesc: {
    tr: "Bluetooth araba devre şeması — v1",
    en: "Bluetooth car circuit schematic — v1",
  },
};
