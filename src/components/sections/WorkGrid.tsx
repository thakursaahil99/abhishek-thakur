"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { ScrollTrigger } from "@/lib/gsap";
import { projects, type Project } from "@/lib/site";
import Cover from "../ui/Cover";
import TLink from "../shell/TLink";

const filters = ["All", "Magento 2", "AEM"] as const;
type Filter = (typeof filters)[number];

function Card({ p, i }: { p: Project; i: number }) {
  const ref = useRef<HTMLDivElement>(null);

  // Gentle 3D tilt toward the pointer.
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1], delay: (i % 2) * 0.08 }}
      className={i % 2 === 1 ? "md:mt-28" : ""}
    >
      <TLink href={`/work/${p.slug}`} data-cursor="View" className="group block" onPointerMove={onMove} onPointerLeave={onLeave}>
        <div ref={ref} className="transition-transform duration-500 ease-out [transform-style:preserve-3d]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[22px]">
            <Cover
              project={p}
              className="h-full w-full"
              imgClassName="transition-transform duration-[1.2s] [transition-timing-function:cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.06]"
              sizes="(min-width: 768px) 46vw, 100vw"
            />
            <div className="pointer-events-none absolute inset-x-4 bottom-4 flex translate-y-4 items-center justify-between rounded-full bg-paper/90 px-4 py-2.5 text-ink opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <span className="text-sm font-medium">Open case study</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-accent-ink">→</span>
            </div>
          </div>
        </div>
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-[clamp(28px,2.8vw,44px)] font-semibold leading-none tracking-[-0.035em]">
              <span className="roll">
                <span>{p.name}</span>
                <span className="text-accent">{p.name}</span>
              </span>
            </h2>
            <p className="mt-2 max-w-[44ch] text-[15px] leading-relaxed text-muted">{p.summary}</p>
          </div>
          <div className="label shrink-0 space-y-1 text-right text-muted">
            <p>{p.platform}</p>
            <p>{p.year}</p>
          </div>
        </div>
      </TLink>
    </motion.div>
  );
}

export default function WorkGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const list = useMemo(() => (filter === "All" ? projects : projects.filter((p) => p.platform === filter)), [filter]);

  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 800);
    return () => window.clearTimeout(id);
  }, [filter]);

  return (
    <section className="wrap pb-32">
      <LayoutGroup>
        <div className="mb-14 flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects">
          {filters.map((f) => {
            const count = f === "All" ? projects.length : projects.filter((p) => p.platform === f).length;
            const active = f === filter;
            return (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f)}
                className={`relative rounded-full px-5 py-2.5 text-[14px] font-medium transition-colors ${active ? "text-paper" : "text-ink hover:bg-paper-2"}`}
              >
                {active && (
                  <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                )}
                <span className="relative">
                  {f} <sup className="font-mono text-[10px] text-accent">{count}</sup>
                </span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid gap-x-10 gap-y-16 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <Card key={p.slug} p={p} i={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>
    </section>
  );
}
