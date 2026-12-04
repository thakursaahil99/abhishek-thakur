import Image from "next/image";
import { site } from "@/lib/site";

/** Round headshot; falls back to the AT monogram when there's no photo. */
export default function Avatar({
  src,
  size = 36,
  className = "",
  ring = false,
}: {
  src?: string;
  size?: number;
  className?: string;
  ring?: boolean;
}) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-ink font-mono font-bold text-paper ${
        ring ? "ring-2 ring-accent ring-offset-2 ring-offset-paper" : ""
      } ${className}`}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.33) }}
    >
      {src ? (
        <Image src={src} alt={site.name} fill sizes={`${size * 2}px`} className="object-cover object-top" />
      ) : (
        site.initials
      )}
    </span>
  );
}
