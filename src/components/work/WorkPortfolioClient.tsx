"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "@/data/projects";
import { CornerTicks } from "@/components/ArchitecturalElements";
import { cn } from "@/lib/utils";

export function WorkPortfolioClient() {
  const [selectedIndustry, setSelectedIndustry] = useState<string>("All");
  const [selectedService, setSelectedService] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");
  const [activeSlug, setActiveSlug] = useState<string>(projects[0].slug);

  const industryOptions = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.industry)))],
    []
  );

  const serviceOptions = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.serviceCategory)))],
    []
  );

  const statusOptions = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.status)))],
    []
  );

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchIndustry =
        selectedIndustry === "All" || p.industry === selectedIndustry;
      const matchService =
        selectedService === "All" || p.serviceCategory === selectedService;
      const matchStatus =
        selectedStatus === "All" || p.status === selectedStatus;
      return matchIndustry && matchService && matchStatus;
    });
  }, [selectedIndustry, selectedService, selectedStatus]);

  const activeProject = useMemo(() => {
    return (
      filteredProjects.find((p) => p.slug === activeSlug) ??
      filteredProjects[0] ??
      projects[0]
    );
  }, [filteredProjects, activeSlug]);

  const activeIndex = filteredProjects.findIndex(
    (p) => p.slug === activeProject.slug
  );

  const stepActive = (dir: -1 | 1) => {
    if (filteredProjects.length <= 1) return;
    const base = activeIndex >= 0 ? activeIndex : 0;
    const nextIdx =
      (base + dir + filteredProjects.length) % filteredProjects.length;
    setActiveSlug(filteredProjects[nextIdx].slug);
  };

  const resetFilters = () => {
    setSelectedIndustry("All");
    setSelectedService("All");
    setSelectedStatus("All");
  };

  return (
    <div className="space-y-10">
      {/* Work Status Bar */}
      <div className="border border-[#C7CDD4]/20 bg-[#11151A] px-5 py-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center gap-2.5 border border-[#C7CDD4]/25 bg-[#080A0D] px-3 py-1.5">
              <span className="relative flex h-2 w-2 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white">
                Work Status: Active Delivery
              </span>
            </div>

            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#C7CDD4]">
              {`Showing ${filteredProjects.length} / ${projects.length} Systems`}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C7CDD4]/70">
              Status:
            </span>
            {statusOptions.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setSelectedStatus(st)}
                className={cn(
                  "border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors",
                  selectedStatus === st
                    ? "border-white bg-white text-[#080A0D]"
                    : "border-[#C7CDD4]/25 bg-[#080A0D] text-[#C7CDD4] hover:border-[#C7CDD4]/60 hover:text-white"
                )}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Active Project Container */}
      {filteredProjects.length > 0 && (
        <div className="platinum-card relative overflow-hidden">
          <CornerTicks />
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C7CDD4]/15 bg-[#080A0D]/85 px-6 py-3.5">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 bg-white" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white">
                {`Active Container // ${activeProject.name}`}
              </span>
              <span className="border border-[#C7CDD4]/25 bg-[#191F26] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-[#C7CDD4]">
                {activeProject.status}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepActive(-1)}
                disabled={filteredProjects.length <= 1}
                aria-label="Previous active project"
                className="inline-flex h-8 w-8 items-center justify-center border border-[#C7CDD4]/25 bg-[#11151A] text-[#E8EBEF] transition-colors hover:border-white disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="px-2 font-mono text-xs text-[#C7CDD4]">
                {`${(activeIndex >= 0 ? activeIndex : 0) + 1} / ${filteredProjects.length}`}
              </span>
              <button
                type="button"
                onClick={() => stepActive(1)}
                disabled={filteredProjects.length <= 1}
                aria-label="Next active project"
                className="inline-flex h-8 w-8 items-center justify-center border border-[#C7CDD4]/25 bg-[#11151A] text-[#E8EBEF] transition-colors hover:border-white disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#C7CDD4]/15 bg-[#080A0D] lg:col-span-6 lg:aspect-auto lg:min-h-[340px] lg:border-b-0 lg:border-r">
              <Image
                src={activeProject.image}
                alt={activeProject.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A0D]/70 via-transparent to-transparent"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#C7CDD4]">
                  <span>{activeProject.industry}</span>
                  <span aria-hidden="true">/</span>
                  <span>{activeProject.serviceCategory}</span>
                </div>
                <h2 className="font-heading text-3xl font-semibold text-white">
                  {activeProject.name}
                </h2>
                <p className="text-sm leading-relaxed text-[#E8EBEF]/85 sm:text-base">
                  {activeProject.overview}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {activeProject.deliverables.map((d) => (
                    <span
                      key={d}
                      className="border border-[#C7CDD4]/18 bg-[#080A0D] px-3 py-1 font-mono text-[11px] text-[#E8EBEF]/85"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#C7CDD4]/15 pt-5">
                <Link
                  href={`/work/${activeProject.slug}`}
                  className="inline-flex items-center gap-2 border border-white bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#080A0D] transition-colors hover:bg-[#E8EBEF]"
                >
                  <span>Open Case Study</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="font-mono text-xs uppercase tracking-[0.16em] text-[#C7CDD4] hover:text-white"
                >
                  Discuss Similar System →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Industry & Service Filters */}
      <div className="grid grid-cols-1 gap-6 border border-[#C7CDD4]/15 bg-[#11151A] p-6 lg:grid-cols-2">
        <div className="space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C7CDD4]">
            Filter by Industry
          </p>
          <div className="flex flex-wrap gap-2">
            {industryOptions.map((ind) => (
              <button
                key={ind}
                type="button"
                onClick={() => setSelectedIndustry(ind)}
                className={cn(
                  "border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  selectedIndustry === ind
                    ? "border-white bg-white text-[#080A0D]"
                    : "border-[#C7CDD4]/25 bg-[#080A0D] text-[#E8EBEF]/80 hover:border-[#C7CDD4]/60 hover:text-white"
                )}
              >
                {ind}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C7CDD4]">
            Filter by Service Category
          </p>
          <div className="flex flex-wrap gap-2">
            {serviceOptions.map((svc) => (
              <button
                key={svc}
                type="button"
                onClick={() => setSelectedService(svc)}
                className={cn(
                  "border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  selectedService === svc
                    ? "border-white bg-white text-[#080A0D]"
                    : "border-[#C7CDD4]/25 bg-[#080A0D] text-[#E8EBEF]/80 hover:border-[#C7CDD4]/60 hover:text-white"
                )}
              >
                {svc}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Portfolio Grid */}
      {filteredProjects.length === 0 ? (
        <div className="border border-[#C7CDD4]/15 bg-[#11151A] p-12 text-center space-y-4">
          <p className="font-heading text-xl text-white">
            No projects match the selected filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="border border-[#C7CDD4]/40 px-5 py-2 text-sm text-white hover:border-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const isSelected = project.slug === activeProject.slug;
            return (
              <article
                key={project.slug}
                className={cn(
                  "platinum-card group flex flex-col overflow-hidden transition-colors duration-300",
                  isSelected && "border-[#C7CDD4]/70"
                )}
              >
                <div className="flex items-center justify-between border-b border-[#C7CDD4]/12 bg-[#080A0D]/80 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#C7CDD4]">
                  <span>{project.status}</span>
                  <button
                    type="button"
                    onClick={() => setActiveSlug(project.slug)}
                    className={cn(
                      "px-2 py-0.5 border transition-colors",
                      isSelected
                        ? "border-white bg-white text-[#080A0D]"
                        : "border-[#C7CDD4]/25 text-[#E8EBEF] hover:border-white"
                    )}
                  >
                    {isSelected ? "Active" : "Inspect"}
                  </button>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#C7CDD4]/15 bg-[#191F26]">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 space-y-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[#C7CDD4]">
                      <span>{project.industry}</span>
                      <span className="text-[#C7CDD4]/60">
                        {project.serviceCategory}
                      </span>
                    </div>
                    <h3 className="font-heading text-2xl font-semibold text-white">
                      {project.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#E8EBEF]/80">
                      {project.shortDescription}
                    </p>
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
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
