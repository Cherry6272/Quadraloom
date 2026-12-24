import React from 'react';
import {
  ServiceCarousel,
  type Service,
} from "@/components/ui/animated-service-card";
import CTAWithVerticalMarquee from "@/components/ui/cta-with-text-marquee";

// Define the data for the services
const services: Service[] = [
  {
    number: "001",
    title: "Agentic Automations",
    description:
      "Deploy autonomous AI agents to automate complex workflows and decision-making.",
    icon: "Bot",
    gradient: "from-violet-900 to-violet-600",
    bgImageSrc: "/assets/service_automations.png",
  },
  {
    number: "002",
    title: "Mobile Apps",
    description:
      "Native and cross-platform mobile applications that users love.",
    icon: "Smartphone",
    gradient: "from-indigo-900 to-indigo-600",
    bgImageSrc: "/assets/service_mobile.png",
  },
  {
    number: "003",
    title: "UI/UX Design",
    description:
      "Intuitive and engaging user interfaces designed for seamless user experiences.",
    icon: "Palette",
    gradient: "from-blue-900 to-blue-600",
    bgImageSrc: "/assets/service_design.png",
  },
  {
    number: "004",
    title: "Development",
    description:
      "Beautiful and functional websites built with purpose and precision.",
    icon: "Code",
    gradient: "from-green-900 to-green-600",
    bgImageSrc: "/assets/service_development.png",
  },
  {
    number: "005",
    title: "LLM Optimisation",
    description:
      "Ensure your brand ranks high on AI search engines like Perplexity and ChatGPT.",
    icon: "Megaphone",
    gradient: "from-yellow-900 to-yellow-600",
    bgImageSrc: "/assets/service_llm.png",
  },
  {
    number: "006",
    title: "Branding",
    description:
      "We craft logos and brand systems that leave a lasting impression.",
    icon: "Palette",
    gradient: "from-orange-900 to-orange-600",
    bgImageSrc: "/assets/service_branding.png",
  },
  {
    number: "007",
    title: "SEO Optimization",
    description:
      "Get found faster with tailored SEO strategies backed by real data.",
    icon: "Search",
    gradient: "from-red-900 to-red-600",
    bgImageSrc: "/assets/service_seo.png",
  },
];

export default function ServicesPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <div className="relative z-10 w-full flex flex-col items-center justify-center pt-24 pb-12">
        <div className="text-left w-full max-w-6xl mb-12 px-4">
          <h1 className="text-6xl font-bold tracking-tighter">Services.</h1>
        </div>
        <ServiceCarousel services={services} />
      </div>
      <div className="w-full relative z-10">
        <CTAWithVerticalMarquee />
      </div>
    </main>
  );
}
