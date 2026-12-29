import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { industries } from "@/data/industries";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Industry-specific software engineering and digital transformation across Real Estate, Retail and Inventory, Manufacturing, Technology and Infrastructure, and Education.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <main className="bg-[#080A0D]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ]}
      />
      <PageHero
        eyebrow="Industries"
        title="Software engineered around real sector constraints."
        description="We tailor system architecture, automation, and digital experiences to the operational realities of each industry we serve."
      />

      <section className="divide-y divide-[#C7CDD4]/15 border-b border-[#C7CDD4]/15">
        {industries.map((industry, idx) => (
          <article
            key={industry.slug}
            id={industry.slug}
            className={idx % 2 === 0 ? "bg-[#080A0D] py-16 lg:py-24" : "bg-[#11151A] py-16 lg:py-24"}
          >
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <Reveal>
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-5 space-y-4">
                    <span className="font-mono text-xs tracking-[0.2em] text-[#C7CDD4]">
                      {industry.code}
                    </span>
                    <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">
                      {industry.name}
                    </h2>
                    <p className="text-base font-medium text-white">
                      {industry.headline}
                    </p>
                    <p className="text-sm leading-relaxed text-[#E8EBEF]/80">
                      {industry.description}
                    </p>
                  </div>

                  <div className="lg:col-span-7 space-y-6">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <div className="border border-[#C7CDD4]/15 bg-[#191F26]/45 p-6 space-y-3">
                        <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#C7CDD4]">
                          Common Bottlenecks
                        </h3>
                        <ul className="space-y-2.5 text-sm text-[#E8EBEF]/85">
                          {industry.challenges.map((c) => (
                            <li key={c} className="leading-relaxed">
                              — {c}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="border border-[#C7CDD4]/15 bg-[#191F26]/45 p-6 space-y-3">
                        <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#C7CDD4]">
                          QuadraLoom Solutions
                        </h3>
                        <ul className="space-y-2.5 text-sm text-[#E8EBEF]/90">
                          {industry.solutions.map((s) => (
                            <li key={s} className="flex items-start gap-2.5">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C7CDD4]" />
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      {industry.relatedProjectSlug && (
                        <Link
                          href={`/work/${industry.relatedProjectSlug}`}
                          className="inline-flex items-center gap-2 border border-[#C7CDD4]/35 px-4 py-2 text-xs font-mono uppercase tracking-[0.16em] text-white transition-colors hover:border-white"
                        >
                          <span>Related Project</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#C7CDD4]" />
                        </Link>
                      )}
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#C7CDD4] hover:text-white"
                      >
                        <span>Discuss a {industry.name} Project</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
