export interface CapabilityItem {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  businessProblem: string;
  engineeringApproach: string;
  deliverables: string[];
  audienceFit: string;
}

export const capabilities: CapabilityItem[] = [
  {
    slug: "enterprise-software-engineering",
    index: "01",
    title: "Enterprise Software Engineering",
    shortTitle: "Core Systems",
    summary:
      "Resilient backend platforms, API architectures, and mission-critical web applications built for long-term operational reliability.",
    businessProblem:
      "Fragmented legacy systems, manual data handoffs, and brittle integrations slow down growing teams and limit operational visibility.",
    engineeringApproach:
      "We design modular service boundaries, strongly typed APIs, and maintainable cloud-ready architectures that modernize workflows without disrupting daily operations.",
    deliverables: [
      "Custom enterprise web applications and portals",
      "Distributed APIs, system integrations, and data pipelines",
      "Role-based access, auditability, and security hardening",
      "Performance engineering and automated test coverage",
    ],
    audienceFit: "Built for established enterprises modernizing core infrastructure and scaling teams.",
  },
  {
    slug: "ai-intelligent-automation",
    index: "02",
    title: "AI & Intelligent Automation",
    shortTitle: "Applied Intelligence",
    summary:
      "Practical AI workflows, document intelligence, and agentic process automation embedded directly into business operations.",
    businessProblem:
      "High-volume operational tasks, unstructured knowledge bases, and repetitive triage drain specialist time and delay decisions.",
    engineeringApproach:
      "We integrate deterministic validation with targeted LLM and workflow orchestration—prioritizing accuracy, human oversight, and measurable operational leverage.",
    deliverables: [
      "Workflow automation and agentic task orchestration",
      "Internal knowledge retrieval and structured data extraction",
      "CRM, ticketing, and operations pipeline integrations",
      "Guardrails, observability, and evaluation workflows",
    ],
    audienceFit: "Engineered for teams seeking dependable automation rather than experimental demos.",
  },
  {
    slug: "digital-product-development",
    index: "03",
    title: "Digital Product Development",
    shortTitle: "Product Engineering",
    summary:
      "End-to-end engineering for new software products, customer portals, and cross-platform experiences built to scale from launch.",
    businessProblem:
      "Startups and product divisions often face fragile prototypes that cannot survive real customer load or rapid iteration.",
    engineeringApproach:
      "We combine product architecture, full-stack TypeScript engineering, and disciplined release cycles so v1 is solid enough to become the long-term foundation.",
    deliverables: [
      "0-to-1 web and mobile product architecture",
      "Multi-tenant customer portals and interactive dashboards",
      "Design systems and reusable component libraries",
      "CI/CD pipelines and production telemetry",
    ],
    audienceFit: "Ideal for ambitious startups launching core products and enterprises incubating new ventures.",
  },
  {
    slug: "business-systems-erp",
    index: "04",
    title: "Business Systems & ERP",
    shortTitle: "Operational Platforms",
    summary:
      "Tailored inventory, CRM, workforce, and community management platforms shaped around real operational workflows.",
    businessProblem:
      "Off-the-shelf software forces teams into rigid processes or leaves critical gaps across inventory, fulfillment, and field teams.",
    engineeringApproach:
      "We map ground-level operational workflows and build unified internal platforms that connect inventory, people, and customer records in one source of truth.",
    deliverables: [
      "Custom inventory, warehouse, and asset tracking systems",
      "Enterprise CRM and commercial operations portals",
      "Community, property, and workforce management platforms",
      "Real-time reporting and role-tailored operational views",
    ],
    audienceFit: "Proven across real estate, retail inventory, and technical infrastructure operations.",
  },
  {
    slug: "digital-experience-design",
    index: "05",
    title: "Digital Experience & Design",
    shortTitle: "Interface Architecture",
    summary:
      "Architectural interfaces, technical brand systems, and high-converting digital flagships grounded in clarity and craft.",
    businessProblem:
      "Complex technology and industrial businesses frequently suffer from generic websites that fail to communicate capability or trust.",
    engineeringApproach:
      "We craft editorial design systems, responsive frontends, and accessible interaction models that elevate brand authority and guide users effortlessly.",
    deliverables: [
      "Enterprise web flagships and interactive brand platforms",
      "Design tokens, typography systems, and UI kits",
      "WCAG-conscious accessibility and responsive optimization",
      "Technical SEO, structured data, and Core Web Vitals tuning",
    ],
    audienceFit: "Designed for organizations elevating market credibility across every touchpoint.",
  },
];
