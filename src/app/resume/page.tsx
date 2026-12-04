import type { Metadata } from "next";
import Reveal from "@/components/anim/Reveal";
import SplitReveal from "@/components/anim/SplitReveal";
import PrintButton from "@/components/ui/PrintButton";
import Barcode from "@/components/ui/Barcode";
import Avatar from "@/components/ui/Avatar";
import { getPhotos } from "@/lib/photo";
import TLink from "@/components/shell/TLink";
import { journey, newStack, projects, site, skills } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

const description = `Résumé of ${site.name}, ${site.roleLong} — 4+ years of Magento 2, Adobe Experience Manager, PHP and modern frontend work at ${site.company}.`;

export const metadata: Metadata = pageMeta({ path: "/resume", title: "Résumé", description });

const experience = [
  "Build and maintain Magento 2 storefronts — themes, custom modules, checkout customisation and GraphQL-driven pages.",
  "Most of my current work is on the Dell store: catalog, product pages and checkout features, fixes and performance passes.",
  "Built Adobe Experience Manager pages and components for SanDisk and Western Digital — category listings, product pages and campaign sections.",
  "Rebuilt the PlantShed storefront frontend with Tailwind CSS and Alpine.js; custom modules and integrations for Raintree; brand theme and tailored checkout for Meraj Couture.",
];

function H({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="print-accent label mb-4 flex items-center gap-3 text-accent">
      {children}
      <span className="h-px flex-1 bg-line" />
    </h2>
  );
}

export default function ResumePage() {
  const { face } = getPhotos();
  const contact = [
    site.email,
    site.phone,
    site.url.replace(/^https?:\/\//, ""),
    site.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
    site.github.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
  ].filter(Boolean);

  const edu = journey.filter((j) => j.kind !== "Work");
  const work = journey.find((j) => j.kind === "Work")!;

  return (
    <>
      <div className="no-print wrap flex flex-col gap-8 pb-12 pt-36 md:flex-row md:items-end md:justify-between md:pt-44">
        <div>
          <p className="label mb-6 text-muted">Résumé — one page</p>
          <SplitReveal as="h1" trigger="ready" text="The short version." accent={[2]} className="display text-[clamp(56px,10vw,170px)]" />
        </div>
        <Reveal className="flex shrink-0 flex-wrap gap-3" delay={0.3}>
          <PrintButton />
          <TLink
            href="/contact"
            className="inline-flex h-12 items-center rounded-full border border-line px-6 text-[15px] font-medium transition-colors hover:bg-paper-2"
          >
            Contact me
          </TLink>
        </Reveal>
      </div>

      <div className="wrap pb-32">
        <Reveal>
          <div className="print-sheet mx-auto max-w-[980px] rounded-[28px] border border-line bg-card p-7 shadow-[0_50px_100px_-60px_rgba(0,0,0,.5)] md:p-14">
            {/* Header */}
            <div className="flex flex-col gap-6 border-b-2 border-ink pb-8 md:flex-row md:items-end md:justify-between">
              <div className="flex items-center gap-5 md:gap-7">
                <Avatar src={face} size={104} className="hidden border-2 border-line sm:inline-flex print:inline-flex" />
                <div>
                <p className="display text-[clamp(44px,6vw,76px)]">{site.name}</p>
                <p className="mt-2 text-lg font-medium">
                  {site.roleLong} <span className="print-accent text-accent">·</span> Magento 2 · AEM · PHP · Next.js
                </p>
                </div>
              </div>
              <ul className="space-y-1 font-mono text-[12.5px] text-muted md:text-right">
                {contact.map((c) => (
                  <li key={c}>{c}</li>
                ))}
                <li>{site.location}</li>
              </ul>
            </div>

            <div className="mt-10 grid gap-12 md:grid-cols-[1fr_270px]">
              <div className="space-y-10">
                <section>
                  <H>Summary</H>
                  <p className="text-[15px] leading-relaxed">{site.summary}</p>
                </section>

                <section className="break-inside-avoid rounded-2xl border border-dashed border-accent/60 bg-accent/[0.06] p-5">
                  <H>New stack</H>
                  <p className="text-[14.5px] leading-relaxed">{newStack.note}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {newStack.items.map((s) => (
                      <span key={s} className="rounded-full border border-line bg-card px-3 py-1 font-mono text-[12px]">
                        {s}
                      </span>
                    ))}
                  </div>
                </section>

                <section>
                  <H>Experience</H>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl font-semibold tracking-[-0.02em]">
                      {work.title} — {work.place}
                    </h3>
                    <span className="font-mono text-[12.5px] text-muted">{work.period}</span>
                  </div>
                  <ul className="mt-3 space-y-2 text-[14.5px] leading-relaxed">
                    {experience.map((e) => (
                      <li key={e} className="flex gap-3">
                        <span className="print-accent mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{e}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <H>Selected projects</H>
                  <div className="space-y-4">
                    {projects.map((p) => (
                      <div key={p.slug} className="break-inside-avoid">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-[16px] font-semibold">
                            {p.name} <span className="font-normal text-muted">· {p.role}</span>
                          </h3>
                          <span className="font-mono text-[12px] text-muted">
                            {p.platform} · {p.year}
                          </span>
                        </div>
                        <p className="mt-1 text-[14px] leading-relaxed text-muted">{p.summary}</p>
                        {p.url && <p className="mt-0.5 font-mono text-[12px] text-muted">{p.url.replace(/^https?:\/\/(www\.)?/, "")}</p>}
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <aside className="space-y-10">
                <section>
                  <H>Core skills</H>
                  <ul className="space-y-1.5 text-[13.5px]">
                    {[
                      "Magento 2 / Adobe Commerce",
                      "Adobe Experience Manager",
                      "Shopify · WordPress",
                      "PHP · Laravel · MySQL",
                      "Node.js · Python · Django",
                      "Next.js · React · TypeScript",
                      "LLM integrations · RAG pipelines",
                      "Tailwind CSS · Alpine.js",
                    ].map((s) => (
                      <li key={s} className="flex gap-2">
                        <span className="print-accent text-accent">▸</span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <H>Education</H>
                  <div className="space-y-5">
                    {edu.map((e) => (
                      <div key={e.title}>
                        <p className="text-[14.5px] font-semibold leading-snug">{e.title}</p>
                        <p className="text-[13.5px] text-muted">{e.place}</p>
                        <p className="font-mono text-[12px] text-muted">{e.period}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <H>Brands</H>
                  <p className="text-[13.5px] leading-relaxed text-muted">{projects.map((p) => p.client).join(" · ")}</p>
                </section>

                <section>
                  <H>Availability</H>
                  <p className="text-[13.5px] leading-relaxed text-muted">{site.available}. Remote-friendly, IST.</p>
                </section>
              </aside>
            </div>

            {/* Every language, framework and tool */}
            <section className="mt-12 break-inside-avoid">
              <H>Languages, frameworks &amp; tools</H>
              <div className="overflow-hidden rounded-2xl border border-line">
                {skills.map((g, i) => (
                  <div
                    key={g.group}
                    className={`grid gap-2 px-4 py-3.5 sm:grid-cols-[190px_1fr] sm:items-center sm:gap-4 ${i > 0 ? "border-t border-line" : ""} ${i % 2 === 0 ? "bg-paper-2/40" : ""}`}
                  >
                    <p className="text-[13.5px] font-semibold">{g.group}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {g.items.map((s) => (
                        <span key={s} className="rounded-full border border-line bg-card px-2.5 py-0.5 font-mono text-[11.5px]">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Résumé footer — prints with the PDF */}
            <footer className="mt-12 break-inside-avoid">
              <div className="border-t border-dashed border-line pt-6">
                <p className="text-[13.5px] leading-relaxed text-muted">
                  I hereby declare that the information given above is true and correct to the best of my knowledge.
                </p>
                <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
                  <div className="space-y-1 font-mono text-[12.5px] text-muted">
                    <p>Place: {site.location}</p>
                    <p>Date: ____________</p>
                  </div>
                  <div className="text-right">
                    <p className="serif text-3xl italic leading-none">{site.name}</p>
                    <p className="label mt-2 text-muted">Signature</p>
                  </div>
                </div>
              </div>
              <div className="mt-8 flex flex-col gap-4 border-t-2 border-ink pt-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span className="print-accent flex h-9 w-9 items-center justify-center rounded-full bg-accent font-mono text-[12px] font-bold text-accent-ink">
                    {site.initials}
                  </span>
                  <div className="leading-tight">
                    <p className="text-[14px] font-semibold">{site.name}</p>
                    <p className="text-[12.5px] text-muted">{site.roleLong}</p>
                  </div>
                </div>
                <div className="font-mono text-[12px] text-muted sm:text-center">
                  <p>{site.email}</p>
                  <p>{site.url.replace(/^https?:\/\//, "")}</p>
                </div>
                <Barcode seed={site.name} className="h-9 w-36 text-ink" />
              </div>
            </footer>
          </div>
        </Reveal>
        <p className="no-print mt-6 text-center text-sm text-muted">Tip: “Download PDF” opens the print dialog — choose “Save as PDF”.</p>
      </div>
    </>
  );
}
