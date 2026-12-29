const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://quadraloom-ten.vercel.app";

export const siteConfig = {
  name: "QuadraLoom",
  legalName: "QuadraLoom Technologies",
  alternateNames: ["QuadraLoom", "QuadraLoom Tech", "QuadraLoom Technologies"],
  url: rawSiteUrl.replace(/\/+$/, ""),
  tagline: "ENGINEERING THE FUTURE OF BUSINESS.",
  headline: "Engineering the future of business.",
  supportingStatement:
    "Intelligent systems. Meaningful experiences. Measurable impact.",
  description:
    "QuadraLoom (QuadraLoom Technologies) is an enterprise technology and software engineering partner building custom software, AI automation, ERP systems, and scalable digital products.",
  displayEmail: "hello@quadraloom.com",
  enquiryRecipientEmail: "cheran6272cherry@gmail.com",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "Industries", href: "/industries" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
