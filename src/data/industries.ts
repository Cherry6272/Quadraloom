export interface IndustryItem {
  slug: string;
  code: string;
  name: string;
  headline: string;
  description: string;
  challenges: string[];
  solutions: string[];
  relatedProjectSlug?: string;
}

export const industries: IndustryItem[] = [
  {
    slug: "real-estate",
    code: "IND-01",
    name: "Real Estate",
    headline: "Connected residential ecosystems and architectural digital portfolios.",
    description:
      "We engineer community management platforms and multi-dimensional property showcases that unite developers, operations teams, and residents.",
    challenges: [
      "Disconnected resident communication and facility workflows",
      "Static property sites that fail to reflect architectural scale",
      "Manual service request tracking across large developments",
    ],
    solutions: [
      "Centralized community management portals",
      "High-performance property portfolio architectures",
      "Role-aware operational dashboards for property teams",
    ],
    relatedProjectSlug: "sobha",
  },
  {
    slug: "retail-and-inventory",
    code: "IND-02",
    name: "Retail and Inventory",
    headline: "Real-time stock visibility and coordinated frontline operations.",
    description:
      "We build tailored inventory and workforce platforms that replace spreadsheet friction with unified operational clarity.",
    challenges: [
      "Delayed inventory visibility across locations",
      "Manual coordination between warehouse and retail staff",
      "Rigid off-the-shelf tools that break custom fulfillment flows",
    ],
    solutions: [
      "Custom inventory and stock tracking systems",
      "Employee operations and task coordination tools",
      "Automated reporting and exception workflows",
    ],
    relatedProjectSlug: "mdj-global",
  },
  {
    slug: "manufacturing",
    code: "IND-03",
    name: "Manufacturing",
    headline: "Credible industrial digital platforms and operational tooling.",
    description:
      "We help industrial organizations modernize their digital presence and internal systems with engineering rigor.",
    challenges: [
      "Outdated corporate websites underrepresenting technical capability",
      "Siloed product specifications and B2B enquiry channels",
      "Manual operational reporting across production units",
    ],
    solutions: [
      "Structured corporate and product portfolio platforms",
      "Technical specification discovery and lead routing",
      "Custom operational dashboards and integrations",
    ],
    relatedProjectSlug: "snv-industries",
  },
  {
    slug: "technology-and-infrastructure",
    code: "IND-04",
    name: "Technology and Infrastructure",
    headline: "Enterprise CRM, commerce workflows, and scalable platforms.",
    description:
      "We partner with technology and infrastructure companies to build custom CRM systems, automation pipelines, and digital products.",
    challenges: [
      "Complex B2B quoting, fulfillment, and account lifecycles",
      "Fragmented customer data across sales and support",
      "Need for high-reliability custom engineering",
    ],
    solutions: [
      "Bespoke enterprise CRM and commerce architectures",
      "API-first system integrations and workflow automation",
      "Scalable full-stack product engineering",
    ],
    relatedProjectSlug: "the-server-factory",
  },
  {
    slug: "education",
    code: "IND-05",
    name: "Education",
    headline: "Accessible digital learning and institutional platforms.",
    description:
      "We design and engineer intuitive web platforms, interactive media experiences, and administrative tools for educational and creative institutions.",
    challenges: [
      "Low engagement with dated institutional portals",
      "Accessibility gaps across devices and assistive tools",
      "Disconnected student, faculty, and media workflows",
    ],
    solutions: [
      "WCAG-conscious, responsive digital experiences",
      "Interactive media and curriculum showcase platforms",
      "Streamlined administrative and enquiry portals",
    ],
    relatedProjectSlug: "innomentis",
  },
];
