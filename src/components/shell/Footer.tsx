"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, prefersReduced } from "@/lib/gsap";
import { isLite } from "@/lib/perf";
import { scrollToTop } from "@/lib/lenis";
import { nav, projects, site } from "@/lib/site";
import TLink from "./TLink";
import Clock from "../ui/Clock";
import Barcode from "../ui/Barcode";
import Avatar from "../ui/Avatar";
import Magnetic from "../anim/Magnetic";
import SplitReveal from "../anim/SplitReveal";

const Parcels = dynamic(() => import("../three/Parcels"), { ssr: false });

/** Loads three.js only when the footer is about to scroll into view, and never in lite mode. */
function LazyParcels() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (isLite()) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setOn(true);
        io.disconnect();
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="h-full w-full">
      {on && <Parcels />}
    </div>
  );
}

export default function Footer({ face }: { face?: string }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReduced()) return;
      gsap.fromTo(
        "[data-giant] > span",
        { yPercent: 100 },
        {
          yPercent: 0,
          ease: "none",
          stagger: 0.04,
          scrollTrigger: { trigger: "[data-giant]", start: "top bottom", end: "bottom 96%", scrub: 0.8 },
        },
      );
    },
    { scope: ref },
  );

  const socials = [
    { label: "Email", href: `mailto:${site.email}` },
    site.linkedin && { label: "LinkedIn", href: site.linkedin },
    site.github && { label: "GitHub", href: site.github },
  ].filter(Boolean) as { label: string; href: string }[];

  const giant = `${site.first} ${site.last}`.toUpperCase();

  return (
    <footer ref={ref} className="no-print night relative overflow-hidden">
      <div className="wrap pt-24 md:pt-36">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-8 flex flex-wrap items-center gap-4">
              <Avatar src={face} size={56} ring />
              <div className="leading-tight">
                <p className="label text-ink/50">Checkout — 05</p>
                <p className="mt-1 text-[15px] font-medium">
                  {site.first} is available
                  <span className="ml-2 inline-block h-2 w-2 rounded-full bg-[#22c55e] align-middle" />
                </p>
              </div>
            </div>
            <SplitReveal
              as="h2"
              text="Got a store that should sell more?"
              accent={[5]}
              className="display max-w-[14ch] text-[clamp(44px,8vw,128px)]"
            />
          </div>
          <div className="relative self-center md:mr-10 md:self-auto">
            {/* 3D parcels orbiting the CTA */}
            <div className="pointer-events-none absolute -inset-[75%] z-0">
              <LazyParcels />
            </div>
            <Magnetic strength={0.4} className="relative z-10">
              <TLink
                href="/contact"
                data-cursor="Let's go"
                className="group relative flex h-40 w-40 items-center justify-center overflow-hidden rounded-full bg-accent text-accent-ink md:h-48 md:w-48"
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-ink transition-transform duration-700 [transition-timing-function:cubic-bezier(.7,0,.2,1)] group-hover:translate-y-0" />
                <span className="relative text-center text-lg font-semibold leading-tight transition-colors duration-500 group-hover:text-paper">
                  Let&apos;s talk
                  <br />
                  <span className="serif text-2xl italic">→</span>
                </span>
              </TLink>
            </Magnetic>
          </div>
        </div>

        <div className="my-14 border-t border-dashed border-ink/25" />

        <div className="grid grid-cols-2 gap-10 text-[15px] md:grid-cols-4">
          <div>
            <p className="label mb-4 text-ink/45">Pages</p>
            <ul className="space-y-2">
              {nav.map((n) => (
                <li key={n.href}>
                  <TLink href={n.href} className="group inline-flex">
                    <span className="roll">
                      <span>{n.label}</span>
                      <span className="text-accent">{n.label}</span>
                    </span>
                  </TLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label mb-4 text-ink/45">Recent work</p>
            <ul className="space-y-2">
              {projects.slice(0, 5).map((p) => (
                <li key={p.slug}>
                  <TLink href={`/work/${p.slug}`} className="group inline-flex">
                    <span className="roll">
                      <span>{p.name}</span>
                      <span className="text-accent">{p.name}</span>
                    </span>
                  </TLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label mb-4 text-ink/45">Elsewhere</p>
            <ul className="space-y-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group inline-flex">
                    <span className="roll">
                      <span>{s.label} ↗</span>
                      <span className="text-accent">{s.label} ↗</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label mb-4 text-ink/45">Local time</p>
            <p className="font-mono text-2xl">
              <Clock withZone={false} />
            </p>
            <p className="mt-1 text-ink/55">{site.location} · IST</p>
            <Barcode seed={site.name} className="mt-6 h-10 w-40 text-ink/70" />
          </div>
        </div>
      </div>

      <div className="wrap mt-20 [container-type:inline-size]">
        <div data-giant className="display flex justify-between overflow-hidden whitespace-nowrap pb-[0.02em] text-[length:11.2cqi] leading-[0.84] text-ink">
          {giant.split("").map((c, i) => (
            <span key={i} className="inline-block">
              {c === " " ? " " : c}
            </span>
          ))}
        </div>
      </div>

      <div className="wrap flex flex-col gap-3 py-6 text-[13px] text-ink/55 md:flex-row md:items-center md:justify-between">
        <span>© {new Date().getFullYear()} {site.name}. Built with Next.js, GSAP &amp; Three.js.</span>
        <button type="button" onClick={() => scrollToTop()} className="group inline-flex items-center gap-2 self-start text-ink md:self-auto">
          <span className="roll">
            <span>Back to top</span>
            <span className="text-accent">Back to top</span>
          </span>
          <span className="transition-transform duration-500 group-hover:-translate-y-1">↑</span>
        </button>
      </div>
    </footer>
  );
}
