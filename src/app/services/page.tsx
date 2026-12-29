import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { CornerTicks } from "@/components/ArchitecturalElements";
import { capabilities } from "@/data/capabilities";
import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore QuadraLoom's five core capabilities: Enterprise Software Engineering, AI & Intelligent Automation, Digital Product Development, Business Systems & ERP, and Digital Experience & Design.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "QuadraLoom Technologies Engineering Capabilities",
    itemListElement: capabilities.map((cap, idx) => ({
      "@type": "Service",
      position: idx + 1,
      name: cap.title,
      description: cap.summary,
      provider: { "@id": `${siteConfig.url}/#organization` },
      url: `${siteConfig.url}/services#${cap.slug}`,
    })),
  };

  return (
    <main className="bg-[#080A0D]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />
      <PageHero
        eyebrow="Capabilities & Services"
        title="Engineering capabilities built for operational leverage."
        description="From custom enterprise platforms and AI automation to customer-facing digital products, every engagement is engineered for clarity, speed, and long-term reliability."
      />

      <section className="divide-y divide-[#C7CDD4]/15 border-b border-[#C7CDD4]/15">
        {capabilities.map((cap, idx) => (
          <article
            key={cap.slug}
            id={cap.slug}
            className={idx % 2 === 0 ? "bg-[#080A0D] py-16 lg:py-24" : "bg-[#11151A] py-16 lg:py-24"}
          >
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <Reveal>
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-5 space-y-4">
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C7CDD4]">
                      {`${cap.index} // ${cap.shortTitle}`}
                    </p>
                    <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">
                      {cap.title}
                    </h2>
                    <p className="text-base leading-relaxed text-[#E8EBEF]/85">
                      {cap.summary}
                    </p>
                    <p className="border-l-2 border-[#C7CDD4]/40 pl-4 font-mono text-xs leading-relaxed text-[#C7CDD4]">
                      {cap.audienceFit}
                    </p>
                  </div>

                  <div className="lg:col-span-7 space-y-8">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <div className="platinum-card relative p-6 space-y-2">
                        <CornerTicks />
                        <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#C7CDD4]">
                          Business Challenge
                        </h3>
                        <p className="text-sm leading-relaxed text-[#E8EBEF]/85">
                          {cap.businessProblem}
                        </p>
                      </div>

                      <div className="platinum-card relative p-6 space-y-2">
                        <CornerTicks />
                        <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#C7CDD4]">
                          Engineering Approach
                        </h3>
                        <p className="text-sm leading-relaxed text-[#E8EBEF]/85">
                          {cap.engineeringApproach}
                        </p>
                      </div>
                    </div>

                    <div className="border border-[#C7CDD4]/15 bg-[#080A0D]/70 p-6 space-y-4">
                      <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#C7CDD4]">
                        Key Deliverables
                      </h3>
                      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {cap.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#E8EBEF]/90"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C7CDD4]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 border border-[#C7CDD4]/40 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white hover:text-[#080A0D]"
                      >
                        <span>Discuss {cap.shortTitle}</span>
                        <ArrowUpRight className="h-4 w-4" />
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
