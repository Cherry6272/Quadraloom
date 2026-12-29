import React from "react";
import { CornerTicks } from "@/components/ArchitecturalElements";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#C7CDD4]/15 bg-[#080A0D] pt-32 pb-16 lg:pt-40 lg:pb-24">
      <div aria-hidden="true" className="architectural-grid pointer-events-none absolute inset-0 opacity-65" />
      <div aria-hidden="true" className="silver-sheen pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative border-l border-[#C7CDD4]/25 pl-6 sm:pl-8 space-y-6">
          <div className="inline-flex items-center gap-3 border border-[#C7CDD4]/25 bg-[#11151A]/90 px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C7CDD4]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C7CDD4]">
              {eyebrow}
            </span>
          </div>

          <h1 className="max-w-4xl font-heading text-4xl font-semibold leading-[1.05] tracking-[-0.025em] text-white sm:text-5xl lg:text-6xl">
            <span className="text-platinum-gradient">{title}</span>
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[#E8EBEF]/85 sm:text-lg">
            {description}
          </p>

          <CornerTicks className="-inset-y-2 -left-px right-auto w-3 opacity-60" />
        </div>
      </div>
    </section>
  );
}
