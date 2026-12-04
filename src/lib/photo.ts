import fs from "node:fs";
import path from "node:path";

const IMG = /\.(jpe?g|png|webp|avif)$/i;

/**
 * Abhishek's portrait. Drop a file named abhishek.jpg / .jpeg / .png / .webp
 * into /public and it shows up in the hero, intro and about page.
 * Server-only (reads the filesystem at build time).
 */
export function getPhoto(): string | undefined {
  for (const ext of ["jpg", "jpeg", "png", "webp"]) {
    if (fs.existsSync(path.join(process.cwd(), "public", `abhishek.${ext}`))) return `/abhishek.${ext}`;
  }
  return undefined;
}

function find(base: string): string | undefined {
  for (const ext of ["webp", "jpg", "jpeg", "png"]) {
    if (fs.existsSync(path.join(process.cwd(), "public", `${base}.${ext}`))) return `/${base}.${ext}`;
  }
  return undefined;
}

export type Photos = { full?: string; bust?: string; face?: string };

/**
 * All portrait variants:
 *  - abhishek.jpg       full-length (About page)
 *  - abhishek-bust.webp waist-up crop (hero, intro, contact)
 *  - abhishek-face.webp square head-and-shoulders (avatars)
 * Each falls back to the next best one that exists.
 */
export function getPhotos(): Photos {
  const full = find("abhishek");
  const bust = find("abhishek-bust") ?? full;
  const face = find("abhishek-face") ?? bust;
  return { full, bust, face };
}

/**
 * Screenshots for a project's case-study gallery: every image inside
 * /public/projects/<slug>/, sorted by file name (1.webp, 2.webp, ...).
 * Add or remove files there — no code changes needed.
 */
export function getGallery(slug: string): string[] {
  const dir = path.join(process.cwd(), "public", "projects", slug);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => IMG.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((f) => `/projects/${slug}/${f}`);
}
