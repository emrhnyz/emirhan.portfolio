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
    tr: "Telefondan Bluetooth ile sürülen, LCD ve OLED ekranlı Arduino Uno araba.",
    en: "An Arduino Uno car driven from a phone over Bluetooth, with LCD and OLED screens.",
  },
  description: {
    tr: "Telefon tek harflik bir komut gönderir, HC-06 bunu Arduino Uno’ya iletir. Uno, L293D üzerinden iki ön tekerleği ayrı ayrı döndürür; arkada serbest dönen bir sarhoş teker var. Dönüşlerde tekerlekler ters yöne çalışır, araba olduğu yerde döner. Öndeki LCD ve OLED ekranlar Uno’ya I2C ile bağlı. Motorların beslemesi LM2596 voltaj düşürücü (buck) regülatörden gelir.",
    en: "The phone sends a one-letter command and the HC-06 passes it to the Arduino Uno. Through the L293D, the Uno drives the two front wheels separately; a caster wheel supports the rear. To turn, the wheels run in opposite directions and the car spins on the spot. The LCD and OLED at the front are connected to the Uno over I2C. The motors are powered through an LM2596 step-down (buck) voltage regulator.",
  },
  hardware: ["Arduino Uno", "HC-06", "LCD I2C", "OLED", "L293D", "LM2596"],
  software: ["Arduino IDE", "C/C++"],
  schematicDesc: {
    tr: "Bluetooth arabanın devre şeması",
    en: "Circuit schematic of the Bluetooth car",
  },
  parts: [
    {
      name: "HC-06",
      at: [35.3, 46],
      role: { tr: "Telefondan gelen komutları alır", en: "Receives commands from the phone" },
    },
    {
      name: "Arduino Uno",
      at: [51, 48.5],
      role: { tr: "Komutları okur, motorları ve ekranları yönetir", en: "Reads the commands, runs the motors and displays" },
    },
    {
      name: "L293D",
      at: [45, 60],
      role: { tr: "İki motorun yönünü ve hızını sürer", en: "Drives the direction and speed of both motors" },
    },
    {
      name: "LM2596",
      at: [55, 56],
      role: { tr: "Pil voltajını düşürüp motorları besler", en: "Steps the battery voltage down for the motors" },
    },
    {
      name: "4 × 1.5 V",
      at: [66, 62],
      role: { tr: "Motorların pilleri", en: "Batteries for the motors" },
    },
    {
      name: "LCD 16×2",
      at: [79, 74],
      role: { tr: "Adımı ve atan kalpleri gösterir", en: "Shows my name and the beating hearts" },
    },
    {
      name: "OLED SSD1306",
      role: { tr: "128×64 ikinci ekran", en: "Second display, 128×64" },
    },
  ],
  tables: [
    {
      title: { tr: "Bluetooth komutları", en: "Bluetooth commands" },
      rows: [
        ["F", { tr: "İleri", en: "Forward" }],
        ["B", { tr: "Geri", en: "Backward" }],
        ["L", { tr: "Sola dön", en: "Turn left" }],
        ["R", { tr: "Sağa dön", en: "Turn right" }],
        ["S", { tr: "Dur", en: "Stop" }],
        ["0 – 4", { tr: "Hız: PWM 0, 100, 150, 200, 255", en: "Speed: PWM 0, 100, 150, 200, 255" }],
      ],
    },
    {
      title: { tr: "Arduino bağlantıları", en: "Arduino pins" },
      rows: [
        ["D7, D6", { tr: "Sol ön motorun yönü (L293D)", en: "Left front motor direction (L293D)" }],
        ["D5, D4", { tr: "Sağ ön motorun yönü (L293D)", en: "Right front motor direction (L293D)" }],
        ["D11", { tr: "İki motorun hızı (PWM)", en: "Speed of both motors (PWM)" }],
        ["D2, D3", { tr: "HC-06 (RX, TX)", en: "HC-06 (RX, TX)" }],
        ["A4, A5", { tr: "LCD ve OLED (I2C)", en: "LCD and OLED (I2C)" }],
      ],
    },
  ],
};
