"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { industries } from "@/data/industries";
import { Reveal } from "@/components/MotionPrimitives";
import { CornerTicks, SectionEyebrow } from "@/components/ArchitecturalElements";
import { cn } from "@/lib/utils";

export function IndustriesSection() {
  const [selectedSlug, setSelectedSlug] = useState(industries[0].slug);
  const active =
    industries.find((i) => i.slug === selectedSlug) ?? industries[0];

  return (
    <section className="border-b border-[#C7CDD4]/15 bg-[#11151A] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="space-y-4">
              <SectionEyebrow code="05" label="Industries" />
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Domain depth across core sectors.
              </h2>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 border border-[#C7CDD4]/30 bg-[#080A0D] px-5 py-2.5 text-sm text-[#E8EBEF] transition-colors hover:border-white hover:text-white"
            >
              <span>Explore All Industries</span>
              <ArrowUpRight className="h-4 w-4 text-[#C7CDD4]" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Sector Selector List */}
          <div
            role="tablist"
            aria-label="Industries served by QuadraLoom"
            className="lg:col-span-5 flex flex-col divide-y divide-[#C7CDD4]/15 border border-[#C7CDD4]/15 bg-[#080A0D]"
          >
            {industries.map((industry) => {
              const isSelected = industry.slug === selectedSlug;
              return (
                <button
                  key={industry.slug}
                  type="button"
                  role="tab"
                  id={`industry-tab-${industry.slug}`}
                  aria-selected={isSelected}
                  aria-controls="industry-blueprint-panel"
                  onClick={() => setSelectedSlug(industry.slug)}
                  className={cn(
                    "group relative flex items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C7CDD4]",
                    isSelected
                      ? "bg-[#191F26] text-white"
                      : "hover:bg-[#11151A] text-[#E8EBEF]/80 hover:text-white"
                  )}
                >
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-0.5 bg-white"
                    />
                  )}
                  <div>
                    <span className="block font-mono text-[10px] tracking-[0.2em] text-[#C7CDD4]">
                      {industry.code}
                    </span>
                    <span className="mt-1 block font-heading text-lg font-semibold">
                      {industry.name}
                    </span>
                  </div>
                  <ArrowUpRight
                    className={cn(
                      "h-4 w-4 shrink-0 transition-transform duration-200",
                      isSelected
                        ? "text-white translate-x-0.5 -translate-y-0.5"
                        : "text-[#C7CDD4]/50 group-hover:text-white"
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* Sector Blueprint Panel */}
          <div
            id="industry-blueprint-panel"
            role="tabpanel"
            aria-labelledby={`industry-tab-${active.slug}`}
            className="lg:col-span-7 platinum-card relative flex flex-col justify-between p-7 sm:p-10 space-y-8"
          >
            <CornerTicks />
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#C7CDD4]/12 pb-4">
                <span className="font-mono text-xs tracking-[0.2em] text-[#C7CDD4]">
                  {`${active.code} // SECTOR BLUEPRINT`}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C7CDD4]/70">
                  {active.name}
                </span>
              </div>
              <h3 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
                {active.headline}
              </h3>
              <p className="text-sm leading-relaxed text-[#E8EBEF]/85 sm:text-base">
                {active.description}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="border border-[#C7CDD4]/15 bg-[#080A0D]/80 p-5 space-y-3">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C7CDD4]">
                  Operational Friction
                </h4>
                <ul className="space-y-2 text-xs leading-relaxed text-[#E8EBEF]/80">
                  {active.challenges.map((c) => (
                    <li key={c}>— {c}</li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#C7CDD4]/15 bg-[#080A0D]/80 p-5 space-y-3">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C7CDD4]">
                  Engineered Solutions
                </h4>
                <ul className="space-y-2 text-xs leading-relaxed text-[#E8EBEF]/90">
                  {active.solutions.map((s) => (
                    <li key={s} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C7CDD4]" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#C7CDD4]/12 pt-5">
              {active.relatedProjectSlug ? (
                <Link
                  href={`/work/${active.relatedProjectSlug}`}
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-white hover:text-[#C7CDD4]"
                >
                  <span>Inspect Related Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C7CDD4]" />
                </Link>
              ) : (
                <span />
              )}
              <Link
                href={`/industries#${active.slug}`}
                className="inline-flex items-center gap-2 border border-[#C7CDD4]/35 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white hover:bg-white hover:text-[#080A0D]"
              >
                <span>Sector Details</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
