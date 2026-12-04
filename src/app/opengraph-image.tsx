import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.roleLong}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const photo = await readFile(join(process.cwd(), "public", "abhishek.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0a1712", color: "#eaf0e4" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, color: "#8b9d90", letterSpacing: 2 }}>
            <div style={{ width: 14, height: 14, borderRadius: 7, background: "#22c55e" }} />
            {site.available.toUpperCase()}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 104, fontWeight: 700, lineHeight: 1, letterSpacing: -3 }}>{site.first}</div>
            <div style={{ fontSize: 104, fontWeight: 700, lineHeight: 1, letterSpacing: -3 }}>{site.last}</div>
            <div style={{ marginTop: 28, fontSize: 36, color: "#ffd23f" }}>{site.roleLong}</div>
          </div>
          <div style={{ fontSize: 26, color: "#8b9d90" }}>Magento 2 · Adobe Experience Manager · Next.js</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width={420} height={630} style={{ objectFit: "cover", objectPosition: "top" }} />
      </div>
    ),
    size,
  );
}
