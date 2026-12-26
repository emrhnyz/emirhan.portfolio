# emirhanyildiz.com

Personal portfolio of Emirhan Yıldız, Electrical & Electronics Engineering student. Available in Turkish (`/tr`) and English (`/en`).

**Live:** https://www.emirhanyildiz.com

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4
- No animation or 3D library: the car on the home page is an SVG moved by a small simulation

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serves the production build |
| `npm run lint` | ESLint |

## Structure

```text
app/
  [locale]/            Pages, layout and 404 for each language
  sitemap.ts, robots.ts
components/hero.tsx    The drivable car: commands, speeds and wheels follow bluetoothcar.ino
components/lcd.tsx     The 16x2 display, drawn from the characters in lib/lcd-font.ts
components/            Header, footer, project blocks
content/               Profile, skills, experience and projects
lib/i18n/              Languages and interface text
lib/seo.ts             Page titles, share previews, language links
public/
  codes/               Source files shown on project pages
  projeler/            Project photos
  sematik/             Circuit schematics
  og/                  Share preview images
proxy.ts               Redirects to the default language
```

## Add the CV

Put the file at `public/cv.pdf`. The CV link on the home page appears when the file is there.

## Add a project

1. Create a file in `content/projects/`, using `embedded-proto.ts` as the example.
2. Add it to the array in `content/projects/index.ts`.
3. Put photos in `public/projeler/`, schematics in `public/sematik/` and source files in `public/codes/`.

The project page, the sitemap entry and the share preview are generated from that file.
