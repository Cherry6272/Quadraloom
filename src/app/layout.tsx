import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "QuadraLoom - Digital Products, AI & Custom Software Solutions",
  description: "QuadraLoom builds scalable software products, AI automations, and custom web and mobile solutions for modern businesses.",
};

import Navbar from "@/components/Navbar";
import { Footer } from "@/components/ui/Footer";
import { ThemeToggleButton } from "@/components/ThemeToggleButton";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AccessibilityProvider } from "@/components/providers/AccessibilityProvider";
import { AccessibilityToolbar } from "@/components/ui/AccessibilityToolbar";
import ClientWebGLShader from "@/components/ClientWebGLShader";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased overflow-x-hidden`} suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <AccessibilityProvider>
            <ClientWebGLShader />
            <Navbar />
            {children}
            <div className="fixed bottom-4 left-4 z-50">
              <ThemeToggleButton />
            </div>
            <AccessibilityToolbar />
            <Footer />
            <Analytics />
            <SpeedInsights />
          </AccessibilityProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
