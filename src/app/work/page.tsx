import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { WorkPortfolioClient } from "@/components/work/WorkPortfolioClient";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Explore QuadraLoom's selected engineering and digital transformation work across Real Estate, Retail and Inventory, Manufacturing, Technology Infrastructure, and Education.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <main className="bg-[#080A0D]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ]}
      />
      <PageHero
        eyebrow="Selected Work"
        title="Production systems engineered for real business operations."
        description="Filter our portfolio by industry or service discipline, and inspect individual project architectures."
      />
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <WorkPortfolioClient />
        </div>
      </section>
    </main>
  );
}
