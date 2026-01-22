export interface Project {
  title: string;
  status: string;
  description: string;
  githubUrl?: string; // GitHub linki (isteğe bağlı)
  codePath?: string;  // public klasöründeki kod dosyasının yolu
  images: string[];
  hardware: string[];
  software: string[];
  schematicImg?: string; // Şema görselinin yolu
  schematicDesc: string;
}

export const projectsData: Record<string, Project> = {
  "embedded-proto": {
    title: "Bluetooth controlled car with LCD and OLED screen",
    status: "Prototype",
    description: "It is driven with L293D motor driver using 2 front wheels and one caster wheel using Arduino Uno board. It is controlled via Bluetooth with HC06 Bluetooth module on it. The LCD screen and OLED screen on the front communicate with Arduino Uno via I2C. Current control is provided with LM2596 Power Module and arranged as desired. ",
    githubUrl: "https://github.com/emrhnyz/bluetooth-car-arduino", // Projenin GitHub linki
    images: [
      "/projeler/work1pic1.jpg"
    ],
    hardware: ["Arduino", "HC06", "LCD", "L293D"],
    software: ["Arduino IDE"],
    schematicImg: "/sematik/blcdsema.jpg",
    schematicDesc: "[ SENSOR_PROTOTYPE_SCHEMATIC_V1 ]",
    codePath: "/codes/bluetoothcar.ino"
  },
  "python-automation": {
    title: "Python Otomasyon Botları",
    status: "Active",
    description: "İş süreçlerini hızlandıran ve tekrarlayan görevleri otomatize eden özel Python scriptleri ve bot yazılımlarıdır.",
    githubUrl: "https://github.com/emrhnyz/python-automation", // Projenin GitHub linki
    images: [
      "https://images.unsplash.com/photo-1551288049-bbbda536339a?q=80&w=1200"
    ],
    hardware: ["Local Server", "Raspberry Pi"],
    software: ["Python", "Selenium", "Pandas"],
    schematicDesc: "[ BOT_WORKFLOW_DIAGRAM ]",
    codePath: `def start_automation():
    print("Automation sequence initiated...")`
  }
};