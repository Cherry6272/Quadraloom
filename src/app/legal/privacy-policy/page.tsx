import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "QuadraLoom Privacy Policy covering project enquiry data and website analytics.",
  alternates: { canonical: "/legal/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-[#080A0D]">
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="How QuadraLoom handles information shared through website visits and project enquiries."
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 space-y-10 text-sm leading-relaxed text-[#E8EBEF]/85">
          <div className="space-y-3">
            <h2 className="font-heading text-xl font-semibold text-white">
              1. Information You Provide
            </h2>
            <p>
              When you prepare a project enquiry on QuadraLoom, we collect the details
              you enter—including your name, business email address, company name,
              service of interest, and project overview—solely to validate your
              enquiry format and prepare your direct email communication.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-xl font-semibold text-white">
              2. Website Performance &amp; Analytics
            </h2>
            <p>
              This website uses Vercel Analytics and Vercel Speed Insights to measure
              aggregate page performance and Core Web Vitals without selling personal
              data to third parties.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-xl font-semibold text-white">
              3. Contact
            </h2>
            <p>
              For privacy questions or requests regarding enquiry correspondence,
              contact us at{" "}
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
