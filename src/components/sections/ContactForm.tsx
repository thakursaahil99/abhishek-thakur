"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/lib/site";

const needs = ["Magento 2 store", "AEM pages", "Frontend / UI", "Full-time role", "Something else"];

/**
 * No backend: the brief is turned into a pre-filled email so it lands
 * straight in Abhishek's inbox.
 */
export default function ContactForm() {
  const [need, setNeed] = useState(needs[0]);
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "");
    const email = String(f.get("email") ?? "");
    const company = String(f.get("company") ?? "");
    const message = String(f.get("message") ?? "");
    const subject = `${need} — ${name}`;
    const body = [`Hi Abhishek,`, ``, message, ``, `— ${name}`, email, company ? `Company: ${company}` : null, `Looking for: ${need}`]
      .filter((l): l is string => l !== null)
      .join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field =
    "peer w-full border-0 border-b border-line bg-transparent pb-3 pt-6 text-[18px] outline-none transition-colors placeholder:text-transparent focus:border-accent";
  const label =
    "label pointer-events-none absolute left-0 top-6 text-muted transition-all duration-300 peer-focus:top-0 peer-focus:text-accent peer-[:not(:placeholder-shown)]:top-0";

  return (
    <form onSubmit={submit} className="relative rounded-[28px] border border-line bg-card p-6 md:p-10">
      <div className="mb-8 flex items-center justify-between">
        <p className="label text-muted">Order form</p>
        <p className="label text-muted">≈ 1 min</p>
      </div>

      <fieldset>
        <legend className="label mb-4 text-muted">I need help with</legend>
        <div className="flex flex-wrap gap-2">
          {needs.map((n) => {
            const active = n === need;
            return (
              <button
                key={n}
                type="button"
                onClick={() => setNeed(n)}
                aria-pressed={active}
                className={`relative rounded-full border px-4 py-2 text-[14px] transition-colors ${active ? "border-ink text-paper" : "border-line hover:border-ink"}`}
              >
                {active && <motion.span layoutId="need-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <span className="relative">{n}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="relative">
          <input id="name" name="name" required placeholder="Your name" autoComplete="name" className={field} />
          <label htmlFor="name" className={label}>
            Your name *
          </label>
        </div>
        <div className="relative">
          <input id="email" name="email" type="email" required placeholder="Email" autoComplete="email" className={field} />
          <label htmlFor="email" className={label}>
            Email *
          </label>
        </div>
        <div className="relative md:col-span-2">
          <input id="company" name="company" placeholder="Company" autoComplete="organization" className={field} />
          <label htmlFor="company" className={label}>
            Company (optional)
          </label>
        </div>
        <div className="relative md:col-span-2">
          <textarea id="message" name="message" required rows={4} placeholder="Message" className={`${field} resize-none`} />
          <label htmlFor="message" className={label}>
            Tell me about the project *
          </label>
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[34ch] text-sm text-muted">Opens your email app with everything filled in — just hit send.</p>
        <button
          type="submit"
          data-cursor="Send"
          className="group relative inline-flex h-14 items-center justify-center gap-3 overflow-hidden rounded-full bg-accent px-8 text-[15px] font-semibold text-accent-ink"
        >
          <span className="absolute inset-0 translate-y-full bg-ink transition-transform duration-500 [transition-timing-function:cubic-bezier(.7,0,.2,1)] group-hover:translate-y-0" />
          <span className="relative transition-colors duration-500 group-hover:text-paper">Place order</span>
          <span className="relative transition-all duration-500 group-hover:translate-x-1 group-hover:text-paper">→</span>
        </button>
      </div>

      <AnimatePresence>
        {sent && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-6 rounded-xl bg-paper-2 px-4 py-3 text-sm"
            role="status"
          >
            ✓ Order placed — your email app should be open. If not, write to{" "}
            <a className="underline decoration-accent underline-offset-4" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
