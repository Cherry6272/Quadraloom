import type { Metadata } from "next";
import { Mail, ShieldCheck, Layers } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { ContactEnquiryForm } from "@/components/ContactEnquiryForm";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Discuss a software engineering, AI automation, or digital transformation project with QuadraLoom.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main className="bg-[#080A0D]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />
      <PageHero
        eyebrow="Contact & Project Enquiries"
        title="Have a complex challenge? Let's engineer the solution."
        description="Tell us what you're building, improving or transforming. Share your operational context and we'll respond with clear engineering next steps."
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4 space-y-6">
              <div className="border border-[#C7CDD4]/15 bg-[#11151A] p-6 space-y-4">
                <div className="flex items-center gap-2.5 text-[#C7CDD4]">
                  <Mail className="h-4 w-4" />
                  <h2 className="font-mono text-xs uppercase tracking-[0.18em]">
                    Direct Email
                  </h2>
                </div>
                <a
                  href={`mailto:${siteConfig.enquiryRecipientEmail}`}
                  className="block font-heading text-lg font-medium text-white underline decoration-[#C7CDD4]/40 underline-offset-4 hover:decoration-white"
                >
                  {siteConfig.displayEmail}
                </a>
                <p className="text-xs leading-relaxed text-[#C7CDD4]/75">
                  Enquiries submitted here are validated and dispatched directly via
                  your mail client.
                </p>
              </div>

              <div className="border border-[#C7CDD4]/15 bg-[#11151A] p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-[#C7CDD4]">
                  <Layers className="h-4 w-4" />
                  <h2 className="font-mono text-xs uppercase tracking-[0.18em]">
                    Typical Engagements
                  </h2>
                </div>
                <ul className="space-y-2 text-sm text-[#E8EBEF]/80">
                  <li>— Custom enterprise software &amp; ERP systems</li>
                  <li>— AI workflows &amp; internal automation</li>
                  <li>— 0-to-1 digital product development</li>
                  <li>— Digital flagship &amp; design systems</li>
                </ul>
              </div>

              <div className="border border-[#C7CDD4]/15 bg-[#11151A] p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-[#C7CDD4]">
                  <ShieldCheck className="h-4 w-4" />
                  <h2 className="font-mono text-xs uppercase tracking-[0.18em]">
                    What Happens Next
                  </h2>
                </div>
                <p className="text-sm leading-relaxed text-[#E8EBEF]/80">
                  We review your scope, schedule a focused discovery call, and map an
                  architecture and delivery plan tailored to your team.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ContactEnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
