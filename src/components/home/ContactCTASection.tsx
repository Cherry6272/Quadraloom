import { ContactEnquiryForm } from "@/components/ContactEnquiryForm";
import { Reveal } from "@/components/MotionPrimitives";
import { CornerTicks, SectionEyebrow } from "@/components/ArchitecturalElements";
import { siteConfig } from "@/data/site";

export function ContactCTASection() {
  return (
    <section className="relative overflow-hidden bg-[#080A0D] py-20 lg:py-28">
      <div aria-hidden="true" className="architectural-grid pointer-events-none absolute inset-0 opacity-45" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-6">
              <SectionEyebrow code="07" label="Start a Conversation" />
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Have a complex challenge? Let&apos;s engineer the solution.
              </h2>
              <p className="text-base leading-relaxed text-[#E8EBEF]/80">
                Tell us what you&apos;re building, improving or transforming.
                Let&apos;s explore what&apos;s possible.
              </p>

              <div className="platinum-card relative p-6 space-y-4 text-sm">
                <CornerTicks />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C7CDD4]/75">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${siteConfig.enquiryRecipientEmail}`}
                    className="mt-1 inline-block font-heading text-base font-medium text-white underline decoration-[#C7CDD4]/40 underline-offset-4 hover:decoration-white"
                  >
                    {siteConfig.displayEmail}
                  </a>
                </div>
                <div className="border-t border-[#C7CDD4]/12 pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C7CDD4]/75">
                    Engagement Scope
                  </p>
                  <p className="mt-1 text-[#E8EBEF]/80">
                    Enterprise software, AI workflows, business systems, and digital products.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 relative">
              <CornerTicks className="z-10" />
              <ContactEnquiryForm compact />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
