export interface ProjectItem {
  slug: string;
  name: string;
  industry: string;
  serviceCategory: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  overview: string;
  context: string;
  scope: string[];
  deliverables: string[];
  caseStudyNote: string;
}

export const projects: ProjectItem[] = [
  {
    slug: "sobha",
    name: "Sobha",
    industry: "Real Estate",
    serviceCategory: "Business Systems & ERP",
    shortDescription:
      "Community management platform designed to connect residents, property services, and operational workflows.",
    image: "/assets/sobha_community.png",
    imageAlt: "Sobha community management digital platform preview",
    overview:
      "A unified community management system engineered to streamline communication, resident services, and day-to-day property coordination.",
    context:
      "Large residential communities require structured coordination between residents, facility teams, and administrative staff without fragmented communication channels.",
    scope: [
      "Community workflow architecture",
      "Resident & administration interface design",
      "Centralized operational coordination",
    ],
    deliverables: [
      "Community management web application",
      "Role-structured resident and operations workflows",
      "Responsive multi-device experience",
    ],
    caseStudyNote:
      "Verified architectural summary. Detailed quantitative metrics and internal deployment specifications will be published here once approved for public release.",
  },
  {
    slug: "mdj-global",
    name: "MDJ Global",
    industry: "Retail and Inventory",
    serviceCategory: "Business Systems & ERP",
    shortDescription:
      "Inventory and workforce operations platform engineered to simplify stock tracking and employee coordination.",
    image: "/assets/mdj_warehouse.png",
    imageAlt: "MDJ Global inventory and operations platform preview",
    overview:
      "An operational management system built to bring inventory visibility and team coordination together in a single interface.",
    context:
      "Growing inventory operations need dependable stock visibility and rapid employee coordination to reduce manual tracking overhead.",
    scope: [
      "Inventory workflow modeling",
      "Workforce operations dashboard",
      "Structured operational reporting",
    ],
    deliverables: [
      "Custom inventory management interface",
      "Employee and operational tracking modules",
      "Streamlined day-to-day management workflows",
    ],
    caseStudyNote:
      "Verified architectural summary. Detailed quantitative metrics and warehouse integration notes will be added upon client publication approval.",
  },
  {
    slug: "snv-industries",
    name: "SNV Industries",
    industry: "Manufacturing",
    serviceCategory: "Digital Experience & Design",
    shortDescription:
      "Corporate digital presence and industrial portfolio crafted to communicate manufacturing capability clearly.",
    image: "/assets/snv_machinery.png",
    imageAlt: "SNV Industries corporate digital experience preview",
    overview:
      "A structured corporate digital platform developed and managed to present SNV Industries' manufacturing portfolio and industrial strength.",
    context:
      "Industrial and manufacturing businesses need a clear, credible online presence that accurately reflects engineering precision and product capabilities.",
    scope: [
      "Corporate digital architecture",
      "Industrial capability presentation",
      "Ongoing digital platform management",
    ],
    deliverables: [
      "Corporate web flagship",
      "Structured product & machinery portfolio",
      "Responsive cross-device optimization",
    ],
    caseStudyNote:
      "Verified architectural summary. Additional technical specifications and project outcomes will be populated once approved for disclosure.",
  },
  {
    slug: "matrix-realty",
    name: "Matrix Realty",
    industry: "Real Estate",
    serviceCategory: "Digital Experience & Design",
    shortDescription:
      "Multi-dimensional real estate web portfolio infrastructure built for structured property presentation.",
    image: "/assets/matrix_architecture.png",
    imageAlt: "Matrix Realty web portfolio infrastructure preview",
    overview:
      "A multi-dimensional web portfolio infrastructure designed to showcase real estate developments with architectural clarity.",
    context:
      "Real estate portfolios demand structured navigation, visual hierarchy, and reliable performance across desktop and mobile buyers.",
    scope: [
      "Web portfolio architecture",
      "Visual presentation system",
      "Performance-focused frontend engineering",
    ],
    deliverables: [
      "Multi-dimensional web portfolio platform",
      "Structured property showcase templates",
      "Mobile-optimized browsing experience",
    ],
    caseStudyNote:
      "Verified architectural summary. Detailed portfolio metrics and system documentation are reserved for verified updates.",
  },
  {
    slug: "the-server-factory",
    name: "The Server Factory",
    industry: "Technology and Infrastructure",
    serviceCategory: "Enterprise Software Engineering",
    shortDescription:
      "Enterprise CRM and commerce system built and managed for streamlined operational control.",
    image: "/assets/tsf_crm.png",
    imageAlt: "The Server Factory enterprise CRM and commerce system preview",
    overview:
      "An enterprise CRM and commercial operations platform engineered to unify customer records, sales workflows, and ongoing management.",
    context:
      "Technology and hardware infrastructure providers deal with complex configurations, recurring B2B accounts, and multi-stage order pipelines.",
    scope: [
      "Enterprise CRM engineering",
      "Commercial workflow integration",
      "Continuous operational platform support",
    ],
    deliverables: [
      "Custom enterprise CRM platform",
      "Unified customer and order management flows",
      "Managed operational support",
    ],
    caseStudyNote:
      "Verified architectural summary. Specific infrastructure benchmarks and internal operational figures are withheld unless formally verified.",
  },
  {
    slug: "ssn-music",
    name: "SSN Music",
    industry: "Education",
    serviceCategory: "Digital Product Development",
    shortDescription:
      "Interactive digital brand experience crafted to help audiences experience audio and music visually.",
    image: "/assets/ssn_acoustics.png",
    imageAlt: "SSN Music visual audio brand experience preview",
    overview:
      "A visual digital brand experience engineered so listeners and clients can engage with musical identity through responsive web design.",
    context:
      "Creative and acoustic brands require expressive digital touchpoints that translate sound and atmosphere into intuitive web interactions.",
    scope: [
      "Interactive brand experience design",
      "Audio-visual presentation architecture",
      "Frontend interaction engineering",
    ],
    deliverables: [
      "Custom digital brand flagship",
      "Interactive media presentation",
      "Responsive performance optimization",
    ],
    caseStudyNote:
      "Verified architectural summary. Detailed engagement figures and production notes will be added as verified case-study data becomes available.",
  },
];
