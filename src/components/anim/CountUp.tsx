"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReduced } from "@/lib/gsap";
import { onReady } from "@/lib/ready";

export default function CountUp({ to, suffix = "", pad = 2 }: { to: number; suffix?: string; pad?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const fmt = (n: number) => String(Math.round(n)).padStart(pad, "0");

  useGSAP(() => {
    const el = ref.current!;
    if (prefersReduced()) return;
    el.textContent = fmt(0);
    const o = { v: 0 };
    let st: ScrollTrigger | undefined;
    const off = onReady(() => {
      st = ScrollTrigger.create({
        trigger: el,
        start: "top 92%",
        once: true,
        onEnter: () =>
          gsap.to(o, {
            v: to,
            duration: 1.8,
            ease: "power3.out",
            onUpdate: () => {
              el.textContent = fmt(o.v);
            },
          }),
      });
    });
    return () => {
      off();
      st?.kill();
    };
  });

  return (
    <span className="tabular-nums">
      <span ref={ref}>{fmt(to)}</span>
      {suffix && <span className="text-accent">{suffix}</span>}
    </span>
  );
}
