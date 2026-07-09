import type { LocalizedString } from "@/lib/i18n/types";

export const profile = {
  name: "Emirhan Yıldız",
  email: "yildiz.emrhn@gmail.com",
  avatar: "/profil.jpg",
  cvPath: "/cv.pdf",
  github: "https://github.com/emrhnyz",
  linkedin: "https://linkedin.com/in/emirhan-yildiz25",
  location: {
    tr: "Türkiye",
    en: "Turkey",
  } satisfies LocalizedString,
};
