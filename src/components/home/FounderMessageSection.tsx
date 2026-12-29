import { Quote } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import { CornerTicks, SectionEyebrow } from "@/components/ArchitecturalElements";

export function FounderMessageSection({
  eyebrowCode = "06",
  bgClass = "bg-[#080A0D]",
}: {
  eyebrowCode?: string;
  bgClass?: string;
}) {
  return (
    <section className={`border-b border-[#C7CDD4]/15 ${bgClass} py-20 lg:py-28`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4 space-y-4">
              <SectionEyebrow code={eyebrowCode} label="From the Founder" />
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Engineering with intent and permanence.
              </h2>
              <p className="text-sm leading-relaxed text-[#C7CDD4]/80">
                The perspective guiding how QuadraLoom architects software,
                automation, and long-term partnerships.
              </p>
            </div>

            <div className="lg:col-span-8">
              <figure className="platinum-card relative overflow-hidden p-8 sm:p-10 lg:p-12 space-y-8">
                <CornerTicks />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-6 top-6 text-[#C7CDD4]/[0.07]"
                >
                  <Quote className="h-28 w-28" />
                </div>

                <div className="flex items-center justify-between border-b border-[#C7CDD4]/12 pb-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C7CDD4]">
                    Founder&apos;s Note
                  </span>
                  <Quote className="h-4 w-4 text-[#C7CDD4]/70" aria-hidden="true" />
                </div>

                <blockquote className="relative z-10 font-heading text-xl font-normal leading-relaxed text-white sm:text-2xl">
                  &ldquo;At QuadraLoom, we look at code not just as a set of
                  instructions, but as the warp and weft of digital human
                  interaction. We don&apos;t build software to fill a catalog;
                  we weave ecosystems that bridge gaps, simplify operations, and
                  connect lives. Our goal is to craft tools that feel less like
                  technology and more like a natural extension of your daily
                  workflow.&rdquo;
                </blockquote>

                <figcaption className="flex items-center gap-4 border-t border-[#C7CDD4]/15 pt-6">
                  <div
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#C7CDD4]/35 bg-[#191F26] font-mono text-xs font-medium tracking-widest text-white"
                  >
                    CR
                  </div>
                  <div>
                    <p className="font-heading text-lg font-semibold text-white">
                      Cheran Raju
                    </p>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C7CDD4]">
                      Founder, QuadraLoom
                    </p>
                  </div>
                </figcaption>
              </figure>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
