"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { go } from "@/lib/nav";
import { scrollToTop } from "@/lib/lenis";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/** Internal link that plays the page-transition curtain. */
export default function TLink({ href, onClick, children, ...rest }: Props) {
  const pathname = usePathname();

  return (
    <Link
      href={href}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        if (!href.startsWith("/")) return;
        e.preventDefault();
        if (href === pathname) {
          window.dispatchEvent(new Event("menu:close"));
          scrollToTop();
          return;
        }
        go(href);
      }}
    >
      {children}
    </Link>
  );
}
