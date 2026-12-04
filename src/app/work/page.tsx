import type { Metadata } from "next";
import PageHead from "@/components/ui/PageHead";
import WorkGrid from "@/components/sections/WorkGrid";
import { projects } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

const description =
  "Case studies of Magento 2 and Adobe Experience Manager storefronts built for Dell, SanDisk, Western Digital, PlantShed, Raintree and Meraj Couture.";

export const metadata: Metadata = pageMeta({ path: "/work", title: "Work", description });

export default function WorkPage() {
  const magento = projects.filter((p) => p.platform === "Magento 2").length;
  const aem = projects.filter((p) => p.platform === "AEM").length;
  return (
    <>
      <PageHead
        index={`Catalogue — ${String(projects.length).padStart(2, "0")} items`}
        title="All work."
        accent={[1]}
        lead="Every storefront I've worked on at Technodeft — from Magento 2 builds with custom modules to AEM pages for global storage brands."
        aside={
          <dl className="grid grid-cols-3 gap-4 text-center">
            {[
              [projects.length, "Projects"],
              [magento, "Magento 2"],
              [aem, "AEM"],
            ].map(([n, l]) => (
              <div key={l} className="rounded-2xl border border-line bg-card p-4">
                <dt className="label text-muted">{l}</dt>
                <dd className="display mt-2 text-5xl">{String(n).padStart(2, "0")}</dd>
              </div>
            ))}
          </dl>
        }
      />
      <WorkGrid />
    </>
  );
}
