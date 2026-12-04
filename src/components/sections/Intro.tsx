import { site, stats } from "@/lib/site";
import ScrollLit from "../anim/ScrollLit";
import CountUp from "../anim/CountUp";
import Reveal from "../anim/Reveal";
import TLink from "../shell/TLink";
import Portrait from "../ui/Portrait";

export default function Intro({ photo }: { photo?: string }) {
  return (
    <section id="intro" className="wrap py-28 md:py-40">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <Reveal className="sticky top-28 space-y-5">
            <p className="label text-muted">Hello —</p>
            <div className="relative aspect-[3/4] w-44 overflow-hidden rounded-2xl border border-line bg-card md:w-full md:max-w-[240px]">
              <Portrait photo={photo} sizes="240px" />
              <div className="absolute inset-x-2 bottom-2 rounded-xl bg-[#06100c]/70 px-3 py-2 text-[#eaf0e4] backdrop-blur-md">
                <p className="text-[13px] font-semibold leading-tight">{site.name}</p>
                <p className="label text-[9px] text-[#eaf0e4]/60">{site.role}</p>
              </div>
            </div>
          </Reveal>
        </div>
        <div className="md:col-span-9">
          <ScrollLit
            text={site.intro}
            highlight={[15, 16]}
            className="text-[clamp(26px,3.6vw,54px)] font-medium leading-[1.08] tracking-[-0.025em]"
          />
          <Reveal className="mt-10">
            <TLink href="/about" className="group inline-flex items-center gap-3 text-[15px] font-medium" data-cursor="Read">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition-colors duration-500 group-hover:bg-accent group-hover:text-accent-ink">
                →
              </span>
              <span className="roll">
                <span>The longer story</span>
                <span className="text-accent">The longer story</span>
              </span>
            </TLink>
          </Reveal>
        </div>
      </div>

      <Reveal stagger={0.1} className="mt-24 grid grid-cols-2 border-t border-line md:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className={`border-line py-8 pr-4 ${i % 2 === 0 ? "border-r" : ""} md:border-r md:last:border-r-0 ${i > 0 ? "md:pl-8" : ""} ${i % 2 === 1 ? "pl-6" : ""}`}>
            <p className="display text-[clamp(56px,7vw,112px)]">
              <CountUp to={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-3 max-w-[18ch] text-sm text-muted">{s.label}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
