import { ImageResponse } from "next/og";
import { projects, site } from "@/lib/site";

export const alt = `eCommerce case study by ${site.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug) ?? projects[0];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: p.tone.bg,
          color: p.tone.fg,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, letterSpacing: 2, opacity: 0.75 }}>
          <div>{`${p.platform} · ${p.category}`.toUpperCase()}</div>
          <div>{p.year.toUpperCase()}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 128, fontWeight: 700, lineHeight: 1, letterSpacing: -4 }}>{p.name}</div>
          <div style={{ marginTop: 28, fontSize: 34, lineHeight: 1.3, maxWidth: 980, opacity: 0.85 }}>{p.summary}</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, opacity: 0.75 }}>{`${site.name} — ${p.role}`}</div>
      </div>
    ),
    size,
  );
}
