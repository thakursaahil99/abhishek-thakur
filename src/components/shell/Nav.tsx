"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import { nav, projects, site } from "@/lib/site";
import TLink from "./TLink";
import ThemeToggle from "./ThemeToggle";
import Clock from "../ui/Clock";
import Avatar from "../ui/Avatar";

export default function Nav({ face }: { face?: string }) {
  const pathname = usePathname();
  const bar = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  // Hide on scroll down, show on scroll up.
  useEffect(() => {
    let last = 0;
    let hidden = false;
    const onScroll = () => {
      const y = window.scrollY;
      const down = y > last && y > 160;
      if (down !== hidden) {
        hidden = down;
        gsap.to(bar.current, { yPercent: down ? -110 : 0, duration: 0.5, ease: "power3.out" });
      }
      bar.current?.toggleAttribute("data-scrolled", y > 40);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("menu:close", close);
    return () => window.removeEventListener("menu:close", close);
  }, []);

  useEffect(() => {
    const el = menu.current!;
    const items = el.querySelectorAll("[data-m-item]");
    if (open) {
      getLenis()?.stop();
      gsap.set(el, { display: "flex" });
      gsap.fromTo(el, { clipPath: "circle(0% at 100% 0%)" }, { clipPath: "circle(150% at 100% 0%)", duration: 0.9, ease: "power4.inOut" });
      gsap.fromTo(items, { yPercent: 110 }, { yPercent: 0, duration: 0.8, stagger: 0.06, ease: "power4.out", delay: 0.3 });
      gsap.fromTo(el.querySelectorAll("[data-m-fade]"), { opacity: 0 }, { opacity: 1, duration: 0.6, delay: 0.6, stagger: 0.05 });
    } else {
      getLenis()?.start();
      gsap.to(el, {
        clipPath: "circle(0% at 100% 0%)",
        duration: 0.6,
        ease: "power4.inOut",
        onComplete: () => {
          gsap.set(el, { display: "none" });
        },
      });
    }
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        ref={bar}
        className="no-print group/bar fixed inset-x-0 top-0 z-[70] transition-[background-color,backdrop-filter] duration-500 data-[scrolled]:bg-paper/75 data-[scrolled]:backdrop-blur-md"
      >
        <div className="wrap flex h-[68px] items-center justify-between gap-4">
          <TLink href="/" className="group flex items-center gap-3" data-cursor="Home">
            <span className="relative transition-transform duration-500 group-hover:scale-110">
              <Avatar src={face} size={38} />
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-paper bg-[#22c55e]" />
            </span>
            <span className="hidden text-[15px] font-semibold tracking-tight sm:block">
              <span className="roll">
                <span>{site.name}</span>
                <span className="text-accent">{site.role}</span>
              </span>
            </span>
          </TLink>

          <nav className="hidden items-center gap-1 rounded-full border border-line bg-card/70 p-1 backdrop-blur lg:flex" aria-label="Main">
            {nav.map((n) => (
              <TLink
                key={n.href}
                href={n.href}
                className={`group relative rounded-full px-4 py-2 text-[14px] font-medium transition-colors ${
                  isActive(n.href) ? "bg-ink text-paper" : "hover:bg-paper-2"
                }`}
              >
                <span className="roll">
                  <span>{n.label}</span>
                  <span>{n.label}</span>
                </span>
                {n.href === "/work" && (
                  <sup className="ml-0.5 font-mono text-[10px] text-accent">{projects.length}</sup>
                )}
              </TLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle className="hidden sm:flex" />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-[14px] font-medium text-paper lg:hidden"
              aria-expanded={open}
              aria-controls="site-menu"
            >
              <span className="relative block h-2.5 w-4">
                <span className={`absolute left-0 top-0 h-[1.5px] w-4 bg-current transition-transform duration-500 ${open ? "translate-y-[4.5px] rotate-45" : ""}`} />
                <span className={`absolute bottom-0 left-0 h-[1.5px] w-4 bg-current transition-transform duration-500 ${open ? "-translate-y-[4.5px] -rotate-45" : ""}`} />
              </span>
              {open ? "Close" : "Menu"}
            </button>
            <TLink
              href="/contact"
              className="group hidden h-10 items-center gap-2 rounded-full bg-accent px-5 text-[14px] font-semibold text-accent-ink lg:flex"
            >
              <span className="roll">
                <span>Let&apos;s talk</span>
                <span>Let&apos;s talk</span>
              </span>
              <span className="transition-transform duration-500 group-hover:rotate-45">↗</span>
            </TLink>
          </div>
        </div>
      </header>

      <div
        id="site-menu"
        ref={menu}
        className="no-print fixed inset-0 z-[65] night hidden flex-col justify-between px-[clamp(16px,4vw,56px)] pb-8 pt-24"
        style={{ clipPath: "circle(0% at 100% 0%)" }}
      >
        <ul className="space-y-1">
          {nav.map((n) => (
            <li key={n.href} className="overflow-hidden">
              <TLink href={n.href} data-m-item className="flex items-baseline gap-4 py-1">
                <span className="font-mono text-xs text-accent">{n.no}</span>
                <span className={`display text-[clamp(52px,15vw,120px)] ${isActive(n.href) ? "text-accent" : ""}`}>{n.label}</span>
              </TLink>
            </li>
          ))}
        </ul>
        <div className="space-y-4" data-m-fade>
          <div className="perf opacity-40" />
          <div className="flex items-center justify-between">
            <a href={`mailto:${site.email}`} className="text-sm underline decoration-accent underline-offset-4">
              {site.email}
            </a>
            <ThemeToggle />
          </div>
          <div className="label flex justify-between opacity-60">
            <span>{site.location}</span>
            <Clock />
          </div>
        </div>
      </div>
    </>
  );
}
