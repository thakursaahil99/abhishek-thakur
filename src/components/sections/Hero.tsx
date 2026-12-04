"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { gsap, useGSAP, prefersReduced } from "@/lib/gsap";
import { onReady } from "@/lib/ready";
import { getLenis } from "@/lib/lenis";
import { site } from "@/lib/site";
import Magnetic from "../anim/Magnetic";
import Portrait from "../ui/Portrait";

const Parcels = dynamic(() => import("../three/Parcels"), { ssr: false });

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
  const card = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current!;
      const chars = gsap.utils.toArray<HTMLElement>("[data-ch]");
      const fades = gsap.utils.toArray<HTMLElement>("[data-h-fade]");
      const stickers = gsap.utils.toArray<HTMLElement>("[data-sticker]");
      const frame = root.querySelector<HTMLElement>("[data-photo]");
      const img = root.querySelector<HTMLElement>("[data-photo-img]");
      const scene = root.querySelector<HTMLElement>("[data-scene]");

      if (prefersReduced()) {
        gsap.set(chars, { y: 0, yPercent: 0 });
        gsap.set([...fades, ...stickers, scene], { opacity: 1, y: 0, scale: 1 });
        return;
      }

      gsap.set(fades, { opacity: 0, y: 24 });
      gsap.set(stickers, { scale: 0, opacity: 0 });
      gsap.set(scene, { opacity: 0, scale: 0.8 });
      gsap.set(frame, { clipPath: "inset(100% 0% 0% 0% round 28px)" });
      gsap.set(img, { scale: 1.35 });

      const off = onReady(() => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.to(frame, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.4, ease: "expo.inOut" }, 0)
          .to(img, { scale: 1, duration: 1.8, ease: "expo.out" }, 0.25)
          .to(chars, { y: 0, yPercent: 0, duration: 1.2, stagger: 0.035 }, 0.2)
          .to(scene, { opacity: 1, scale: 1, duration: 1.6, ease: "expo.out" }, 0.5)
          .to(fades, { opacity: 1, y: 0, duration: 0.9, stagger: 0.07 }, 0.55)
          .to(stickers, { scale: 1, opacity: 1, duration: 0.8, stagger: 0.12, ease: "back.out(2)" }, 1.0);
      });

      // Scroll-out: name drifts apart, photo lifts away.
      const st = { trigger: root, start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-line='1']", { xPercent: -10, ease: "none", scrollTrigger: st });
      gsap.to("[data-line='2']", { xPercent: 8, ease: "none", scrollTrigger: st });
      gsap.to("[data-photo-wrap]", { yPercent: -14, rotate: -3, ease: "none", scrollTrigger: st });
      return off;
    },
    { scope: ref },
  );

  // Pointer tilt on the photo card (mouse only).
  const tilt = (e: React.PointerEvent) => {
    const el = card.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(el, { rotateY: x * 12, rotateX: -y * 12, duration: 0.6, ease: "power3.out" });
  };
  const untilt = () => card.current && gsap.to(card.current, { rotateY: 0, rotateX: 0, duration: 0.8, ease: "elastic.out(1,0.5)" });

  return (
    <section ref={ref} className="relative overflow-hidden pt-[68px]">
      <div className="wrap relative flex min-h-[calc(100svh-68px)] flex-col pb-8 pt-5">
        {/* top labels */}
        <div data-h-fade className="label relative z-20 flex flex-wrap items-center justify-between gap-3 text-muted">
          <span className="hidden sm:inline">Order #{site.initials}-2022 · Portfolio {new Date().getFullYear()}</span>
          <span className="flex items-center gap-2 rounded-full border border-line bg-card/70 px-3 py-1.5 text-ink backdrop-blur">
            <span className="pulse h-2 w-2 rounded-full bg-[#22c55e]" />
            {site.available}
          </span>
        </div>

        <div className="mt-8 grid flex-1 items-center gap-10 lg:mt-4 lg:grid-cols-12 lg:items-end lg:gap-12">
          {/* Photo + 3D parcels */}
          <div className="relative flex justify-center lg:order-2 lg:col-span-5 lg:justify-end lg:self-center">
            <div
              data-photo-wrap
              className="relative w-[min(62vw,300px)] md:w-[min(46vw,380px)] lg:w-[min(100%,420px,calc(60svh*0.8))]"
            >
              <div data-scene className="pointer-events-none absolute -inset-[46%] z-0">
                <Parcels />
              </div>

              <div className="relative z-10 [perspective:1000px]" onPointerMove={tilt} onPointerLeave={untilt} data-cursor="Hello">
                <div ref={card} className="relative [transform-style:preserve-3d]">
                  <div
                    data-photo
                    className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-line bg-card shadow-[0_50px_90px_-40px_rgba(0,0,0,.7)]"
                  >
                    <Portrait photo={photo} priority imgProps={{ "data-photo-img": "" }} />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/55 to-transparent" />
                    <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl bg-[#06100c]/70 px-4 py-3 text-[#eaf0e4] backdrop-blur-md">
                      <div className="min-w-0 leading-tight">
                        <p className="truncate text-[14px] font-semibold">{site.name}</p>
                        <p className="label truncate text-[10px] text-[#eaf0e4]/60">{site.role} · {site.company}</p>
                      </div>
                      <span className="pulse h-2.5 w-2.5 shrink-0 rounded-full bg-[#22c55e]" />
                    </div>
                  </div>

                  <span
                    data-sticker
                    className="label absolute -left-5 top-6 z-20 -rotate-[8deg] rounded-full bg-accent px-4 py-2 text-[11px] font-bold text-accent-ink shadow-lg md:-left-8"
                  >
                    Hi, I&apos;m {site.first}
                  </span>
                  <span
                    data-sticker
                    className="absolute -right-4 top-[46%] z-20 rotate-[7deg] rounded-2xl border border-line bg-card px-4 py-3 text-ink shadow-lg md:-right-7"
                  >
                    <span className="display block text-[28px] leading-none text-accent">4+</span>
                    <span className="label mt-1 block text-[9px] text-muted">yrs Magento</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Name */}
          <div className="relative z-10 lg:order-1 lg:col-span-7 [container-type:inline-size]">
            <p data-h-fade className="mb-4 max-w-[34ch] text-[15px] leading-snug text-muted">
              {site.roleLong} at <span className="text-ink">{site.company}</span> — Magento 2, Adobe Experience Manager &amp; PHP.
            </p>
            {/* 20.4cqi makes "ABHISHEK" fill the column on every screen size */}
            <h1 className="display select-none whitespace-nowrap text-[length:20.4cqi]" aria-label={site.name}>
              <span data-line="1" className="block" aria-hidden>
                <Chars text={site.first.toUpperCase()} />
              </span>
              <span data-line="2" className="block text-accent" aria-hidden>
                <Chars text={site.last.toUpperCase()} />
              </span>
            </h1>
            <p data-h-fade className="serif mt-4 text-[length:clamp(24px,4.2cqi,44px)] italic leading-[1] text-ink">
              builds stores people actually <span className="text-accent">buy from.</span>
            </p>
          </div>
        </div>

        {/* bottom row */}
        <div className="mt-10 grid grid-cols-2 items-end gap-6 md:grid-cols-3">
          <div data-h-fade className="label space-y-1 text-muted">
            <p className="text-ink">Currently</p>
            <p>Shipping the Dell store</p>
          </div>
          <div data-h-fade className="label hidden space-y-1 text-muted md:block">
            <p className="text-ink">Worked on</p>
            <p>Dell · SanDisk · Western Digital · PlantShed · Raintree · Meraj</p>
          </div>
          <div data-h-fade className="flex justify-end">
            <Magnetic>
              <button
                type="button"
                data-cursor="Scroll"
                onClick={() => {
                  const target = document.getElementById("intro");
                  const l = getLenis();
                  if (target && l) l.scrollTo(target, { duration: 1.6 });
                  else target?.scrollIntoView({ behavior: "smooth" });
                }}
                className="relative flex h-20 w-20 items-center justify-center rounded-full md:h-24 md:w-24"
                aria-label="Scroll to intro"
              >
                <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-[spin_14s_linear_infinite]" aria-hidden>
                  <defs>
                    <path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                  </defs>
                  <text className="fill-ink font-mono text-[10.5px] uppercase tracking-[0.3em]">
                    <textPath href="#circ">Scroll · Explore · Scroll · Explore ·</textPath>
                  </text>
                </svg>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-paper">↓</span>
              </button>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
