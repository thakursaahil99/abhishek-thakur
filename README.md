# Abhishek Thakur — Portfolio

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · GSAP + ScrollTrigger · Lenis · Motion · Three.js / React Three Fiber.

Theme: **Emerald Night & Sunflower** (dark by default, sage/emerald light mode via the toggle).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Edit content

All text, projects, journey, skills and contact details live in **`src/lib/site.ts`**.
Lines marked `TODO` are placeholders to replace:

- `email`, `phone`, `github`, `linkedin`, `url`, `location`
- Job title at Technodeft (`journey[0].title`)
- BCA college / university name (`journey[2].place`)
- Project years, and live URLs for Raintree and Meraj Couture
- New stack list for the résumé (`newStack`)

## Photos

- **Abhishek's photo:** save it as `public/abhishek.jpg` (or .png / .webp). It appears automatically in the hero, the intro card and the About page. Until then a styled "AT" card is shown.
- **Project galleries:** every image in `public/projects/<slug>/` (sorted 1, 2, 3…) shows in that case study's "Inside the build" gallery, with a click-to-expand lightbox. Add or remove files; no code changes needed. Rebuild after adding files.
  - SanDisk, Western Digital, PlantShed: 4 screenshots each (captured from the live sites)
  - Dell Store, Raintree, Meraj Couture: 1 image each. Add more screenshots to their folders.
- **Cover image** for each project is the `image` field in `src/lib/site.ts`.

## Pages

`/` home · `/work` all work · `/work/[slug]` case studies · `/about` · `/resume` (print → Save as PDF) · `/contact`
