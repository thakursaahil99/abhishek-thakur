import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/lib/site";
import { getGallery } from "@/lib/photo";
import ProjectDetail from "@/components/sections/ProjectDetail";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return { title: "Project not found" };
  return { title: p.name, description: p.summary };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  return <ProjectDetail key={project.slug} project={project} next={next} gallery={getGallery(project.slug)} />;
}
