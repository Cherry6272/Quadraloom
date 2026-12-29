"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { HeroLoomCanvas } from "@/components/HeroLoomCanvas";
import { CornerTicks } from "@/components/ArchitecturalElements";
import { siteConfig } from "@/data/site";

const disciplineStrip = [
  { code: "01", label: "Enterprise Software", href: "/services#enterprise-software-engineering" },
  { code: "02", label: "AI & Automation", href: "/services#ai-intelligent-automation" },
  { code: "03", label: "Digital Products", href: "/services#digital-product-development" },
  { code: "04", label: "Business Systems & ERP", href: "/services#business-systems-erp" },
];

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-[#C7CDD4]/15 bg-[#080A0D] pt-28 pb-16 lg:pt-36 lg:pb-20">
      <div aria-hidden="true" className="architectural-grid pointer-events-none absolute inset-0 opacity-75" />
      <div aria-hidden="true" className="silver-sheen pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-[12%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(199,205,212,0.12)_0%,rgba(17,21,26,0.03)_48%,transparent_72%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="inline-flex items-center gap-3 border border-[#C7CDD4]/25 bg-[#11151A]/90 px-4 py-1.5 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E8EBEF]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C7CDD4]">
                {siteConfig.tagline}
              </span>
            </div>

            <div className="space-y-5">
              <h1 className="font-heading text-4xl font-semibold leading-[1.03] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.5rem]">
                Engineering the{" "}
                <span className="text-platinum-gradient">future of business.</span>
              </h1>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C7CDD4] sm:text-sm">
                {siteConfig.supportingStatement}
              </p>
              <p className="max-w-xl text-base leading-relaxed text-[#E8EBEF]/85 sm:text-lg">
                We partner with ambitious businesses to engineer custom software,
                intelligent automation and scalable digital ecosystems that solve
                real operational challenges.
              </p>
            </div>

            <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center">
              <Link
                href="/work"
                className="group inline-flex items-center justify-center gap-2.5 border border-white bg-white px-7 py-3.5 text-sm font-semibold text-[#080A0D] transition-all duration-200 hover:bg-[#E8EBEF] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C7CDD4]"
              >
                <span>Explore Our Work</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border border-[#C7CDD4]/35 bg-[#11151A]/85 px-7 py-3.5 text-sm font-medium text-white transition-all duration-200 hover:border-white hover:bg-[#191F26] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C7CDD4]"
              >
                <span>Discuss a Project</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 border-t border-[#C7CDD4]/15 pt-7 sm:grid-cols-2">
              <div className="border-l border-[#C7CDD4]/30 pl-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C7CDD4]/75">
                  Enterprise Transformation
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  Transform complexity into capability.
                </p>
              </div>
              <div className="border-l border-[#C7CDD4]/30 pl-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C7CDD4]/75">
                  Startups &amp; Ventures
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  Build with the future in mind.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto aspect-square max-w-[500px] border border-[#C7CDD4]/18 bg-[radial-gradient(circle_at_50%_45%,rgba(199,205,212,0.09)_0%,rgba(17,21,26,0.75)_62%,rgba(8,10,13,0.95)_100%)]">
              <CornerTicks />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full border border-dashed border-[#C7CDD4]/10"
              />
              <HeroLoomCanvas />
              <div className="pointer-events-none absolute top-4 left-5 right-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#C7CDD4]/60">
                <span>AXIS // 04-LOOM</span>
                <span>INTERACTIVE GEOMETRY</span>
              </div>
              <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between border-t border-[#C7CDD4]/15 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C7CDD4]/70">
                <span>QuadraLoom Sculpture</span>
                <span>Brushed Platinum</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Architectural Discipline Index Strip */}
        <div className="mt-16 grid grid-cols-1 gap-px border border-[#C7CDD4]/15 bg-[#C7CDD4]/15 sm:grid-cols-2 lg:grid-cols-4">
          {disciplineStrip.map((item) => (
            <Link
              key={item.code}
              href={item.href}
              className="group flex items-center justify-between bg-[#0B0E12] px-5 py-4 transition-colors duration-200 hover:bg-[#11151A]"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] text-[#C7CDD4]/70">
                  {item.code}
                </span>
                <span className="text-sm font-medium text-[#E8EBEF] transition-colors group-hover:text-white">
                  {item.label}
                </span>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#C7CDD4]/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
