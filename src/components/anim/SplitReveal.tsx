"use client";

import { createElement, Fragment, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReduced } from "@/lib/gsap";
import { onReady } from "@/lib/ready";

type Tag = "h1" | "h2" | "h3" | "p" | "span" | "div";

type Props = {
  text: string;
  as?: Tag;
  className?: string;
  /** "view": when scrolled into view. "ready": as soon as the page is shown. */
  trigger?: "view" | "ready";
  delay?: number;
  stagger?: number;
  /** words (inclusive, 0-based) to wrap in an accent serif italic */
  accent?: number[];
  suffix?: ReactNode;
};

/** Each word rises out of its own mask. */
export default function SplitReveal({
  text,
  as = "h2",
  className = "",
  trigger = "view",
  delay = 0,
  stagger = 0.06,
  accent = [],
  suffix,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const words = el.querySelectorAll<HTMLElement>("[data-w]");
      if (prefersReduced()) {
        gsap.set(words, { y: 0 });
        return;
      }
      const play = () =>
        gsap.to(words, { y: 0, yPercent: 0, duration: 1.05, ease: "power4.out", stagger, delay });

      let st: ScrollTrigger | undefined;
      const off = onReady(() => {
        if (trigger === "ready") {
          play();
          return;
        }
        st = ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: play });
      });
      return () => {
        off();
        st?.kill();
      };
    },
    { scope: ref },
  );

  const words = text.split(" ");
  return createElement(
    as,
    { ref, className, "aria-label": text },
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span aria-hidden className="inline-block overflow-hidden pb-[0.1em] align-bottom -mb-[0.1em]">
            <span data-w style={{ transform: "translateY(112%)" }} className={accent.includes(i) ? "serif pr-[0.06em] italic text-accent" : ""}>
              {w}
            </span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
      {suffix}
    </>,
  );
}
