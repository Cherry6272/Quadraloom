import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "QuadraLoom website Terms of Service.",
  alternates: { canonical: "/legal/tos" },
};

export default function TermsOfServicePage() {
  return (
    <main className="bg-[#080A0D]">
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        description="Terms governing the use of the QuadraLoom website and informational materials."
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 space-y-10 text-sm leading-relaxed text-[#E8EBEF]/85">
          <div className="space-y-3">
            <h2 className="font-heading text-xl font-semibold text-white">
              1. Informational Scope
            </h2>
            <p>
              Content on this website provides an overview of QuadraLoom&apos;s software
              engineering, AI automation, and digital transformation capabilities. Formal
              project deliverables, timelines, and commercial terms are governed by
              executed master service agreements or statements of work.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-xl font-semibold text-white">
              2. Intellectual Property
            </h2>
            <p>
              The QuadraLoom name, logo geometry, original written copy, and custom
              visual assets on this site remain the property of QuadraLoom unless
              otherwise stated.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-xl font-semibold text-white">
              3. Contact
            </h2>
            <p>
              Questions regarding these terms may be directed to{" "}
              <a
                href={`mailto:${siteConfig.enquiryRecipientEmail}`}
                className="text-white underline decoration-[#C7CDD4]/50 underline-offset-4"
              >
                {siteConfig.displayEmail}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
