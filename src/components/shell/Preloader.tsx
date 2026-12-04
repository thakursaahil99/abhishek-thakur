"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, prefersReduced } from "@/lib/gsap";
import { setReady } from "@/lib/ready";
import { getLenis } from "@/lib/lenis";
import { site } from "@/lib/site";
import Avatar from "../ui/Avatar";

const lines = [
  ["Magento 2", "packed"],
  ["Adobe Experience Manager", "packed"],
  ["PHP · MySQL · GraphQL", "packed"],
  ["Tailwind · Alpine · Next.js", "packed"],
];

export default function Preloader({ face }: { face?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("at-intro") === "1";
    } catch {
      /* storage blocked */
    }

    if (seen || prefersReduced()) {
      setGone(true);
      setReady(true);
      return;
    }

    const el = root.current!;
    getLenis()?.stop();
    document.documentElement.style.overflow = "hidden";

    const counter = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        try {
          sessionStorage.setItem("at-intro", "1");
        } catch {
          /* ignore */
        }
        document.documentElement.style.overflow = "";
        getLenis()?.start();
        setGone(true);
      },
    });

    tl.from(el.querySelectorAll("[data-pl-line]"), {
      opacity: 0,
      x: -16,
      duration: 0.45,
      stagger: 0.28,
      ease: "power3.out",
    })
      .to(
        counter,
        {
          v: 100,
          duration: 1.8,
          ease: "power2.inOut",
          onUpdate: () => {
            if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
          },
        },
        0,
      )
      .to(el.querySelectorAll("[data-pl-tick]"), { opacity: 1, stagger: 0.28, duration: 0.2 }, 0.35)
      .to(el.querySelector("[data-pl-inner]"), { opacity: 0, y: -30, duration: 0.45, ease: "power2.in" }, "+=0.15")
      .add(() => setReady(true), "-=0.05")
      .to(el.querySelector("[data-pl-top]"), { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, "<")
      .to(el.querySelector("[data-pl-bottom]"), { yPercent: 100, duration: 0.9, ease: "power4.inOut" }, "<");

    return () => {
      tl.kill();
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (gone) return null;

  return (
    <div ref={root} className="night no-print fixed inset-0 z-[100] !bg-transparent" aria-hidden>
      <div data-pl-top className="absolute inset-x-0 top-0 h-1/2 bg-paper" />
      <div data-pl-bottom className="absolute inset-x-0 bottom-0 h-1/2 bg-paper" />
      <div data-pl-inner className="absolute inset-0 flex items-center justify-center text-ink">
        <div className="w-[min(440px,86vw)] font-mono">
          <div className="mb-5 flex items-center gap-3" data-pl-line>
            <Avatar src={face} size={48} ring />
            <div className="leading-tight">
              <p className="text-[14px] font-semibold">{site.name}</p>
              <p className="label text-[10px] opacity-60">Packing your order…</p>
            </div>
          </div>
          <div className="label flex justify-between opacity-60">
            <span>Order #{site.initials}-2022</span>
            <span>Packing</span>
          </div>
          <div className="my-4 h-px bg-ink/25" />
          <ul className="space-y-2 text-[13px]">
            {lines.map(([a]) => (
              <li key={a} data-pl-line className="flex items-baseline gap-3">
                <span>{a}</span>
                <span className="flex-1 border-b border-dotted border-ink/30" />
                <span data-pl-tick className="text-accent opacity-0">
                  ✓
                </span>
              </li>
            ))}
          </ul>
          <div className="my-4 h-px bg-ink/25" />
          <div className="flex items-end justify-between">
            <span className="label opacity-60">{site.name}</span>
            <span className="display text-6xl tabular-nums">
              <span ref={count}>000</span>
              <span className="text-accent">%</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
