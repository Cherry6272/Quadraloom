import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { approachStages } from "@/data/approach";
import { CornerTicks, SectionEyebrow } from "@/components/ArchitecturalElements";
import { FounderMessageSection } from "@/components/home/FounderMessageSection";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about QuadraLoom's engineering philosophy, enterprise and startup methodology, and long-term digital transformation principles.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    code: "01",
    title: "Architecture Before Aesthetics",
    body: "Visual polish only succeeds when backed by clean data models, resilient APIs, and maintainable engineering structure.",
  },
  {
    code: "02",
    title: "Practical Intelligence",
    body: "We deploy AI and automation where they eliminate concrete operational friction—never as decorative hype.",
  },
  {
    code: "03",
    title: "Built for Every Growth Stage",
    body: "We help established enterprises modernize legacy complexity and help ambitious startups build on future-ready foundations.",
  },
  {
    code: "04",
    title: "Long-Term Partnership",
    body: "Software is a living asset. We stay engaged from initial blueprint through deployment, reliability tuning, and evolution.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-[#080A0D]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />
      <PageHero
        eyebrow="About QuadraLoom"
        title="We engineer intelligent digital ecosystems built to endure."
        description="QuadraLoom is an enterprise technology, software engineering, and digital transformation partner working with established organizations and high-growth ventures."
      />

      <section className="border-b border-[#C7CDD4]/15 bg-[#11151A] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-4">
                <SectionEyebrow code="01" label="Philosophy & Vision" />
                <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">
                  Transform complexity into capability.
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-6 text-base leading-relaxed text-[#E8EBEF]/85">
                <p>
                  Modern businesses rarely fail from a lack of ambition—they slow
                  down when systems fragment, workflows remain manual, and digital
                  interfaces fail to keep pace with operational reality.
                </p>
                <p>
                  QuadraLoom approaches technology as connected architecture. By
                  combining custom software engineering, applied AI automation,
                  enterprise business platforms, and disciplined design, we build
                  ecosystems that simplify operations and scale with confidence.
                </p>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C7CDD4]">
                  Build with the future in mind.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <FounderMessageSection eyebrowCode="02" bgClass="bg-[#080A0D]" />

      <section className="border-b border-[#C7CDD4]/15 bg-[#11151A] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="mb-12 space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C7CDD4]">
                Working Principles
              </p>
              <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">
                How we approach every engagement.
              </h2>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {principles.map((p) => (
              <StaggerItem key={p.code} className="platinum-card relative p-8 space-y-4">
                <CornerTicks />
                <span className="font-mono text-xs tracking-[0.2em] text-[#C7CDD4]">
                  {`${p.code} // PRINCIPLE`}
                </span>
                <h3 className="font-heading text-2xl font-semibold text-white">
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#E8EBEF]/80">
                  {p.body}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="border-b border-[#C7CDD4]/15 bg-[#080A0D] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C7CDD4]">
                  Delivery Lifecycle
                </p>
                <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">
                  From discovery to continuous evolution.
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-white hover:text-[#C7CDD4]"
              >
                <span>See Selected Work</span>
                <ArrowUpRight className="h-4 w-4 text-[#C7CDD4]" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
            {approachStages.map((s) => (
              <div
                key={s.step}
                className="border border-[#C7CDD4]/15 bg-[#080A0D] p-6 space-y-3"
              >
                <span className="font-mono text-xs text-[#C7CDD4]">{s.step}</span>
                <h3 className="font-heading text-lg font-semibold text-white">
                  {s.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#E8EBEF]/80">
                  {s.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#080A0D] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col items-start justify-between gap-8 border border-[#C7CDD4]/20 bg-[#11151A] p-8 sm:p-12 md:flex-row md:items-center">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C7CDD4]">
              Partner With QuadraLoom
            </p>
            <h2 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
              Ready to architect your next system or product?
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border border-white bg-white px-6 py-3.5 text-sm font-semibold text-[#080A0D] transition-colors hover:bg-[#E8EBEF]"
          >
            <span>Discuss a Project</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
