import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { getGallery } from "@/lib/photo";
import ProjectDetail from "@/components/sections/ProjectDetail";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return { title: "Project not found", robots: { index: false } };
  return {
    ...pageMeta({
      path: `/work/${p.slug}`,
      title: `${p.name} — ${p.platform} case study`,
      description: p.summary,
      type: "article",
      image: false, // this route has its own opengraph-image
    }),
    keywords: [...new Set([p.client, p.platform, p.category, ...p.stack.flatMap((s) => s.items), site.name])],
  };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: `${project.name} storefront`,
        headline: `${project.name} — ${project.platform} case study`,
        description: project.summary,
        url: `${site.url}/work/${project.slug}`,
        image: project.image ? `${site.url}${project.image}` : undefined,
        creator: { "@id": `${site.url}/#person` },
        about: { "@type": "Organization", name: project.client, url: project.url },
        keywords: project.stack.flatMap((s) => s.items).join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Work", item: `${site.url}/work` },
          { "@type": "ListItem", position: 3, name: project.name, item: `${site.url}/work/${project.slug}` },
        ],
      },
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <ProjectDetail key={project.slug} project={project} next={next} gallery={getGallery(project.slug)} />
    </>
  );
}
