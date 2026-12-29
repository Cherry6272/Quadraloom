"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { approachStages } from "@/data/approach";
import { Reveal } from "@/components/MotionPrimitives";
import { CornerTicks, SectionEyebrow } from "@/components/ArchitecturalElements";
import { cn } from "@/lib/utils";

const stageDetails: Record<
  string,
  { output: string; gate: string }
> = {
  "01": {
    output: "System audit brief, stakeholder workflow map, and technical risk register.",
    gate: "Validated problem scope & target operational outcomes.",
  },
  "02": {
    output: "Domain data model, API contracts, integration topology, and security baseline.",
    gate: "Signed-off system architecture & scalability plan.",
  },
  "03": {
    output: "Design tokens, component hierarchy, responsive layouts, and accessibility spec.",
    gate: "Interactive UI architecture ready for engineering handoff.",
  },
  "04": {
    output: "Production TypeScript modules, automated tests, CI/CD, and observability hooks.",
    gate: "Verified staging & production readiness.",
  },
  "05": {
    output: "Telemetry review, iterative capability expansion, and reliability hardening.",
    gate: "Sustained operational leverage as business needs evolve.",
  },
};

export function ApproachSection() {
  const [activeStep, setActiveStep] = useState(approachStages[0].step);
  const current =
    approachStages.find((s) => s.step === activeStep) ?? approachStages[0];
  const detail = stageDetails[current.step];

  return (
    <section className="border-b border-[#C7CDD4]/15 bg-[#080A0D] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-14">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-4">
              <SectionEyebrow code="04" label="Our Approach" />
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Disciplined execution from architecture to evolution.
              </h2>
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C7CDD4]/70">
              Select a stage to inspect deliverables
            </p>
          </div>
        </Reveal>

        {/* Horizontal timeline on desktop, vertical timeline on mobile */}
        <div
          role="tablist"
          aria-label="Engineering delivery stages"
          className="relative grid grid-cols-1 gap-4 border-l border-[#C7CDD4]/25 pl-6 lg:grid-cols-5 lg:gap-4 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-8"
        >
          {approachStages.map((stage) => {
            const isActive = stage.step === activeStep;
            return (
              <button
                key={stage.step}
                type="button"
                role="tab"
                id={`approach-tab-${stage.step}`}
                aria-selected={isActive}
                aria-controls="approach-inspector-panel"
                onClick={() => setActiveStep(stage.step)}
                className={cn(
                  "group relative text-left border p-5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C7CDD4]",
                  isActive
                    ? "border-[#C7CDD4]/60 bg-[#191F26]/80"
                    : "border-[#C7CDD4]/15 bg-[#11151A]/60 hover:border-[#C7CDD4]/40 hover:bg-[#11151A]"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -left-[30px] top-6 h-2.5 w-2.5 border transition-colors lg:-top-[37px] lg:left-5",
                    isActive
                      ? "border-white bg-white"
                      : "border-[#C7CDD4]/60 bg-[#080A0D]"
                  )}
                />

                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.2em] text-[#C7CDD4]">
                    {stage.step}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C7CDD4]/60">
                    {stage.focus}
                  </span>
                </div>

                <h3 className="mt-3 font-heading text-xl font-semibold text-white">
                  {stage.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-[#E8EBEF]/75">
                  {stage.summary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Interactive Stage Inspector */}
        <div
          id="approach-inspector-panel"
          role="tabpanel"
          aria-labelledby={`approach-tab-${current.step}`}
          className="platinum-card relative p-6 sm:p-8"
        >
          <CornerTicks />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
            <div className="md:col-span-3 space-y-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C7CDD4]">
                {`Stage ${current.step} // ${current.focus}`}
              </p>
              <h3 className="font-heading text-2xl font-semibold text-white">
                {current.title}
              </h3>
            </div>
            <div className="md:col-span-4 space-y-1 border-t border-[#C7CDD4]/12 pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C7CDD4]/70">
                Primary Output
              </p>
              <p className="text-sm leading-relaxed text-[#E8EBEF]/90">
                {detail.output}
              </p>
            </div>
            <div className="md:col-span-3 space-y-1 border-t border-[#C7CDD4]/12 pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C7CDD4]/70">
                Quality Gate
              </p>
              <p className="text-sm leading-relaxed text-[#E8EBEF]/90">
                {detail.gate}
              </p>
            </div>
            <div className="md:col-span-2 md:text-right">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-white hover:text-[#C7CDD4]"
              >
                <span>Start Stage 01</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#C7CDD4]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
