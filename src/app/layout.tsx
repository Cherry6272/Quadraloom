import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/data/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  title: {
    default:
      "QuadraLoom — Enterprise Software, AI & Digital Transformation | QuadraLoom Technologies",
    template: "%s | QuadraLoom — QuadraLoom Technologies",
  },
  description: siteConfig.description,
  keywords: [
    "QuadraLoom",
    "Quadraloom",
    "QuadraLoom Tech",
    "QuadraLoom Technologies",
    "Enterprise Software Engineering",
    "AI and Intelligent Automation",
    "Digital Product Development",
    "Business Systems and ERP",
    "Digital Transformation",
    "Custom Enterprise Software",
  ],
  authors: [{ name: "Cheran Raju" }, { name: siteConfig.legalName }],
  creator: siteConfig.legalName,
  publisher: siteConfig.name,
  category: "Technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title:
      "QuadraLoom — Enterprise Software, AI & Digital Transformation | QuadraLoom Technologies",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title:
      "QuadraLoom — Enterprise Software, AI & Digital Transformation | QuadraLoom Technologies",
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationId = `${siteConfig.url}/#organization`;
  const websiteId = `${siteConfig.url}/#website`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        alternateName: [...siteConfig.alternateNames],
        url: siteConfig.url,
        logo: {
          "@type": "ImageObject",
          url: `${siteConfig.url}/icon`,
        },
        founder: {
          "@type": "Person",
          name: "Cheran Raju",
        },
        email: siteConfig.displayEmail,
        description: siteConfig.description,
        slogan: siteConfig.tagline,
        knowsAbout: [
          "Enterprise Software Engineering",
          "AI & Intelligent Automation",
          "Digital Product Development",
          "Business Systems & ERP",
          "Digital Experience & Design",
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: siteConfig.name,
        alternateName: [...siteConfig.alternateNames],
        url: siteConfig.url,
        publisher: {
          "@id": organizationId,
        },
        inLanguage: "en-US",
      },
    ],
  };

  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable} min-h-screen bg-[#080A0D] text-[#E8EBEF] antialiased overflow-x-hidden`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#11151A] focus:text-white focus:border focus:border-[#C7CDD4] focus:px-4 focus:py-2 focus:text-sm focus:font-mono"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        <Navbar />
        <div id="main-content" className="min-h-screen">
          {children}
        </div>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
