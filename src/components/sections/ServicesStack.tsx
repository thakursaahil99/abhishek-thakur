"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReduced } from "@/lib/gsap";
import { services } from "@/lib/site";
import { isLite } from "@/lib/perf";
import SplitReveal from "../anim/SplitReveal";

function MockMagento() {
  return (
    <div className="grid h-full grid-cols-2 gap-3">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="flex flex-col rounded-xl border border-line bg-paper p-3">
          <div className={`mb-3 flex-1 rounded-lg ${i === 1 ? "bg-accent/80" : "bg-paper-2"}`} />
          <div className="h-2 w-3/4 rounded bg-ink/15" />
          <div className="mt-2 flex items-center justify-between">
            <div className="h-2 w-1/3 rounded bg-ink/30" />
            <div className="h-5 w-5 rounded-full bg-ink" />
          </div>
        </div>
      ))}
    </div>
  );
}

function MockAem() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex flex-[1.4] items-end rounded-xl bg-ink p-4">
        <div className="space-y-2">
          <div className="h-3 w-40 rounded bg-paper/80" />
          <div className="h-2 w-24 rounded bg-accent" />
        </div>
      </div>
      <div className="grid flex-1 grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-xl border border-dashed border-ink/25 bg-paper p-2">
            <div className="label text-[9px] text-muted">comp-{i + 1}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MockPerf() {
  const bars = [92, 98, 100, 96];
  const labels = ["Perf", "A11y", "Best", "SEO"];
  return (
    <div className="grid h-full grid-cols-2 gap-4">
      {bars.map((b, i) => (
        <div key={i} className="flex flex-col items-center justify-center rounded-xl border border-line bg-paper">
          <svg viewBox="0 0 36 36" className="h-16 w-16 -rotate-90" aria-hidden>
            <circle cx="18" cy="18" r="15.5" fill="none" stroke="var(--line)" strokeWidth="3" />
            <circle
              cx="18"
              cy="18"
              r="15.5"
              fill="none"
              stroke={i === 0 ? "var(--accent)" : "#22c55e"}
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={`${(b / 100) * 97.4} 97.4`}
            />
          </svg>
          <span className="mt-1 font-mono text-sm">{b}</span>
          <span className="label text-[9px] text-muted">{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}

const mocks = [MockMagento, MockAem, MockPerf];

export default function ServicesStack() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReduced()) return;
      const cards = gsap.utils.toArray<HTMLElement>("[data-svc]");
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        gsap.to(card, {
          scale: 0.9,
          opacity: 0.45,
          // animated blur repaints the whole card every frame — skip it on low-end devices
          ...(isLite() ? {} : { filter: "blur(2px)" }),
          ease: "none",
          scrollTrigger: { trigger: next, start: "top bottom", end: "top 20%", scrub: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="wrap py-28 md:py-40">
      <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="label mb-5 text-muted">Specs — 02</p>
          <SplitReveal text="What I do, every single week." accent={[3]} className="display max-w-[12ch] text-[clamp(48px,7vw,116px)]" />
        </div>
        <p className="max-w-[36ch] text-[15px] leading-relaxed text-muted">
          Three kinds of work fill my weeks. They all serve one goal: a store that loads fast, looks right and gets people to checkout.
        </p>
      </div>

      <div className="space-y-6">
        {services.map((s, i) => {
          const Mock = mocks[i % mocks.length];
          return (
            <article
              key={s.no}
              data-svc
              className="sticky grid origin-top gap-8 rounded-[28px] border border-line bg-card p-6 shadow-[0_30px_60px_-40px_rgba(0,0,0,.4)] md:grid-cols-2 md:p-10"
              style={{ top: `calc(96px + ${i * 22}px)` }}
            >
              <div className="flex flex-col justify-between gap-10">
                <div className="flex items-start justify-between">
                  <span className="display text-[clamp(60px,8vw,120px)] text-accent">{s.no}</span>
                  <span className="label rounded-full border border-line px-3 py-1.5 text-muted">Service</span>
                </div>
                <div>
                  <h3 className="text-[clamp(30px,3.4vw,52px)] font-semibold leading-[1] tracking-[-0.035em]">{s.title}</h3>
                  <p className="mt-4 max-w-[42ch] text-[16px] leading-relaxed text-muted">{s.text}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span key={t} className="rounded-full border border-line px-3 py-1 text-[13px]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="min-h-[240px] rounded-2xl bg-paper-2 p-4 md:min-h-[340px]">
                <Mock />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
