"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, prefersReduced } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";

/**
 * Endless marquee whose speed follows scroll velocity and whose direction
 * flips when you scroll back up.
 */
export default function Marquee({
  children,
  speed = 60,
  className = "",
  reverse = false,
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
  reverse?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReduced()) return;
      const t = track.current!;
      let x = 0;
      let dir = reverse ? 1 : -1;
      let boost = 0;
      let visible = true;

      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(root.current!);

      const tick = (_: number, dt: number) => {
        if (!visible) return;
        const half = t.scrollWidth / 2;
        if (!half) return;
        const l = getLenis();
        const v = l ? l.velocity : 0;
        if (v !== 0) dir = (v > 0 ? -1 : 1) * (reverse ? -1 : 1);
        boost += (Math.min(Math.abs(v), 60) * 0.12 - boost) * 0.1;
        x += dir * (speed + speed * boost) * (dt / 1000);
        if (x <= -half) x += half;
        if (x > 0) x -= half;
        gsap.set(t, { x, skewX: -dir * Math.min(boost * 2, 8) });
      };
      gsap.ticker.add(tick);
      return () => {
        gsap.ticker.remove(tick);
        io.disconnect();
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`overflow-hidden ${className}`}>
      <div ref={track} className="flex w-max will-change-transform">
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
