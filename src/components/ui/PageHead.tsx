import type { ReactNode } from "react";
import SplitReveal from "../anim/SplitReveal";
import Reveal from "../anim/Reveal";

/** Shared page header: index label, giant title, optional lead + aside. */
export default function PageHead({
  index,
  title,
  accent = [],
  lead,
  aside,
}: {
  index: string;
  title: string;
  accent?: number[];
  lead?: string;
  aside?: ReactNode;
}) {
  return (
    <header className="wrap pb-16 pt-36 md:pb-24 md:pt-44">
      <Reveal>
        <p className="label mb-6 text-muted">{index}</p>
      </Reveal>
      <SplitReveal as="h1" trigger="ready" text={title} accent={accent} className="display text-[clamp(60px,12vw,210px)]" />
      {(lead || aside) && (
        <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
          {lead && (
            <Reveal className="md:col-span-6" delay={0.3}>
              <p className="text-[clamp(18px,1.6vw,22px)] leading-relaxed text-muted">{lead}</p>
            </Reveal>
          )}
          {aside && (
            <Reveal className="md:col-span-5 md:col-start-8" delay={0.4}>
              {aside}
            </Reveal>
          )}
        </div>
      )}
      <div className="perf mt-14" />
    </header>
  );
}
