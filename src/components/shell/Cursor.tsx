"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Dot + ring cursor. Any element with data-cursor="Label" grows the ring and
 * shows that label. Mouse-only; touch devices keep the native behaviour.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLSpanElement>(null);
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const html = document.documentElement;
    html.classList.add("has-cursor");

    const d = dot.current!;
    const r = ring.current!;
    gsap.set([d, r], { xPercent: -50, yPercent: -50, opacity: 0 });
    const dx = gsap.quickTo(d, "x", { duration: 0.08 });
    const dy = gsap.quickTo(d, "y", { duration: 0.08 });
    const rx = gsap.quickTo(r, "x", { duration: 0.45, ease: "power3.out" });
    const ry = gsap.quickTo(r, "y", { duration: 0.45, ease: "power3.out" });

    let shown = false;
    let current: string | null = null;

    const move = (e: PointerEvent) => {
      if (!shown) {
        shown = true;
        gsap.to([d, r], { opacity: 1, duration: 0.3 });
      }
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);

      const target = (e.target as Element | null)?.closest?.("[data-cursor], a, button, input, textarea, select, label");
      const label = target?.getAttribute("data-cursor") ?? (target ? "" : null);
      if (label === current) return;
      current = label;
      if (label === null) {
        gsap.to(r, { width: 36, height: 36, duration: 0.35, ease: "power3.out" });
        gsap.to(fill.current, { scale: 0, duration: 0.3 });
        gsap.to(d, { scale: 1, duration: 0.25 });
        if (text.current) text.current.textContent = "";
      } else if (label === "") {
        gsap.to(r, { width: 56, height: 56, duration: 0.35, ease: "power3.out" });
        gsap.to(fill.current, { scale: 0, duration: 0.3 });
        gsap.to(d, { scale: 0, duration: 0.25 });
        if (text.current) text.current.textContent = "";
      } else {
        if (text.current) text.current.textContent = label;
        gsap.to(r, { width: 96, height: 96, duration: 0.4, ease: "power3.out" });
        gsap.to(fill.current, { scale: 1, duration: 0.4, ease: "power3.out" });
        gsap.to(d, { scale: 0, duration: 0.25 });
      }
    };
    const leave = () => {
      shown = false;
      gsap.to([d, r], { opacity: 0, duration: 0.3 });
    };
    const down = () => gsap.to(r, { scale: 0.85, duration: 0.2 });
    const up = () => gsap.to(r, { scale: 1, duration: 0.3 });

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      html.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <div className="no-print pointer-events-none fixed inset-0 z-[95] hidden [@media(pointer:fine)]:block" aria-hidden>
      <div
        ref={ring}
        className="fixed left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full border border-ink/40 mix-blend-normal"
      >
        <span ref={fill} className="absolute inset-0 scale-0 rounded-full bg-accent" />
        <span ref={text} className="label relative text-[10px] text-accent-ink" />
      </div>
      <div ref={dot} className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-accent" />
    </div>
  );
}
