import type Lenis from "lenis";

type W = Window & { __lenis?: Lenis };

export function getLenis(): Lenis | undefined {
  if (typeof window === "undefined") return undefined;
  return (window as W).__lenis;
}

export function setLenis(l: Lenis | undefined) {
  (window as W).__lenis = l;
}

export function scrollToTop(immediate = false) {
  const l = getLenis();
  if (l) l.scrollTo(0, { immediate, duration: 1.4 });
  else window.scrollTo({ top: 0, behavior: immediate ? "auto" : "smooth" });
}
