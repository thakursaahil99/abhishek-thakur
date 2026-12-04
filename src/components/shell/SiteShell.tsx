"use client";

import type { ReactNode } from "react";
import SmoothScroll from "./SmoothScroll";
import Preloader from "./Preloader";
import Curtain from "./Curtain";
import Cursor from "./Cursor";
import Nav from "./Nav";
import Footer from "./Footer";

export default function SiteShell({ children, face }: { children: ReactNode; face?: string }) {
  return (
    <>
      <SmoothScroll />
      <Preloader face={face} />
      <Curtain />
      <Cursor />
      <div className="grain" aria-hidden />
      <Nav face={face} />
      <main className="relative">{children}</main>
      <Footer face={face} />
    </>
  );
}
