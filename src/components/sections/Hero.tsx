"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, prefersReduced } from "@/lib/gsap";
import { onReady } from "@/lib/ready";
import { getLenis } from "@/lib/lenis";
import { site } from "@/lib/site";
import Barcode from "../ui/Barcode";
import Magnetic from "../anim/Magnetic";

/*
 * "Cover story" hero — the portfolio opens like a magazine cover.
 * The photo's white wall *is* the cover background, the name sits in the
 * empty wall space, with masthead, cover lines, a sticker and a barcode.
 * Colours here are fixed (not themed) because the cover is always paper-light.
 */

const INK = "#0c2219";
const EMERALD = "#0f7a4f";
const WALL = "#eeeae6";

function Chars({ text }: { text: string }) {
  return (
    <>
      {text.split("").map((c, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.04em] align-bottom">
          <span data-ch className="inline-block" style={{ transform: "translateY(110%)" }}>
            {c}
          </span>
        </span>
      ))}
    </>
  );
}

export default function Hero({ photo }: { photo?: string }) {
  const ref = useRef<HTMLElement>(null);
  const year = new Date().getFullYear();

  useGSAP(
    () => {
      const root = ref.current!;
      const cover = root.querySelector<HTMLElement>("[data-cover]");
      const img = root.querySelector<HTMLElement>("[data-cover-img]");
      const chars = gsap.utils.toArray<HTMLElement>("[data-ch]");
      const fades = gsap.utils.toArray<HTMLElement>("[data-h-fade]");
      const lines = gsap.utils.toArray<HTMLElement>("[data-cover-line]");
      const sticker = root.querySelector<HTMLElement>("[data-sticker]");
      const bars = root.querySelectorAll<SVGRectElement>("[data-barcode] rect");

      if (prefersReduced()) {
        gsap.set(chars, { y: 0, yPercent: 0 });
        return;
      }

      gsap.set(cover, { clipPath: "inset(14% 12% 14% 12% round 40px)" });
      gsap.set(img, { scale: 1.35 });
      gsap.set(fades, { opacity: 0, y: 20 });
      gsap.set(lines, { opacity: 0, x: -30 });
      gsap.set(sticker, { scale: 0, rotate: -120 });
      gsap.set(bars, { scaleY: 0, transformOrigin: "50% 100%" });

      const off = onReady(() => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.to(cover, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.5, ease: "expo.inOut" }, 0)
          .to(img, { scale: 1, duration: 2.2, ease: "expo.out" }, 0.2)
          .to(chars, { y: 0, yPercent: 0, duration: 1.15, stagger: 0.04 }, 0.7)
          .to(fades, { opacity: 1, y: 0, duration: 0.9, stagger: 0.06 }, 0.9)
          .to(lines, { opacity: 1, x: 0, duration: 0.9, stagger: 0.1 }, 1.1)
          .to(sticker, { scale: 1, rotate: 0, duration: 1.1, ease: "back.out(1.7)" }, 1.3)
          .to(bars, { scaleY: 1, duration: 0.5, stagger: 0.012, ease: "power2.out" }, 1.4);
      });

      // Scroll: the cover sinks back like a page being turned; layers move at different speeds.
      const st = { trigger: root, start: "top top", end: "bottom top", scrub: true };
      gsap.to(cover, { scale: 0.9, ease: "none", scrollTrigger: st });
      gsap.to(img, { yPercent: 12, ease: "none", scrollTrigger: st });
      gsap.to("[data-name]", { yPercent: -40, ease: "none", scrollTrigger: st });

      // Mouse: photo and name drift in opposite directions for depth.
      const mm = gsap.matchMedia();
      mm.add("(pointer: fine)", () => {
        const ix = gsap.quickTo(img, "x", { duration: 1, ease: "power3.out" });
        const iy = gsap.quickTo(img, "y", { duration: 1, ease: "power3.out" });
        const nx = gsap.quickTo("[data-name]", "x", { duration: 1.2, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const x = e.clientX / window.innerWidth - 0.5;
          const y = e.clientY / window.innerHeight - 0.5;
          ix(x * 18);
          iy(y * 12);
          nx(-x * 14);
        };
        window.addEventListener("pointermove", move, { passive: true });
        return () => window.removeEventListener("pointermove", move);
      });

      return () => {
        off();
        mm.revert();
      };
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative px-[clamp(8px,1.1vw,18px)] pb-3 pt-[72px]">
      <div
        data-cover
        className="relative h-[calc(100svh-84px)] min-h-[600px] overflow-hidden rounded-[28px] md:min-h-[640px]"
        style={{ background: WALL, color: INK }}
      >
        {/* Photo — full width on phones, right half on larger screens */}
        <div className="absolute inset-0 overflow-hidden md:left-auto md:w-[58%] lg:w-[52%]">
          <div data-cover-img className="absolute inset-[-3%] will-change-transform">
            {photo && (
              <Image
                src={photo}
                alt={`${site.name}, ${site.roleLong}`}
                fill
                priority
                sizes="(min-width: 768px) 55vw, 100vw"
                className="object-cover object-[50%_8%]"
              />
            )}
          </div>
          {/* blend the photo's edges into the wall */}
          <div className="absolute inset-y-0 left-0 hidden w-2/5 md:block" style={{ background: `linear-gradient(90deg, ${WALL} 8%, transparent)` }} />
          <div className="absolute inset-x-0 bottom-0 h-[58%] md:h-[30%]" style={{ background: `linear-gradient(0deg, ${WALL} 18%, transparent)` }} />
        </div>

        {/* Masthead */}
        <div className="relative z-10 flex items-center justify-between gap-4 px-5 pt-5 md:px-9 md:pt-7">
          <p data-h-fade className="font-mono text-[10px] uppercase tracking-[0.3em] md:text-[11px]">
            The Storefront Issue
          </p>
          <p data-h-fade className="hidden font-mono text-[11px] uppercase tracking-[0.3em] sm:block">
            Vol. 04 · {year}
          </p>
          <p data-h-fade className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] md:text-[11px]">
            <span className="pulse h-2 w-2 rounded-full bg-[#16a34a]" />
            Available
          </p>
        </div>
        <div data-h-fade className="relative z-10 mx-5 mt-4 h-px md:mx-9" style={{ background: `${INK}33` }} />

        {/* Cover lines (left column, desktop) */}
        <div className="relative z-10 mt-8 hidden max-w-[300px] space-y-5 px-9 md:block lg:mt-12 [@media(max-height:780px)]:hidden!">
          <div data-cover-line>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em]" style={{ color: EMERALD }}>
              Exclusive
            </p>
            <p className="mt-1 text-[17px] font-semibold leading-tight">Inside the Dell store — and why it ships every week.</p>
          </div>
          <div data-cover-line>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em]" style={{ color: EMERALD }}>
              Also in this issue
            </p>
            <p className="mt-1 text-[15px] leading-snug opacity-75">SanDisk · Western Digital · PlantShed · Raintree · Meraj Couture</p>
          </div>
        </div>

        {/* Sticker */}
        <div data-sticker className="absolute right-4 top-20 z-20 md:right-[6%] md:top-[18%]">
          <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[#ffd23f] text-[#0c2219] shadow-[0_18px_40px_-12px_rgba(0,0,0,.45)] md:h-32 md:w-32">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-[spin_16s_linear_infinite]" aria-hidden>
              <defs>
                <path id="stk" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
              </defs>
              <text className="fill-current font-mono text-[9.5px] font-bold uppercase tracking-[0.22em]">
                <textPath href="#stk">Open to work · Freelance · </textPath>
              </text>
            </svg>
            <span className="display text-[22px] leading-none md:text-[30px]">4+</span>
            <span className="absolute bottom-[26%] font-mono text-[8px] font-bold uppercase tracking-[0.15em] md:text-[9px]">yrs</span>
          </div>
        </div>

        {/* Name block */}
        <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-5 md:px-9 md:pb-8">
          <div data-name className="md:w-[62%] lg:w-[56%] [container-type:inline-size]">
            <p data-h-fade className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] opacity-70">
              {site.roleLong} · {site.company}
            </p>
            <h1 className="display select-none whitespace-nowrap text-[length:20.4cqi]" aria-label={site.name}>
              <span className="block" aria-hidden>
                <Chars text={site.first.toUpperCase()} />
              </span>
              <span className="block" style={{ color: EMERALD }} aria-hidden>
                <Chars text={site.last.toUpperCase()} />
              </span>
            </h1>
            <p data-h-fade className="serif mt-3 text-[length:clamp(22px,5cqi,40px)] italic leading-[1.05]">
              builds stores people actually buy from.
            </p>
          </div>

          <div className="mt-5 flex items-end justify-between gap-4 md:absolute md:bottom-8 md:right-9 md:mt-0 md:flex-col md:items-end">
            <Magnetic>
              <button
                type="button"
                data-h-fade
                data-cursor="Read"
                onClick={() => {
                  const target = document.getElementById("intro");
                  const l = getLenis();
                  if (target && l) l.scrollTo(target, { duration: 1.6 });
                  else target?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group flex items-center gap-3 whitespace-nowrap rounded-full py-2 pl-4 pr-2 text-[13px] font-semibold text-[#eaf0e4] md:pl-5 md:text-[14px]"
                style={{ background: INK }}
              >
                Read the story
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ffd23f] text-[#0c2219] transition-transform duration-500 group-hover:translate-y-0.5">
                  ↓
                </span>
              </button>
            </Magnetic>
            <div data-h-fade className="flex items-end gap-3 rounded-lg bg-white/85 px-3 py-2 backdrop-blur">
              <div data-barcode>
                <Barcode seed={site.name} className="h-9 w-16 sm:w-24 md:h-11 md:w-28" />
              </div>
              <div className="whitespace-nowrap font-mono text-[9px] uppercase leading-tight tracking-[0.12em]">
                <p>Issue {year}</p>
                <p>₹0 · Free</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
