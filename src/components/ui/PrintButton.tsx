"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      data-cursor="Save"
      className="group relative inline-flex h-12 items-center gap-3 overflow-hidden rounded-full bg-ink px-6 text-[15px] font-semibold text-paper"
    >
      <span className="absolute inset-0 translate-y-full bg-accent transition-transform duration-500 [transition-timing-function:cubic-bezier(.7,0,.2,1)] group-hover:translate-y-0" />
      <span className="relative">Download PDF</span>
      <span className="relative transition-transform duration-500 group-hover:translate-y-0.5">↓</span>
    </button>
  );
}
