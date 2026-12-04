import type { Metadata } from "next";
import PageHead from "@/components/ui/PageHead";
import ShippingLabel from "@/components/ui/ShippingLabel";
import Reveal from "@/components/anim/Reveal";
import ScrollLit from "@/components/anim/ScrollLit";
import SplitReveal from "@/components/anim/SplitReveal";
import Journey from "@/components/sections/Journey";
import SpecSheet from "@/components/sections/SpecSheet";
import TapeMarquee from "@/components/sections/TapeMarquee";
import { principles, site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { getPhotos } from "@/lib/photo";
import Portrait from "@/components/ui/Portrait";

const description = `${site.name} — BCA graduate, IMAX Chandigarh PHP programme, and eCommerce developer at Technodeft since 2022.`;

export const metadata: Metadata = pageMeta({ path: "/about", title: "About", description });

const story = [
  "It started with a BCA from 2018 to 2021, where programming went from a subject I studied to something I did for fun.",
  "Right after graduating I joined the PHP web development programme at IMAX, Chandigarh. I finished in May 2022 with real projects behind me — PHP, MySQL, JavaScript, end to end.",
  "Then came Technodeft. Since 2022 I've worked on storefronts for Dell, SanDisk, Western Digital, PlantShed, Raintree and Meraj Couture — Magento 2 themes and modules, AEM components, checkout fixes and performance passes.",
  "Today most of my time goes into the Dell store. I like the kind of work nobody notices — because the page just loads, and the checkout just works.",
];

export default function AboutPage() {
  const { full: photo } = getPhotos();
  return (
    <>
      <PageHead
        index="About — the long version"
        title="Hi, I'm Abhishek."
        accent={[2]}
        lead={`${site.roleLong} at ${site.company}. I build and maintain storefronts for global brands on Magento 2 and Adobe Experience Manager.`}
      />

      <section className="wrap grid gap-14 pb-28 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="space-y-6">
            <Reveal>
              <div className="relative aspect-[3/4] w-full max-w-[420px] overflow-hidden rounded-[24px] border border-line bg-card">
                <Portrait photo={photo} sizes="(min-width: 768px) 420px, 90vw" />
                <span className="label absolute left-4 top-4 rounded-full bg-accent px-3 py-1.5 text-accent-ink">{site.first} · {site.company}</span>
              </div>
            </Reveal>
            <Reveal className="max-w-[420px]">
              <ShippingLabel />
            </Reveal>
          </div>
        </div>
        <div className="space-y-10 md:col-span-6 md:col-start-7">
          {story.map((s, i) => (
            <ScrollLit key={i} text={s} className="text-[clamp(22px,2.3vw,32px)] font-medium leading-[1.25] tracking-[-0.02em]" />
          ))}
          <Reveal className="grid grid-cols-2 gap-4 pt-6">
            <div className="rounded-2xl border border-line bg-card p-5">
              <p className="label text-muted">Based in</p>
              <p className="mt-2 text-lg font-medium">{site.location}</p>
            </div>
            <div className="rounded-2xl border border-line bg-card p-5">
              <p className="label text-muted">Status</p>
              <p className="mt-2 flex items-center gap-2 text-lg font-medium">
                <span className="pulse h-2 w-2 rounded-full bg-[#22c55e]" />
                Available
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <TapeMarquee />

      <section className="wrap py-28 md:py-36">
        <div className="mb-14 grid gap-6 md:grid-cols-12">
          <p className="label text-muted md:col-span-3">How I work</p>
          <SplitReveal text="Four rules I don't break." accent={[3]} className="display text-[clamp(48px,7vw,116px)] md:col-span-9" />
        </div>
        <Reveal stagger={0.1} className="grid gap-4 md:grid-cols-2">
          {principles.map((p, i) => (
            <div
              key={p.title}
              className="group relative overflow-hidden rounded-[24px] border border-line bg-card p-8 transition-colors duration-500 hover:text-accent-ink md:p-10"
            >
              <div className="absolute inset-0 translate-y-full rounded-[24px] bg-accent transition-transform duration-700 [transition-timing-function:cubic-bezier(.7,0,.2,1)] group-hover:translate-y-0" />
              <div className="relative">
                <span className="font-mono text-sm opacity-60">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-10 text-[clamp(28px,3vw,44px)] font-semibold leading-none tracking-[-0.035em]">{p.title}</h3>
                <p className="mt-4 max-w-[44ch] text-[16px] leading-relaxed opacity-75">{p.text}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      <Journey label="Journey" />
      <SpecSheet label="Skills" />
    </>
  );
}
