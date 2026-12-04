"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReduced } from "@/lib/gsap";
import { onReady } from "@/lib/ready";

type Props = {
  children: ReactNode;
  className?: string;
  /** animate direct children one after another instead of the wrapper */
  stagger?: number;
  delay?: number;
  y?: number;
  as?: "div" | "section" | "ul" | "ol" | "article";
};

/** Fade-and-rise when scrolled into view (after the page is ready). */
export default function Reveal({ children, className = "", stagger, delay = 0, y = 36, as = "div" }: Props) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const targets = stagger != null ? Array.from(el.children) : [el];
      if (prefersReduced()) {
        gsap.set(targets, { opacity: 1, y: 0 });
        return;
      }
      gsap.set(targets, { opacity: 0, y });
      let st: ScrollTrigger | undefined;
      const off = onReady(() => {
        st = ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          once: true,
          onEnter: () =>
            gsap.to(targets, {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: "power3.out",
              stagger: stagger ?? 0,
              delay,
            }),
        });
      });
      return () => {
        off();
        st?.kill();
      };
    },
    { scope: ref },
  );

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={className}
      {...(stagger != null ? { "data-reveal-children": "" } : { "data-reveal": "" })}
    >
      {children}
    </Tag>
  );
}
