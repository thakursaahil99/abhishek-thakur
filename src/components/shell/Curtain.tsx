"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap, ScrollTrigger, prefersReduced } from "@/lib/gsap";
import { setReady } from "@/lib/ready";
import { getLenis } from "@/lib/lenis";
import { nav, projects } from "@/lib/site";

function labelFor(href: string) {
  const p = projects.find((x) => href === `/work/${x.slug}`);
  if (p) return p.name;
  return nav.find((n) => n.href === href)?.label ?? "Loading";
}

export default function Curtain() {
  const router = useRouter();
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const pending = useRef<string | null>(null);

  useEffect(() => {
    const el = root.current!;
    const onGo = (e: Event) => {
      const href = (e as CustomEvent<string>).detail;
      if (pending.current) return;
      pending.current = href;
      if (label.current) label.current.textContent = labelFor(href);
      setReady(false);
      window.dispatchEvent(new Event("menu:close"));

      const fast = prefersReduced();
      gsap.killTweensOf(el);
      gsap.set(el, { display: "flex", clipPath: "inset(100% 0% 0% 0%)" });
      gsap.fromTo(
        el.querySelector("[data-c-label]"),
        { yPercent: 120 },
        { yPercent: 0, duration: fast ? 0 : 0.6, ease: "power3.out", delay: fast ? 0 : 0.2 },
      );
      gsap.to(el, {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: fast ? 0 : 0.7,
        ease: "power4.inOut",
        onComplete: () => router.push(href, { scroll: false }),
      });
    };
    window.addEventListener("nav:go", onGo);
    return () => window.removeEventListener("nav:go", onGo);
  }, [router]);

  useEffect(() => {
    if (!pending.current) return;
    pending.current = null;
    const el = root.current!;
    getLenis()?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);

    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      const fast = prefersReduced();
      gsap.to(el, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: fast ? 0 : 0.8,
        delay: fast ? 0 : 0.15,
        ease: "power4.inOut",
        onStart: () => setReady(true),
        onComplete: () => {
          gsap.set(el, { display: "none" });
        },
      });
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return (
    <div
      ref={root}
      className="night no-print fixed inset-0 z-[90] hidden flex-col justify-between bg-accent p-[clamp(16px,4vw,56px)] text-accent-ink"
      aria-hidden
    >
      <div className="label flex justify-between">
        <span>In transit</span>
        <span>Abhishek Thakur</span>
      </div>
      <div className="overflow-hidden">
        <span data-c-label className="display block text-[clamp(48px,11vw,180px)]">
          <span ref={label}>Loading</span>
          <span className="serif italic"> →</span>
        </span>
      </div>
    </div>
  );
}
