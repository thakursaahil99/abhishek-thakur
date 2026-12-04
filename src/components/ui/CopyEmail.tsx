"use client";

import { useState } from "react";
import { site } from "@/lib/site";

export default function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      data-cursor={copied ? "Copied" : "Copy"}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(site.email);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1800);
        } catch {
          window.location.href = `mailto:${site.email}`;
        }
      }}
      className="group block w-full text-left"
    >
      <span className="label text-muted">{copied ? "Copied to clipboard ✓" : "Email — tap to copy"}</span>
      <span className="mt-2 block break-all text-[clamp(22px,2.6vw,38px)] font-semibold tracking-[-0.03em]">
        <span className="bg-[linear-gradient(var(--accent),var(--accent))] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-700 group-hover:bg-[length:100%_2px]">
          {site.email}
        </span>
      </span>
    </button>
  );
}
