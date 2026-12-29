import Link from "next/link";
import { Mail, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { siteConfig } from "@/data/site";
import { capabilities } from "@/data/capabilities";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#C7CDD4]/15 bg-[#080A0D] text-[#E8EBEF]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <Link href="/" className="inline-block">
              <BrandLogo variant="dark" />
            </Link>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C7CDD4]">
              {siteConfig.tagline}
            </p>
            <p className="max-w-md text-sm leading-relaxed text-[#C7CDD4]/80">
              {siteConfig.description}
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-[#C7CDD4]/30 bg-[#11151A] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#C7CDD4] hover:bg-[#191F26]"
              >
                <span>Discuss a Project</span>
                <ArrowUpRight className="h-4 w-4 text-[#C7CDD4]" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#C7CDD4]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#E8EBEF]/80 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#C7CDD4]">
              Capabilities
            </h3>
            <ul className="space-y-2.5 text-sm">
              {capabilities.map((cap) => (
                <li key={cap.slug}>
                  <Link
                    href={`/services#${cap.slug}`}
                    className="text-[#E8EBEF]/80 transition-colors hover:text-white"
                  >
                    {cap.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#C7CDD4]">
              Enquiries
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${siteConfig.enquiryRecipientEmail}`}
                className="inline-flex items-center gap-2 text-[#E8EBEF]/85 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#C7CDD4]" />
                <span>{siteConfig.displayEmail}</span>
              </a>
              <p className="text-xs leading-relaxed text-[#C7CDD4]/70">
                Direct engineering &amp; enterprise transformation enquiries.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[#C7CDD4]/12 pt-8 text-xs text-[#C7CDD4]/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} {siteConfig.legalName} ({siteConfig.name}). All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/legal/privacy-policy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/legal/tos"
              className="transition-colors hover:text-white"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
