export interface ApproachStage {
  step: string;
  title: string;
  summary: string;
  focus: string;
}

export const approachStages: ApproachStage[] = [
  {
    step: "01",
    title: "Discover",
    summary:
      "Audit operational bottlenecks, business objectives, system constraints, and user workflows before writing code.",
    focus: "Alignment & Scope",
  },
  {
    step: "02",
    title: "Architect",
    summary:
      "Define data models, service boundaries, integration contracts, security posture, and scalable infrastructure.",
    focus: "System Blueprint",
  },
  {
    step: "03",
    title: "Design",
    summary:
      "Establish typographic hierarchy, interface systems, and accessible interaction flows tailored to real users.",
    focus: "Interface Precision",
  },
  {
    step: "04",
    title: "Engineer",
    summary:
      "Build production software with clean TypeScript, automated verification, and disciplined iterative releases.",
    focus: "Production Delivery",
  },
  {
    step: "05",
    title: "Evolve",
    summary:
      "Monitor performance, harden reliability, and expand capabilities alongside growing business demands.",
    focus: "Long-Term Partnership",
  },
];
