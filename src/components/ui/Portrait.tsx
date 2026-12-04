import Image from "next/image";
import { site } from "@/lib/site";
import Barcode from "./Barcode";

/** Photo of Abhishek, or a styled monogram until a photo is added. */
export default function Portrait({
  photo,
  sizes = "(min-width: 1024px) 420px, 60vw",
  priority = false,
  imgProps = {},
}: {
  photo?: string;
  sizes?: string;
  priority?: boolean;
  imgProps?: Record<string, string>;
}) {
  if (photo) {
    return (
      <Image
        src={photo}
        alt={`Portrait of ${site.name}`}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover object-[50%_20%]"
        {...imgProps}
      />
    );
  }
  return (
    <div className="absolute inset-0 overflow-hidden bg-[linear-gradient(160deg,#13281f_0%,#0a1712_60%,#06100c_100%)] text-[#eaf0e4]" {...imgProps}>
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: "repeating-linear-gradient(-45deg, currentColor 0 1.5px, transparent 1.5px 18px)" }}
      />
      <div className="absolute -right-[30%] -top-[20%] aspect-square w-[90%] rounded-full border border-[#ffd23f]/25" />
      <div className="absolute -right-[12%] -top-[4%] aspect-square w-[55%] rounded-full bg-[#ffd23f]/10" />
      <div className="absolute inset-0 flex flex-col justify-center p-[10%]">
        <span className="display text-[clamp(96px,14vw,190px)] leading-[0.8] text-[#ffd23f]">{site.initials}</span>
        <span className="label mt-4 text-[#eaf0e4]/60">{site.name}</span>
        <Barcode seed={site.name} className="mt-4 h-8 w-32 text-[#eaf0e4]/50" />
      </div>
    </div>
  );
}
