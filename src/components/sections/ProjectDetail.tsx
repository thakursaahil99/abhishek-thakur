"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReduced } from "@/lib/gsap";
import { onReady } from "@/lib/ready";
import { projects, site, type Project } from "@/lib/site";
import Cover from "../ui/Cover";
import Barcode from "../ui/Barcode";
import TLink from "../shell/TLink";
import SplitReveal from "../anim/SplitReveal";
import Reveal from "../anim/Reveal";
import Magnetic from "../anim/Magnetic";
import Gallery from "./Gallery";

export default function ProjectDetail({ project: p, next, gallery = [] }: { project: Project; next: Project; gallery?: string[] }) {
  const ref = useRef<HTMLElement>(null);
  const index = projects.findIndex((x) => x.slug === p.slug);

  useGSAP(
    () => {
      const frame = ref.current!.querySelector<HTMLElement>("[data-frame]");
      const inner = ref.current!.querySelector<HTMLElement>("[data-frame-inner]");
      if (prefersReduced()) return;
      gsap.set(frame, { clipPath: "inset(18% 10% 0% 10% round 28px)" });
      gsap.set(inner, { scale: 1.25 });
      const off = onReady(() => {
        gsap.to(frame, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.6, ease: "expo.inOut", delay: 0.3 });
        gsap.to(inner, { scale: 1.1, duration: 1.8, ease: "expo.out", delay: 0.3 });
      });
      gsap.to(inner, {
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: frame, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.fromTo(
        "[data-next-name]",
        { xPercent: 20 },
        { xPercent: -10, ease: "none", scrollTrigger: { trigger: "[data-next]", start: "top bottom", end: "bottom top", scrub: true } },
      );
      return off;
    },
    { scope: ref, dependencies: [p.slug] },
  );

  const meta = [
    ["Client", p.client],
    ["Role", p.role],
    ["Year", p.year],
    ["Platform", p.platform],
  ];

  return (
    <article ref={ref}>
      <header className="wrap pb-12 pt-32 md:pt-40">
        <Reveal className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <TLink href="/work" className="group inline-flex items-center gap-2 text-[14px] font-medium">
            <span className="transition-transform duration-500 group-hover:-translate-x-1">←</span>
            <span className="roll">
              <span>All work</span>
              <span className="text-accent">All work</span>
            </span>
          </TLink>
          <span className="label text-muted">
            Case {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} · {p.category}
          </span>
        </Reveal>

        <SplitReveal as="h1" trigger="ready" text={p.name} className="display text-[clamp(64px,13vw,230px)]" />

        <div className="mt-10 grid gap-10 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-6" delay={0.25}>
            <p className="text-[clamp(19px,1.8vw,26px)] leading-snug">{p.summary}</p>
          </Reveal>
          <Reveal className="flex md:col-span-4 md:col-start-9 md:justify-end" delay={0.35}>
            {p.url ? (
              <Magnetic>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="Visit"
                  className="group relative inline-flex h-14 items-center gap-3 overflow-hidden rounded-full bg-ink px-7 text-[15px] font-semibold text-paper"
                >
                  <span className="absolute inset-0 translate-y-full bg-accent transition-transform duration-500 [transition-timing-function:cubic-bezier(.7,0,.2,1)] group-hover:translate-y-0" />
                  <span className="relative">Visit live store</span>
                  <span className="relative transition-transform duration-500 group-hover:rotate-45">↗</span>
                </a>
              </Magnetic>
            ) : (
              <span className="label rounded-full border border-line px-4 py-3 text-muted">Client project · link on request</span>
            )}
          </Reveal>
        </div>

        <Reveal stagger={0.08} className="mt-14 grid grid-cols-2 border-y border-dashed border-line md:grid-cols-4">
          {meta.map(([k, v], i) => (
            <div key={k} className={`py-5 ${i % 2 === 1 ? "pl-5" : "pr-5"} md:px-0 ${i > 0 ? "md:border-l md:border-dashed md:border-line md:pl-6" : ""}`}>
              <p className="label text-muted">{k}</p>
              <p className="mt-2 text-lg font-medium">{v}</p>
            </div>
          ))}
        </Reveal>
      </header>

      <div className="wrap">
        <div data-frame className="relative aspect-[16/10] overflow-hidden rounded-[28px] md:aspect-[16/9]">
          <div data-frame-inner className="absolute inset-0">
            <Cover project={p} priority className="h-full w-full" sizes="100vw" />
          </div>
        </div>
      </div>

      <section className="wrap grid gap-14 py-28 md:grid-cols-12 md:py-36">
        <div className="md:col-span-5">
          <p className="label mb-5 text-muted">01 — The brief</p>
          <Reveal>
            <p className="text-[clamp(22px,2.3vw,34px)] font-medium leading-[1.2] tracking-[-0.02em]">{p.brief}</p>
          </Reveal>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <p className="label mb-5 text-muted">02 — The approach</p>
          <Reveal>
            <p className="text-[17px] leading-relaxed text-muted">{p.approach}</p>
          </Reveal>
        </div>
      </section>

      <section className="wrap grid gap-14 pb-28 md:grid-cols-12 md:pb-36">
        <div className="md:col-span-7">
          <p className="label mb-6 text-muted">03 — What I shipped</p>
          <Reveal as="ol" stagger={0.08} className="border-t border-line">
            {p.highlights.map((h, i) => (
              <li key={h} className="group flex items-baseline gap-6 border-b border-line py-5 transition-[padding] duration-500 hover:pl-3">
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[clamp(18px,1.7vw,24px)] font-medium tracking-[-0.015em]">{h}</span>
              </li>
            ))}
          </Reveal>
        </div>

        <Reveal className="md:col-span-4 md:col-start-9">
          <div className="relative rounded-2xl bg-card p-6 font-mono text-[13px] shadow-[0_30px_60px_-35px_rgba(0,0,0,.45)]">
            <div className="text-center">
              <p className="label">Receipt</p>
              <p className="mt-1 text-muted">#{site.initials}-{p.slug.toUpperCase()}</p>
            </div>
            <div className="my-4 border-t border-dashed border-line" />
            {p.stack.map((g) => (
              <div key={g.group} className="mb-4">
                <p className="label mb-2 text-muted">{g.group}</p>
                {g.items.map((s) => (
                  <p key={s} className="flex items-baseline gap-2">
                    <span>{s}</span>
                    <span className="flex-1 border-b border-dotted border-line" />
                    <span className="text-accent">✓</span>
                  </p>
                ))}
              </div>
            ))}
            <div className="my-4 border-t border-dashed border-line" />
            <p className="flex justify-between">
              <span>Shipped items</span>
              <span>{String(p.highlights.length).padStart(2, "0")}</span>
            </p>
            <p className="flex justify-between">
              <span>Status</span>
              <span className="text-[#16a34a]">{p.year === "Ongoing" ? "In progress" : "Live"}</span>
            </p>
            <Barcode seed={p.slug} className="mt-6 h-12 w-full text-ink" />
            <p className="mt-2 text-center text-[11px] text-muted">Thank you for scrolling</p>
          </div>
        </Reveal>
      </section>

      <Gallery images={gallery} name={p.name} url={p.url} />

      <TLink
        href={`/work/${next.slug}`}
        data-next
        data-cursor="Next"
        className="group relative block overflow-hidden"
        style={{ background: next.tone.bg, color: next.tone.fg }}
      >
        <div className="wrap relative z-10 py-20 md:py-28">
          <p className="label opacity-70">Next in cart →</p>
          <p data-next-name className="display mt-6 whitespace-nowrap text-[clamp(72px,15vw,260px)]">
            {next.name}
            <span className="serif italic"> →</span>
          </p>
          <p className="mt-4 max-w-[48ch] opacity-75">{next.summary}</p>
        </div>
        <div className="absolute inset-0 origin-bottom scale-y-0 bg-black/20 transition-transform duration-700 [transition-timing-function:cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100" />
      </TLink>
    </article>
  );
}
