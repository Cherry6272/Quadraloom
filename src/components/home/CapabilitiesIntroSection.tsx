"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Layers, Cpu, LayoutGrid } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import { CornerTicks, SectionEyebrow } from "@/components/ArchitecturalElements";
import { cn } from "@/lib/utils";

const tracks = [
  {
    id: "enterprise",
    tag: "Established & Mid-Sized Enterprises",
    headline: "Transform complexity into capability.",
    summary:
      "Replace disconnected spreadsheets, brittle legacy workflows, and fragmented tools with unified platforms built around how your business actually operates.",
    pillars: [
      "Core system modernization without operational downtime",
      "Custom ERP, CRM, and inventory platforms tailored to workflow reality",
      "Applied AI automation embedded with deterministic validation",
    ],
  },
  {
    id: "startup",
    tag: "Startups & Growing Ventures",
    headline: "Build with the future in mind.",
    summary:
      "Move beyond fragile prototypes. Launch customer-facing software products and internal operations on modular TypeScript and cloud architectures ready to scale.",
    pillars: [
      "0-to-1 product engineering with maintainable system boundaries",
      "Editorial interfaces and design systems that establish immediate credibility",
      "Rapid release cadence backed by automated testing and telemetry",
    ],
  },
] as const;

export function CapabilitiesIntroSection() {
  const [activeTrackId, setActiveTrackId] = useState<"enterprise" | "startup">("enterprise");
  const activeTrack = tracks.find((t) => t.id === activeTrackId) ?? tracks[0];

  return (
    <section className="border-b border-[#C7CDD4]/15 bg-[#11151A] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-6">
              <SectionEyebrow code="01" label="Engineering Partner" />
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] leading-[1.1]">
                Built for complexity at every stage of growth.
              </h2>
              <p className="text-base leading-relaxed text-[#E8EBEF]/80">
                QuadraLoom Technologies (QuadraLoom) engineers intelligent
                digital ecosystems that help businesses solve complex challenges
                and build what comes next.
              </p>

              {/* Architectural Stack Schematic */}
              <div className="relative border border-[#C7CDD4]/16 bg-[#080A0D] p-5 space-y-4">
                <CornerTicks />
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C7CDD4]/70">
                  Unified Ecosystem Layers
                </p>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between border border-[#C7CDD4]/15 bg-[#11151A] px-3.5 py-2.5">
                    <span className="flex items-center gap-2.5 text-xs font-medium text-white">
                      <LayoutGrid className="h-3.5 w-3.5 text-[#C7CDD4]" />
                      Digital Experience &amp; Portals
                    </span>
                    <span className="font-mono text-[10px] text-[#C7CDD4]/60">L3 // UI</span>
                  </div>
                  <div className="flex items-center justify-between border border-[#C7CDD4]/15 bg-[#11151A] px-3.5 py-2.5">
                    <span className="flex items-center gap-2.5 text-xs font-medium text-white">
                      <Cpu className="h-3.5 w-3.5 text-[#C7CDD4]" />
                      Applied AI &amp; Workflow Orchestration
                    </span>
                    <span className="font-mono text-[10px] text-[#C7CDD4]/60">L2 // AI</span>
                  </div>
                  <div className="flex items-center justify-between border border-[#C7CDD4]/15 bg-[#11151A] px-3.5 py-2.5">
                    <span className="flex items-center gap-2.5 text-xs font-medium text-white">
                      <Layers className="h-3.5 w-3.5 text-[#C7CDD4]" />
                      Core Systems, APIs &amp; ERP Data
                    </span>
                    <span className="font-mono text-[10px] text-[#C7CDD4]/60">L1 // CORE</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              {/* Interactive Track Switcher */}
              <div
                role="tablist"
                aria-label="Organization growth stage"
                className="grid grid-cols-1 gap-px border border-[#C7CDD4]/20 bg-[#C7CDD4]/20 sm:grid-cols-2"
              >
                {tracks.map((track) => {
                  const selected = track.id === activeTrackId;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      role="tab"
                      id={`track-tab-${track.id}`}
                      aria-selected={selected}
                      aria-controls="track-blueprint-panel"
                      onClick={() => setActiveTrackId(track.id)}
                      className={cn(
                        "px-6 py-4 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C7CDD4]",
                        selected
                          ? "bg-[#191F26] text-white"
                          : "bg-[#080A0D] text-[#C7CDD4]/75 hover:bg-[#11151A] hover:text-white"
                      )}
                    >
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#C7CDD4]">
                        {track.id === "enterprise" ? "Track A // Enterprise" : "Track B // Startups"}
                      </span>
                      <span className="mt-1 block font-heading text-base font-semibold">
                        {track.tag}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Track Blueprint Card */}
              <div
                id="track-blueprint-panel"
                role="tabpanel"
                aria-labelledby={`track-tab-${activeTrack.id}`}
                className="platinum-card relative p-8 sm:p-10 space-y-6"
              >
                <CornerTicks />
                <div className="space-y-3">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C7CDD4]">
                    {activeTrack.tag}
                  </p>
                  <h3 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
                    {activeTrack.headline}
                  </h3>
                  <p className="text-base leading-relaxed text-[#E8EBEF]/85">
                    {activeTrack.summary}
                  </p>
                </div>

                <ul className="space-y-3 border-t border-[#C7CDD4]/15 pt-6">
                  {activeTrack.pillars.map((pillar) => (
                    <li
                      key={pillar}
                      className="flex items-start gap-3 text-sm text-[#E8EBEF]/90"
                    >
                      <span className="mt-2 h-1 w-4 shrink-0 bg-[#C7CDD4]/70" />
                      <span>{pillar}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#C7CDD4]/15 pt-6">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-white transition-colors hover:text-[#C7CDD4]"
                  >
                    <span>Explore Our Philosophy</span>
                    <ArrowUpRight className="h-4 w-4 text-[#C7CDD4]" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 border border-[#C7CDD4]/35 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white hover:bg-white hover:text-[#080A0D]"
                  >
                    <span>Discuss Scope</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
