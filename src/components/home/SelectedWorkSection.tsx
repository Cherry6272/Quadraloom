import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { SectionEyebrow } from "@/components/ArchitecturalElements";

export function SelectedWorkSection() {
  return (
    <section className="border-b border-[#C7CDD4]/15 bg-[#11151A] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="space-y-4">
              <SectionEyebrow code="03" label="Selected Work" />
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Systems engineered in production.
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 border border-[#C7CDD4]/30 bg-[#080A0D] px-5 py-2.5 text-sm text-[#E8EBEF] transition-colors hover:border-white hover:text-white"
            >
              <span>Filter All Projects</span>
              <ArrowUpRight className="h-4 w-4 text-[#C7CDD4]" />
            </Link>
          </div>
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <StaggerItem
              key={project.slug}
              className="platinum-card group flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-[#C7CDD4]/12 bg-[#080A0D]/70 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C7CDD4]">
                <span>{`PRJ-0${idx + 1} // ${project.industry}`}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#C7CDD4]/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#C7CDD4]/15 bg-[#080A0D]">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A0D]/75 via-transparent to-transparent"
                />
                <span className="absolute bottom-3 left-4 border border-[#C7CDD4]/25 bg-[#080A0D]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-[#E8EBEF] backdrop-blur-sm">
                  {project.serviceCategory}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                <div className="space-y-2.5">
                  <h3 className="font-heading text-2xl font-semibold text-white">
                    {project.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#E8EBEF]/80">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.scope.slice(0, 2).map((item) => (
                    <span
                      key={item}
                      className="border border-[#C7CDD4]/15 bg-[#080A0D]/80 px-2.5 py-1 font-mono text-[10px] text-[#C7CDD4]/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="border-t border-[#C7CDD4]/12 pt-4">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-white transition-colors hover:text-[#C7CDD4]"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#C7CDD4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
