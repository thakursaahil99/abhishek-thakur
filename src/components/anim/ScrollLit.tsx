"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReduced } from "@/lib/gsap";

/** Words light up one by one as the paragraph scrolls through the viewport. */
export default function ScrollLit({
  text,
  className = "",
  highlight = [],
}: {
  text: string;
  className?: string;
  /** words (0-based) shown in accent once lit */
  highlight?: number[];
}) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const words = ref.current!.querySelectorAll("[data-lit]");
      if (prefersReduced()) {
        gsap.set(words, { opacity: 1 });
        return;
      }
      gsap.fromTo(
        words,
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: ref.current, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
        },
      );
    },
    { scope: ref },
  );

  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} data-lit className={highlight.includes(i) ? "serif italic text-accent" : ""}>
          {w}{" "}
        </span>
      ))}
    </p>
  );
}
