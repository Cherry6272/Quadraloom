import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.name} — Case Study`,
    description: project.shortDescription,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const caseStudySchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${project.name} — ${project.serviceCategory}`,
    description: project.overview,
    creator: { "@id": `${siteConfig.url}/#organization` },
    url: `${siteConfig.url}/work/${project.slug}`,
    about: project.industry,
  };

  return (
    <main className="bg-[#080A0D] pt-32 pb-24 lg:pt-40">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: project.name, path: `/work/${project.slug}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudySchema) }}
      />
      <div className="mx-auto max-w-6xl px-6 lg:px-8 space-y-14">
        <div className="space-y-6">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#C7CDD4] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Selected Work</span>
          </Link>

          <div className="flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-[0.18em] text-[#C7CDD4]">
            <span>{project.industry}</span>
            <span aria-hidden="true">/</span>
            <span>{project.serviceCategory}</span>
            <span className="border border-[#C7CDD4]/25 bg-[#11151A] px-2.5 py-0.5 text-[10px] text-white">
              {project.status}
            </span>
          </div>

          <h1 className="font-heading text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {project.name}
          </h1>

          <p className="max-w-3xl text-lg leading-relaxed text-[#E8EBEF]/85">
            {project.overview}
          </p>
        </div>

        <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#C7CDD4]/20 bg-[#11151A]">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 1152px"
            className="object-cover"
          />
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="border border-[#C7CDD4]/15 bg-[#11151A] p-6 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#C7CDD4]">
              Operational Context
            </h2>
            <p className="text-sm leading-relaxed text-[#E8EBEF]/85">
              {project.context}
            </p>
          </div>

          <div className="border border-[#C7CDD4]/15 bg-[#11151A] p-6 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#C7CDD4]">
              Engineering Scope
            </h2>
            <ul className="space-y-2.5">
              {project.scope.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#E8EBEF]/90"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C7CDD4]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#C7CDD4]/15 bg-[#11151A] p-6 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#C7CDD4]">
              Key Deliverables
            </h2>
            <ul className="space-y-2.5">
              {project.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#E8EBEF]/90"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C7CDD4]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border border-[#C7CDD4]/20 bg-[#11151A] p-8 space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C7CDD4]">
            Case Study Verification Notice
          </p>
          <p className="text-sm leading-relaxed text-[#E8EBEF]/80">
            {project.caseStudyNote}
          </p>
        </div>

        <div className="flex flex-col items-start justify-between gap-6 border-t border-[#C7CDD4]/15 pt-10 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-heading text-2xl font-semibold text-white">
              Building a similar system?
            </h2>
            <p className="mt-1 text-sm text-[#C7CDD4]/80">
              Discuss your operational goals and technical architecture with our team.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border border-white bg-white px-6 py-3 text-sm font-semibold text-[#080A0D] transition-colors hover:bg-[#E8EBEF]"
          >
            <span>Discuss a Project</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
