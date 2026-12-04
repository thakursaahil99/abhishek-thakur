"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, prefersReduced } from "@/lib/gsap";
import { setLenis } from "@/lib/lenis";
import { isLite, isTouch } from "@/lib/perf";

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReduced() || isLite() || isTouch()) return;

    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, touchMultiplier: 1.4 });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(undefined);
    };
  }, []);

  // Layout changes after navigation (fonts, images) — re-measure triggers.
  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return null;
}
