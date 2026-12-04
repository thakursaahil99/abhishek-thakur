"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReduced } from "@/lib/gsap";
import { skills } from "@/lib/site";
import SplitReveal from "../anim/SplitReveal";

/** Skills laid out like a product spec table — rows draw in, chips drop in. */
export default function SpecSheet({ label = "Inventory — 04" }: { label?: string }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReduced()) return;
      gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row) => {
        const line = row.querySelector("[data-rule]");
        const chips = row.querySelectorAll("[data-chip]");
        const head = row.querySelector("[data-head]");
        gsap.set(line, { scaleX: 0 });
        gsap.set(chips, { opacity: 0, y: 20, scale: 0.9 });
        gsap.set(head, { opacity: 0, x: -20 });
        ScrollTrigger.create({
          trigger: row,
          start: "top 88%",
          once: true,
          onEnter: () => {
            const tl = gsap.timeline();
            tl.to(line, { scaleX: 1, duration: 1, ease: "power3.inOut" })
              .to(head, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, 0.2)
              .to(chips, { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.045, ease: "back.out(1.8)" }, 0.3);
          },
        });
      });
    },
    { scope: ref },
  );

  const total = skills.reduce((n, g) => n + g.items.length, 0);

  return (
    <section ref={ref} className="wrap py-28 md:py-40">
      <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="label mb-5 text-muted">{label}</p>
          <SplitReveal text="The spec sheet." accent={[2]} className="display text-[clamp(48px,7vw,116px)]" />
        </div>
        <p className="label text-muted">
          {skills.length} categories · {total} items in stock
        </p>
      </div>

      <div>
        {skills.map((g, i) => (
          <div key={g.group} data-row className="group relative">
            <div data-rule className="absolute inset-x-0 top-0 h-px origin-left bg-line" />
            <div className="absolute inset-0 origin-left scale-x-0 bg-accent/10 transition-transform duration-700 [transition-timing-function:cubic-bezier(.7,0,.2,1)] group-hover:scale-x-100" />
            <div className="relative grid gap-4 py-7 md:grid-cols-[80px_260px_1fr] md:items-center">
              <span className="hidden font-mono text-sm text-muted md:block">{String(i + 1).padStart(2, "0")}</span>
              <h3 data-head className="text-[clamp(24px,2.4vw,34px)] font-semibold tracking-[-0.03em]">
                {g.group}
              </h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span
                    key={s}
                    data-chip
                    className="rounded-full border border-line bg-card px-4 py-2 text-[14px] transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-accent-ink"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
        <div className="h-px bg-line" />
      </div>
    </section>
  );
}
