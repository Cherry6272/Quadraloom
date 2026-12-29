import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { CapabilitiesIntroSection } from "@/components/home/CapabilitiesIntroSection";
import { CapabilitiesSection } from "@/components/home/CapabilitiesSection";
import { SelectedWorkSection } from "@/components/home/SelectedWorkSection";
import { ApproachSection } from "@/components/home/ApproachSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { FounderMessageSection } from "@/components/home/FounderMessageSection";
import { ContactCTASection } from "@/components/home/ContactCTASection";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title:
    "QuadraLoom — Engineering the Future of Business | QuadraLoom Technologies",
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "QuadraLoom — Engineering the Future of Business | QuadraLoom Technologies",
    description: siteConfig.description,
    url: siteConfig.url,
  },
};

export default function Home() {
  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${siteConfig.url}/#webpage`,
    url: siteConfig.url,
    name: "QuadraLoom — Engineering the Future of Business",
    description: siteConfig.description,
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    about: { "@id": `${siteConfig.url}/#organization` },
  };

  return (
    <main className="relative overflow-x-hidden bg-[#080A0D]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <HeroSection />
      <CapabilitiesIntroSection />
      <CapabilitiesSection />
      <SelectedWorkSection />
      <ApproachSection />
      <IndustriesSection />
      <FounderMessageSection eyebrowCode="06" />
      <ContactCTASection />
    </main>
  );
}
