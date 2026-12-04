import Image from "next/image";
import type { Project } from "@/lib/site";
import Barcode from "./Barcode";

/**
 * Project cover: the real screenshot when there is one, otherwise a
 * typographic "shipping label" poster in the project's tone.
 */
export default function Cover({
  project,
  sizes = "(min-width: 768px) 60vw, 100vw",
  priority = false,
  className = "",
  imgClassName = "",
}: {
  project: Project;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  if (project.image) {
    return (
      <div className={`relative overflow-hidden ${className}`} style={{ background: project.tone.bg }}>
        <Image
          src={project.image}
          alt={`${project.name} storefront`}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover object-top ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: project.tone.bg, color: project.tone.fg }}
      role="img"
      aria-label={`${project.name} — ${project.platform} project`}
    >
      <div className={`absolute inset-0 ${imgClassName}`}>
        {/* stripes */}
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: `repeating-linear-gradient(-45deg, currentColor 0 2px, transparent 2px 22px)`,
          }}
        />
        {/* concentric rings */}
        <div className="absolute -right-[12%] -top-[20%] aspect-square w-[70%] rounded-full border-[1.5px] border-current opacity-25" />
        <div className="absolute -right-[4%] -top-[8%] aspect-square w-[50%] rounded-full border-[1.5px] border-current opacity-25" />
        <div className="absolute right-[6%] top-[4%] aspect-square w-[28%] rounded-full bg-current opacity-10" />

        <div className="absolute inset-0 flex flex-col justify-between p-[6%]">
          <div className="label flex justify-between opacity-80">
            <span>{project.platform}</span>
            <span>{project.year}</span>
          </div>
          <div>
            <p className="display text-[clamp(36px,7vw,110px)] leading-[0.85]">{project.name}</p>
            <div className="mt-[5%] flex items-end justify-between gap-6">
              <p className="label max-w-[26ch] opacity-75">{project.category} · {project.role}</p>
              <Barcode seed={project.slug} className="h-8 w-28 opacity-80" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
