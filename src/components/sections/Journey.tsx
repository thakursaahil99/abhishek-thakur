"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReduced } from "@/lib/gsap";
import { journey } from "@/lib/site";
import SplitReveal from "../anim/SplitReveal";

/** Timeline whose spine draws itself as you scroll. Newest first. */
export default function Journey({ label = "History — 03" }: { label?: string }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>("[data-step]");
      if (prefersReduced()) return;
      gsap.fromTo(
        "[data-spine]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: "[data-steps]", start: "top 65%", end: "bottom 65%", scrub: 0.5 },
        },
      );
      items.forEach((item) => {
        const dot = item.querySelector("[data-dot]");
        const card = item.querySelector("[data-card]");
        gsap.set(card, { opacity: 0, y: 50 });
        ScrollTrigger.create({
          trigger: item,
          start: "top 65%",
          onEnter: () => {
            gsap.to(card, { opacity: 1, y: 0, duration: 1, ease: "power3.out" });
            dot?.classList.add("bg-accent");
            gsap.to(dot, { scale: 1.5, duration: 0.4 });
          },
          onLeaveBack: () => {
            dot?.classList.remove("bg-accent");
            gsap.to(dot, { scale: 1, duration: 0.4 });
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="wrap py-28 md:py-40">
      <div className="mb-16 grid gap-6 md:grid-cols-12">
        <p className="label text-muted md:col-span-3">{label}</p>
        <SplitReveal text="From BCA to the Dell store." accent={[4, 5, 6]} className="display text-[clamp(48px,7vw,116px)] md:col-span-9" />
      </div>

      <div data-steps className="relative">
        <div className="absolute bottom-0 left-[11px] top-0 w-px bg-line md:left-1/2" />
        <div data-spine className="absolute bottom-0 left-[11px] top-0 w-[2px] origin-top -translate-x-[0.5px] bg-accent md:left-1/2" />

        <ol className="space-y-16 md:space-y-24">
          {journey.map((j, i) => (
            <li key={j.title} data-step className="relative grid pl-12 md:grid-cols-2 md:pl-0">
              <span
                data-dot
                className="absolute left-[4px] top-2 h-4 w-4 rounded-full border-2 border-accent md:left-1/2 md:-translate-x-1/2"
              />
              <div className={`${i % 2 === 0 ? "md:col-start-1 md:pr-16 md:text-right" : "md:col-start-2 md:pl-16"}`}>
                <div data-card>
                  <p className="font-mono text-sm text-accent">{j.period}</p>
                  <span className="label mt-3 inline-block rounded-full border border-line px-3 py-1 text-muted">{j.kind}</span>
                  <h3 className="mt-4 text-[clamp(28px,3vw,44px)] font-semibold leading-[1.02] tracking-[-0.03em]">{j.title}</h3>
                  <p className="serif mt-1 text-2xl italic text-muted">{j.place}</p>
                  <p className={`mt-4 max-w-[46ch] text-[15px] leading-relaxed text-muted ${i % 2 === 0 ? "md:ml-auto" : ""}`}>{j.text}</p>
                  <div className={`mt-5 flex flex-wrap gap-2 ${i % 2 === 0 ? "md:justify-end" : ""}`}>
                    {j.tags.map((t) => (
                      <span key={t} className="rounded-full bg-paper-2 px-3 py-1 text-[13px]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
