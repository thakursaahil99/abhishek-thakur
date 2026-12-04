import TLink from "@/components/shell/TLink";
import SplitReveal from "@/components/anim/SplitReveal";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[90svh] flex-col justify-center pb-20 pt-36">
      <p className="label mb-6 text-muted">Error 404 · SKU not found</p>
      <SplitReveal as="h1" trigger="ready" text="Out of stock." accent={[2]} className="display text-[clamp(72px,15vw,260px)]" />
      <p className="mt-8 max-w-[40ch] text-lg text-muted">This page sold out — or never existed. The rest of the catalogue is still on the shelf.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <TLink href="/" className="inline-flex h-12 items-center rounded-full bg-ink px-6 font-semibold text-paper">
          Back to home
        </TLink>
        <TLink href="/work" className="inline-flex h-12 items-center rounded-full border border-line px-6 font-medium">
          Browse work
        </TLink>
      </div>
    </section>
  );
}
