import Marquee from "../anim/Marquee";

const brands = ["Dell", "SanDisk", "Western Digital", "PlantShed", "Raintree", "Meraj Couture"];
const stack = ["Magento 2", "AEM", "PHP", "GraphQL", "MySQL", "Tailwind CSS", "Alpine.js", "Next.js"];

/** Two strips of "packing tape" crossing each other. */
export default function TapeMarquee() {
  return (
    <section aria-label="Brands and stack" className="relative z-10 -my-6 overflow-hidden py-16">
      <div className="-mx-[5vw] night -rotate-[2.5deg] bg-accent py-4 text-accent-ink shadow-[0_10px_30px_-10px_rgba(0,0,0,.35)]">
        <Marquee speed={70}>
          {brands.map((b) => (
            <span key={b} className="display flex items-center gap-8 pr-8 text-[clamp(32px,5vw,72px)] uppercase">
              {b}
              <span className="serif text-[0.7em] normal-case italic">✦</span>
            </span>
          ))}
        </Marquee>
      </div>
      <div className="-mx-[5vw] -mt-3 night rotate-[1.8deg] py-3">
        <Marquee speed={50} reverse>
          {stack.map((s) => (
            <span key={s} className="label flex items-center gap-6 pr-6 text-[13px] md:text-[15px]">
              {s}
              <span className="text-accent">—</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
