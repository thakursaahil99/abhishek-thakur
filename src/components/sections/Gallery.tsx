"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { gsap, useGSAP, prefersReduced } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import SplitReveal from "../anim/SplitReveal";

function Frame({ src, host, index, onOpen, wide }: { src: string; host: string; index: number; onOpen: () => void; wide?: boolean }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      data-shot
      data-cursor="Expand"
      className="group block w-full text-left"
      aria-label={`Open screenshot ${index + 1}`}
    >
      <div className="overflow-hidden rounded-[18px] border border-line bg-card shadow-[0_40px_80px_-50px_rgba(0,0,0,.7)] transition-transform duration-700 [transition-timing-function:cubic-bezier(.2,.7,.2,1)] group-hover:-translate-y-2">
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span className="flex-1 truncate rounded-full bg-paper-2 px-3 py-1 text-center font-mono text-[11px] text-muted">{host}</span>
          <span className="font-mono text-[11px] text-muted">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <div data-shot-mask className={`relative overflow-hidden ${wide ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
          <div data-shot-img className="absolute inset-[-6%_0]">
            <Image
              src={src}
              alt={`${host} — screenshot ${index + 1}`}
              fill
              sizes={wide ? "(min-width: 1024px) 1300px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
              className="object-cover object-top transition-transform duration-[1.2s] [transition-timing-function:cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>
    </button>
  );
}

/** "Inside the build" — screenshots in browser frames, with a lightbox. */
export default function Gallery({ images, name, url }: { images: string[]; name: string; url?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const host = url ? url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") : name.toLowerCase().replace(/\s+/g, "") + ".com";

  useGSAP(
    () => {
      if (prefersReduced()) return;
      gsap.utils.toArray<HTMLElement>("[data-shot]").forEach((shot) => {
        const mask = shot.querySelector("[data-shot-mask]");
        const img = shot.querySelector("[data-shot-img]");
        gsap.fromTo(
          shot,
          { opacity: 0, y: 80, rotate: 1.5 },
          { opacity: 1, y: 0, rotate: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: shot, start: "top 92%", once: true } },
        );
        gsap.fromTo(
          mask,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut", delay: 0.15, scrollTrigger: { trigger: shot, start: "top 92%", once: true } },
        );
        gsap.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: shot, start: "top bottom", end: "bottom top", scrub: true } });
      });
    },
    { scope: ref, dependencies: [images.join("|")] },
  );

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + images.length) % images.length)), [images.length]);

  useEffect(() => {
    if (open === null) return;
    getLenis()?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      getLenis()?.start();
    };
  }, [open, close, step]);

  if (!images.length) return null;
  const [first, ...rest] = images;

  return (
    <section ref={ref} className="wrap pb-28 md:pb-36">
      <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="label mb-5 text-muted">04 — Inside the build</p>
          <SplitReveal text={`${name}, screen by screen.`} accent={[name.split(" ").length + 2]} className="display text-[clamp(40px,6vw,96px)]" />
        </div>
        <p className="label text-muted">{String(images.length).padStart(2, "0")} screens · tap to expand</p>
      </div>

      <Frame src={first} host={host} index={0} wide onOpen={() => setOpen(0)} />
      {rest.length > 0 && (
        <div className="mt-6 grid gap-6 md:mt-8 md:grid-cols-2 md:gap-8">
          {rest.map((src, i) => (
            <div key={src} className={i % 2 === 1 ? "md:mt-24" : ""}>
              <Frame src={src} host={host} index={i + 1} onOpen={() => setOpen(i + 1)} />
            </div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {open !== null && (
          <motion.div
            key="lightbox"
            className="night fixed inset-0 z-[96] flex flex-col !bg-[#06100c]/95 p-4 backdrop-blur-md md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={`${name} screenshots`}
          >
            <div className="flex items-center justify-between pb-4" onClick={(e) => e.stopPropagation()}>
              <span className="label text-muted">
                {name} · {String(open + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
              </span>
              <button type="button" onClick={close} className="rounded-full border border-line px-4 py-2 text-sm text-ink hover:bg-ink hover:text-paper">
                Close ✕
              </button>
            </div>
            <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={open}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 0.96, x: 40 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.98, x: -40 }}
                  transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
                >
                  <Image src={images[open]} alt={`${name} — screenshot ${open + 1}`} fill sizes="100vw" className="object-contain" />
                </motion.div>
              </AnimatePresence>
            </div>
            {images.length > 1 && (
              <div className="flex justify-center gap-3 pt-4" onClick={(e) => e.stopPropagation()}>
                <button type="button" onClick={() => step(-1)} aria-label="Previous" className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-ink hover:bg-accent hover:text-accent-ink">
                  ←
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next" className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-ink hover:bg-accent hover:text-accent-ink">
                  →
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
