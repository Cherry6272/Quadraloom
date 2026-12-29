import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { capabilities } from "@/data/capabilities";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { CornerTicks, SectionEyebrow } from "@/components/ArchitecturalElements";
import { cn } from "@/lib/utils";

function CapabilitySchematic({ index }: { index: string }) {
  if (index === "01") {
    return (
      <svg
        viewBox="0 0 320 110"
        fill="none"
        aria-hidden="true"
        className="w-full h-24 text-[#C7CDD4]/60"
      >
        <rect x="10" y="20" width="76" height="30" stroke="currentColor" strokeOpacity="0.45" />
        <rect x="122" y="12" width="76" height="30" stroke="#FFFFFF" strokeOpacity="0.65" />
        <rect x="122" y="64" width="76" height="30" stroke="currentColor" strokeOpacity="0.45" />
        <rect x="234" y="38" width="76" height="30" stroke="currentColor" strokeOpacity="0.45" />
        <path d="M86 35 H122 M86 35 L122 79 M198 27 L234 53 M198 79 L234 53" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="3 3" />
        <circle cx="122" cy="27" r="2.5" fill="#FFFFFF" />
        <circle cx="234" cy="53" r="2.5" fill="#C7CDD4" />
      </svg>
    );
  }
  if (index === "02") {
    return (
      <svg
        viewBox="0 0 320 110"
        fill="none"
        aria-hidden="true"
        className="w-full h-24 text-[#C7CDD4]/60"
      >
        <circle cx="52" cy="55" r="22" stroke="currentColor" strokeOpacity="0.35" />
        <circle cx="160" cy="55" r="34" stroke="#FFFFFF" strokeOpacity="0.6" />
        <circle cx="160" cy="55" r="14" stroke="currentColor" strokeOpacity="0.45" />
        <circle cx="268" cy="55" r="22" stroke="currentColor" strokeOpacity="0.35" />
        <line x1="74" y1="55" x2="126" y2="55" stroke="currentColor" strokeOpacity="0.5" />
        <line x1="194" y1="55" x2="246" y2="55" stroke="currentColor" strokeOpacity="0.5" />
        <circle cx="160" cy="55" r="3.5" fill="#FFFFFF" />
      </svg>
    );
  }
  if (index === "03") {
    return (
      <svg viewBox="0 0 220 84" fill="none" aria-hidden="true" className="w-full h-20 text-[#C7CDD4]/55">
        <rect x="12" y="12" width="136" height="58" stroke="currentColor" strokeOpacity="0.35" />
        <rect x="44" y="22" width="136" height="50" fill="#080A0D" stroke="#FFFFFF" strokeOpacity="0.55" />
        <line x1="56" y1="36" x2="112" y2="36" stroke="currentColor" strokeOpacity="0.6" />
        <line x1="56" y1="48" x2="156" y2="48" stroke="currentColor" strokeOpacity="0.35" />
      </svg>
    );
  }
  if (index === "04") {
    return (
      <svg viewBox="0 0 220 84" fill="none" aria-hidden="true" className="w-full h-20 text-[#C7CDD4]/55">
        <rect x="12" y="14" width="56" height="54" stroke="currentColor" strokeOpacity="0.4" />
        <rect x="82" y="14" width="56" height="54" stroke="#FFFFFF" strokeOpacity="0.55" />
        <rect x="152" y="14" width="56" height="54" stroke="currentColor" strokeOpacity="0.4" />
        <line x1="68" y1="41" x2="82" y2="41" stroke="currentColor" strokeOpacity="0.6" />
        <line x1="138" y1="41" x2="152" y2="41" stroke="currentColor" strokeOpacity="0.6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 84" fill="none" aria-hidden="true" className="w-full h-20 text-[#C7CDD4]/55">
      <line x1="14" y1="18" x2="206" y2="18" stroke="currentColor" strokeOpacity="0.3" />
      <line x1="14" y1="42" x2="206" y2="42" stroke="currentColor" strokeOpacity="0.3" />
      <line x1="14" y1="66" x2="206" y2="66" stroke="currentColor" strokeOpacity="0.3" />
      <rect x="28" y="12" width="64" height="60" stroke="#FFFFFF" strokeOpacity="0.55" />
      <circle cx="152" cy="42" r="18" stroke="currentColor" strokeOpacity="0.5" />
    </svg>
  );
}

export function CapabilitiesSection() {
  return (
    <section className="border-b border-[#C7CDD4]/15 bg-[#080A0D] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="space-y-4">
              <SectionEyebrow code="02" label="Core Capabilities" />
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Five disciplines. One cohesive architecture.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 border border-[#C7CDD4]/30 bg-[#11151A] px-5 py-2.5 text-sm text-[#E8EBEF] transition-colors hover:border-white hover:text-white"
            >
              <span>View All Services</span>
              <ArrowUpRight className="h-4 w-4 text-[#C7CDD4]" />
            </Link>
          </div>
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 gap-6 lg:grid-cols-6">
          {capabilities.map((cap, idx) => {
            const isFlagship = idx < 2;
            return (
              <StaggerItem
                key={cap.slug}
                className={cn(
                  "platinum-card group relative flex flex-col justify-between p-7 sm:p-8",
                  isFlagship ? "lg:col-span-3" : "lg:col-span-2"
                )}
              >
                {isFlagship && <CornerTicks />}

                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-[#C7CDD4]/12 pb-4">
                    <span className="font-mono text-xs tracking-[0.2em] text-[#C7CDD4]">
                      {`${cap.index} // ${cap.shortTitle}`}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C7CDD4]/60">
                      {isFlagship ? "Core Architecture" : "Delivery Track"}
                    </span>
                  </div>

                  <div className="border border-[#C7CDD4]/12 bg-[#080A0D]/75 p-4">
                    <CapabilitySchematic index={cap.index} />
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-heading text-xl font-semibold text-white sm:text-2xl">
                      {cap.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#E8EBEF]/80">
                      {cap.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-8 border-t border-[#C7CDD4]/12 pt-5 flex items-center justify-between">
                  <Link
                    href={`/services#${cap.slug}`}
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-white transition-colors group-hover:text-[#C7CDD4]"
                  >
                    <span>Explore Capability</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#C7CDD4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <span className="font-mono text-[10px] text-[#C7CDD4]/45">
                    {cap.deliverables.length} Deliverables
                  </span>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
