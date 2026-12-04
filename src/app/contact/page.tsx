import type { Metadata } from "next";
import Reveal from "@/components/anim/Reveal";
import SplitReveal from "@/components/anim/SplitReveal";
import ContactForm from "@/components/sections/ContactForm";
import CopyEmail from "@/components/ui/CopyEmail";
import Clock from "@/components/ui/Clock";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { getPhotos } from "@/lib/photo";
import Portrait from "@/components/ui/Portrait";

const description = `Get in touch with ${site.name} — Magento 2, AEM and frontend work, or a full-time role.`;

export const metadata: Metadata = pageMeta({ path: "/contact", title: "Contact", description });

const steps = [
  ["Brief", "You tell me what the store needs — goals, timeline, links."],
  ["Call", "A short call to understand the problem properly."],
  ["Plan", "Scope, approach and an honest estimate."],
  ["Ship", "Regular updates, then launch and handover."],
];

export default function ContactPage() {
  const { bust } = getPhotos();
  const links = [
    site.linkedin && { label: "LinkedIn", href: site.linkedin },
    site.github && { label: "GitHub", href: site.github },
    site.phone && { label: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <>
      <header className="wrap pb-14 pt-36 md:pt-44">
        <Reveal>
          <p className="label mb-6 flex items-center gap-2 text-muted">
            <span className="pulse h-2 w-2 rounded-full bg-[#22c55e]" />
            {site.available}
          </p>
        </Reveal>
        <SplitReveal as="h1" trigger="ready" text="Let's talk." accent={[1]} className="display text-[clamp(80px,17vw,300px)]" />
      </header>

      <section className="wrap grid gap-12 pb-28 md:grid-cols-12">
        <div className="space-y-10 md:col-span-5">
          <Reveal className="flex items-center gap-5 rounded-[24px] border border-line bg-card p-4">
            <div className="relative aspect-[4/5] w-28 shrink-0 overflow-hidden rounded-[16px] md:w-32">
              <Portrait photo={bust} sizes="140px" />
            </div>
            <div>
              <p className="serif text-[28px] italic leading-none">Hi, I&apos;m {site.first}.</p>
              <p className="mt-2 text-[15px] leading-snug text-muted">I read every message myself and reply within a day.</p>
              <p className="label mt-3 flex items-center gap-2 text-ink">
                <span className="pulse h-2 w-2 rounded-full bg-[#22c55e]" />
                Online · IST
              </p>
            </div>
          </Reveal>
          <Reveal>
            <p className="text-[clamp(18px,1.6vw,22px)] leading-relaxed text-muted">
              A Magento 2 store that needs work, AEM pages to build, or a team looking for an eCommerce developer — send the details and I&apos;ll get back to you.
            </p>
          </Reveal>
          <Reveal className="rounded-[24px] border border-line bg-card p-6">
            <CopyEmail />
          </Reveal>
          <Reveal stagger={0.08} className="grid grid-cols-2 gap-4">
            <div className="rounded-[20px] border border-line p-5">
              <p className="label text-muted">Local time</p>
              <p className="mt-2 font-mono text-xl">
                <Clock />
              </p>
            </div>
            <div className="rounded-[20px] border border-line p-5">
              <p className="label text-muted">Based in</p>
              <p className="mt-2 text-xl font-medium">{site.location}</p>
            </div>
          </Reveal>
          {links.length > 0 && (
            <Reveal className="flex flex-wrap gap-2">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="rounded-full border border-line px-5 py-2.5 text-[14px] font-medium transition-colors hover:bg-ink hover:text-paper"
                >
                  {l.label} ↗
                </a>
              ))}
            </Reveal>
          )}
        </div>
        <Reveal className="md:col-span-7" delay={0.15}>
          <ContactForm />
        </Reveal>
      </section>

      <section className="wrap pb-32">
        <p className="label mb-8 text-muted">What happens next</p>
        <Reveal as="ol" stagger={0.1} className="grid gap-4 md:grid-cols-4">
          {steps.map(([t, d], i) => (
            <li key={t} className="rounded-[22px] bg-paper-2 p-6">
              <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-8 text-2xl font-semibold tracking-[-0.03em]">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{d}</p>
            </li>
          ))}
        </Reveal>
      </section>
    </>
  );
}
