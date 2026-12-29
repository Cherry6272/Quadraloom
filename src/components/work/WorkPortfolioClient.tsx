"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

export function WorkPortfolioClient() {
  const [selectedIndustry, setSelectedIndustry] = useState<string>("All");
  const [selectedService, setSelectedService] = useState<string>("All");

  const industryOptions = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.industry)))],
    []
  );

  const serviceOptions = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.serviceCategory)))],
    []
  );

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchIndustry =
        selectedIndustry === "All" || p.industry === selectedIndustry;
      const matchService =
        selectedService === "All" || p.serviceCategory === selectedService;
      return matchIndustry && matchService;
    });
  }, [selectedIndustry, selectedService]);

  const resetFilters = () => {
    setSelectedIndustry("All");
    setSelectedService("All");
  };

  return (
    <div className="space-y-12">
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
          {filteredProjects.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col overflow-hidden border border-[#C7CDD4]/18 bg-[#11151A] transition-colors duration-300 hover:border-[#C7CDD4]/55"
            >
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
                    <span className="text-[#C7CDD4]/60">{project.serviceCategory}</span>
                  </div>
                  <h2 className="font-heading text-2xl font-semibold text-white">
                    {project.name}
                  </h2>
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
          ))}
        </div>
      )}
    </div>
  );
}
