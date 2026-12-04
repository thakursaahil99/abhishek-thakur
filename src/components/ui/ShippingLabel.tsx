"use client";

import { useRef } from "react";
import { site } from "@/lib/site";
import Barcode from "./Barcode";

/** About-page ID: a shipping label that tilts toward the pointer. */
export default function ShippingLabel() {
  const ref = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 14}deg) rotateX(${(0.5 - y) * 14}deg)`;
    if (glow.current) {
      glow.current.style.background = `radial-gradient(420px circle at ${x * 100}% ${y * 100}%, color-mix(in srgb, var(--accent) 24%, transparent), transparent 60%)`;
    }
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "";
    if (glow.current) glow.current.style.background = "transparent";
  };

  return (
    <div onPointerMove={move} onPointerLeave={leave} className="[perspective:900px]" data-cursor="Drag me">
      <div
        ref={ref}
        className="relative overflow-hidden rounded-[22px] border border-line bg-card p-6 font-mono text-[13px] shadow-[0_40px_80px_-40px_rgba(0,0,0,.45)] transition-transform duration-300 ease-out will-change-transform"
      >
        <div ref={glow} className="pointer-events-none absolute inset-0" />
        <div className="relative">
          <div className="flex items-center justify-between">
            <span className="label">Priority · Express</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-ink">{site.initials}</span>
          </div>
          <div className="my-5 border-t-2 border-ink" />
          <div className="grid grid-cols-2 gap-5">
            <div>
              <p className="label text-muted">From</p>
              <p className="mt-1 text-[15px] font-semibold">BCA</p>
              <p className="text-muted">2018 — 2021</p>
            </div>
            <div>
              <p className="label text-muted">To</p>
              <p className="mt-1 text-[15px] font-semibold">{site.company}</p>
              <p className="text-muted">2022 — Now</p>
            </div>
          </div>
          <div className="my-5 border-t border-dashed border-line" />
          <p className="label text-muted">Contents</p>
          <p className="display mt-2 text-[clamp(40px,5vw,64px)] font-bold not-italic">{site.name}</p>
          <p className="mt-1 text-muted">{site.roleLong}</p>
          <div className="my-5 border-t border-dashed border-line" />
          <div className="grid grid-cols-3 gap-3">
            <div>
              <p className="label text-muted">Weight</p>
              <p className="mt-1 text-[15px] font-semibold">4+ yrs</p>
            </div>
            <div>
              <p className="label text-muted">Brands</p>
              <p className="mt-1 text-[15px] font-semibold">06</p>
            </div>
            <div>
              <p className="label text-muted">Handle</p>
              <p className="mt-1 text-[15px] font-semibold text-accent">With care</p>
            </div>
          </div>
          <Barcode seed={site.name} className="mt-6 h-14 w-full text-ink" />
          <p className="mt-2 text-center text-[11px] tracking-[0.4em] text-muted">AT · 2022 · TECHNODEFT</p>
        </div>
      </div>
    </div>
  );
}
