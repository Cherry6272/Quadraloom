import Features from "@/components/Features";
import HeroSectionOne from "@/components/HeroSectionOne";
import TeamShowcaseSection from "@/components/TeamShowcaseSection";
import { TestimonialsSection } from "@/components/ui/testimonials-with-marquee";
import { InteractiveFAQ } from "@/components/ui/InteractiveFAQ";
import { CreativePricing } from "@/components/ui/CreativePricing";
import { Pencil, Star, Sparkles } from "lucide-react";

const sampleTiers = [
  {
    name: "Starter",
    icon: <Pencil className="w-6 h-6" />,
    price: 29,
    description: "Perfect for early-stage ideas & MVPs",
    color: "amber",
    features: [
      "Responsive Web Foundation",
      "Core UI Component Kit",
      "Cloud Hosting Setup",
      "Standard Email Support",
    ],
  },
  {
    name: "Growth",
    icon: <Star className="w-6 h-6" />,
    price: 79,
    description: "For scaling teams & digital products",
    color: "blue",
    features: [
      "Custom Web & Mobile Flows",
      "AI Workflow Automations",
      "Analytics & SEO Readiness",
      "Priority Engineering Support",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    icon: <Sparkles className="w-6 h-6" />,
    price: 149,
    description: "For organizations needing full-stack scale",
    color: "purple",
    features: [
      "Multi-Product Architecture",
      "Custom APIs & CRM Integrations",
      "Dedicated Design & Dev Ops",
      "24/7 Monitoring & SLA",
    ],
  },
];

const testimonialsData = [
  {
    author: {
      name: "Sobha",
      handle: "@sobha.group",
      avatar: "/assets/avatar-1.jpg",
    },
    text: "Community management system, connecting lives.",
  },
  {
    author: {
      name: "MDJ",
      handle: "@mdj.global",
      avatar: "/assets/avatar-2.jpg",
    },
    text: "Inventory management made simpler and employees at fingertips.",
  },
  {
    author: {
      name: "SNV Industries",
      handle: "@snv.industries",
      avatar: "/assets/avatar-3.jpg",
    },
    text: "Portfolio developed and managed.",
  },
  {
    author: {
      name: "Matrix Realty",
      handle: "@matrix.realty",
      avatar: "/assets/team-1.png",
    },
    text: "Multi-dimensional Web portfolio Infrastructures.",
  },
  {
    author: {
      name: "TSF",
      handle: "@tsf.corp",
      avatar: "/assets/team-2.png",
    },
    text: "Enterprise CRM built and managed so well having operational ease.",
  },
  {
    author: {
      name: "SSN",
      handle: "@ssn.music",
      avatar: "/assets/team-3.png",
    },
    text: "Having clients experience our tunes visually.",
  }
];

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <div className="relative z-10">
        <HeroSectionOne />
        <Features />
        <TestimonialsSection
          title="Our Works & Custom Solutions"
          description="From community management platforms to enterprise CRMs, we build high-performance digital infrastructures."
          testimonials={testimonialsData}
        />
        <TeamShowcaseSection />
        <InteractiveFAQ />
        <section id="pricing">
          <CreativePricing
            tag="Simple Pricing"
            title="Build & Scale Without Limits"
            description="Flexible plans for startups, growing teams, and enterprises"
            tiers={sampleTiers}
          />
        </section>
      </div>
    </main>
  );
}
