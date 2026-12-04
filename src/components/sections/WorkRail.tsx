"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReduced } from "@/lib/gsap";
import { projects } from "@/lib/site";
import Cover from "../ui/Cover";
import TLink from "../shell/TLink";
import SplitReveal from "../anim/SplitReveal";

/** Selected work — a pinned horizontal rail on desktop, a swipeable row on phones. */
export default function WorkRail() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReduced()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const pin = ref.current!.querySelector<HTMLElement>("[data-pin]")!;
        const track = ref.current!.querySelector<HTMLElement>("[data-track]")!;
        const distance = () => track.scrollWidth - window.innerWidth;

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: pin,
            pin: true,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        gsap.fromTo(
          "[data-progress]",
          { scaleX: 0 },
          { scaleX: 1, ease: "none", scrollTrigger: { trigger: pin, start: "top top", end: () => `+=${distance()}`, scrub: true } },
        );

        gsap.utils.toArray<HTMLElement>("[data-card]").forEach((card) => {
          const img = card.querySelector("[data-par]");
          gsap.fromTo(
            img,
            { xPercent: -7 },
            {
              xPercent: 7,
              ease: "none",
              scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
            },
          );
          gsap.fromTo(
            card,
            { rotate: 3, y: 40 },
            {
              rotate: 0,
              y: 0,
              ease: "none",
              scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "left 55%", scrub: true },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="work" className="night relative">
      <div data-pin className="flex flex-col overflow-hidden py-20 md:h-[100svh] md:py-0">
        <div className="wrap flex items-end justify-between pb-8 md:pt-24">
          <p className="label text-ink/50">Browse — 01</p>
          <p className="label text-ink/50">{String(projects.length).padStart(2, "0")} items in cart</p>
        </div>

        <div
          data-track
          className="flex flex-1 snap-x snap-mandatory items-center gap-5 overflow-x-auto px-[clamp(16px,4vw,56px)] pb-6 [scrollbar-width:none] md:snap-none md:gap-10 md:overflow-visible md:pb-0"
        >
          <div className="w-[78vw] shrink-0 snap-start md:w-[34vw]">
            <SplitReveal as="h2" text="Stores I've helped ship." accent={[3]} className="display text-[clamp(52px,7vw,120px)]" />
            <p className="mt-6 max-w-[34ch] text-[15px] leading-relaxed text-ink/65">
              Global brands on Magento 2 and Adobe Experience Manager — the catalogs, product pages and checkouts real customers use every day.
            </p>
            <TLink href="/work" data-cursor="All work" className="group mt-8 inline-flex items-center gap-3 text-[15px] font-medium">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-ink transition-transform duration-500 group-hover:rotate-[-45deg]">
                →
              </span>
              <span className="roll">
                <span>See all work</span>
                <span className="text-accent">See all work</span>
              </span>
            </TLink>
          </div>

          {projects.map((p, i) => (
            <TLink
              key={p.slug}
              href={`/work/${p.slug}`}
              data-card
              data-cursor="View"
              className="group block w-[78vw] shrink-0 snap-start md:w-[44vw] lg:w-[38vw]"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink/5">
                <div data-par className="absolute inset-[-2%_-9%] transition-transform duration-[1.2s] [transition-timing-function:cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.04]">
                  <Cover project={p} className="h-full w-full" sizes="(min-width: 768px) 44vw, 80vw" />
                </div>
                <span className="label absolute left-4 top-4 rounded-full bg-ink px-3 py-1.5 text-paper">
                  {p.platform}
                </span>
              </div>
              <div className="mt-5 flex items-start justify-between gap-6">
                <div>
                  <p className="font-mono text-xs text-ink/45">
                    {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 text-[clamp(26px,2.6vw,40px)] font-semibold tracking-[-0.03em]">{p.name}</h3>
                  <p className="mt-1 text-sm text-ink/55">
                    {p.role} · {p.year}
                  </p>
                </div>
                <span className="mt-6 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ink/25 transition-all duration-500 group-hover:rotate-[-45deg] group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                  →
                </span>
              </div>
            </TLink>
          ))}
          <div className="hidden w-[6vw] shrink-0 md:block" />
        </div>

        <div className="wrap hidden pb-10 md:block">
          <div className="h-px w-full bg-ink/15">
            <div data-progress className="h-px origin-left bg-accent" />
          </div>
        </div>
      </div>
    </section>
  );
}
