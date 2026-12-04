import type { Metadata } from "next";
import { site } from "@/lib/site";

/**
 * Per-page metadata. Next.js replaces (not merges) a parent's `openGraph` / `twitter`
 * objects, so every page re-states the shared fields here.
 * Pass `image: false` when the route has its own opengraph-image file.
 */
export function pageMeta({
  path,
  title,
  description,
  type = "website",
  image = true,
}: {
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
  image?: boolean;
}): Metadata {
  const full = `${title} · ${site.name}`;
  // Leave `images` out entirely (not undefined) so a route's own opengraph-image still applies.
  const images = image
    ? { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name} — ${site.roleLong}` }] }
    : {};
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type, url: path, siteName: `${site.name} Portfolio`, locale: "en_IN", title: full, description, ...images },
    twitter: { card: "summary_large_image", title: full, description, ...images },
  };
}
