# CHANGELOG
All notable changes to this project are documented here.

## [2026-12-29] Update: Work Status Bar, Active Container & Innomentis Case Study
- [src/data/projects.ts], [src/data/industries.ts]: Replaced SSN Music with Innomentis (EdTech learning platform with integrated e-commerce for educational products and inventions) and added `status` metadata (`In Production` / `Managed Platform`) to all 6 projects.
- [src/components/work/WorkPortfolioClient.tsx], [src/components/home/SelectedWorkSection.tsx], [src/app/work/[slug]/page.tsx]: Implemented the live Work Status Bar (status indicator, active counts, and status filters) and interactive Active Project Container (`Inspect` / next-previous switching), plus generated [innomentis_edtech.jpg](public/assets/innomentis_edtech.jpg).
- Related tasks/tests: Verified with `npm run lint`, `npx tsc --noEmit`, and `npx next build --webpack`.

## [2026-12-29] SEO: Brand Entity Optimization & Structured Data
- [src/data/site.ts], [src/app/layout.tsx], [src/app/page.tsx]: Added `NEXT_PUBLIC_SITE_URL` canonical support, `QuadraLoom` / `QuadraLoom Tech` / `QuadraLoom Technologies` brand entity signals, `googleBot` rich-snippet directives, and `@graph` `Organization` + `WebSite` + `WebPage` JSON-LD.
- [src/app/manifest.ts], [src/app/icon.tsx], [src/app/sitemap.ts]: Added web app manifest, dynamic `64x64` QuadraLoom brand icon, and priority-weighted XML sitemap with `lastModified`.
- [src/components/BreadcrumbJsonLd.tsx], [src/app/about/page.tsx], [src/app/services/page.tsx], [src/app/work/page.tsx], [src/app/work/[slug]/page.tsx], [src/app/industries/page.tsx], [src/app/contact/page.tsx], [src/components/home/CapabilitiesIntroSection.tsx], [src/components/Footer.tsx]: Added `BreadcrumbList`, `Service`, and `CreativeWork` structured data alongside natural `QuadraLoom Technologies` brand copy.
- Related tasks/tests: Verified with `npm run lint`, `npx tsc --noEmit`, `npx next build --webpack`, and live HTTP checks against `next start`.

## [2026-12-29] Polish: Page Transitions, OpenGraph Image & ARIA Tabs
- [src/app/template.tsx]: Added reduced-motion-aware Framer Motion page transitions across App Router routes.
- [src/app/opengraph-image.tsx]: Added dynamic `next/og` OpenGraph preview image (`1200x630`) matching the Deep Obsidian & Platinum Silver brand system.
- [src/components/Navbar.tsx], [src/components/home/CapabilitiesIntroSection.tsx], [src/components/home/ApproachSection.tsx], [src/components/home/IndustriesSection.tsx]: Added `aria-current="page"`, auto-close mobile drawer on route change, and complete `role="tabpanel"` / `aria-controls` / `aria-labelledby` wiring.
- Related tasks/tests: Verified with `npm run lint`, `npx tsc --noEmit`, `npx next build --webpack`, and live HTTP checks against `next start`.

## [2026-12-28] Feature: From the Founder Message Section
- [src/components/home/FounderMessageSection.tsx]: Added an architectural "From the Founder" section featuring Cheran Raju's verified founder statement (`Founder, QuadraLoom`).
- [src/app/page.tsx], [src/app/about/page.tsx], [src/components/home/ContactCTASection.tsx]: Integrated `<FounderMessageSection />` into both the Homepage (`06`) and About page (`02`), updating the Contact CTA eyebrow index to `07`.
- Related tasks/tests: Verified with `npm run lint`, `npx tsc --noEmit`, and `npx next build --webpack`.

## [2026-12-28] Redesign: QuadraLoom Enterprise Brand System & Website Transformation
- [src/app/globals.css], [src/app/layout.tsx], [src/components/ArchitecturalElements.tsx]: Implemented Deep Obsidian (`#080A0D`), Graphite (`#11151A`), Carbon (`#191F26`), Platinum Silver (`#C7CDD4`), Silver Mist (`#E8EBEF`), and Pure White (`#FFFFFF`) palette, platinum card depth, corner ticks, `Space Grotesk` / `Inter` / `IBM Plex Mono` typography, SEO metadata, and Organization JSON-LD.
- [src/components/BrandLogo.tsx], [src/components/Navbar.tsx], [src/components/Footer.tsx]: Retained original QuadraLoom logo geometry; built scroll-adaptive fixed header (`Home`, `About`, `Services`, `Work`, `Industries`, `Contact` + `Discuss a Project`) with mobile drawer and clean corporate footer.
- [src/components/HeroLoomCanvas.tsx], [src/components/home/*], [src/app/page.tsx]: Created Three.js brushed-platinum interwoven 3D sculpture for the Hero and built interactive, architectural homepage sections (Hero + discipline strip, interactive Enterprise/Startup track switcher, bento Capabilities with SVG schematics, Selected Work cards, interactive 5-stage Approach inspector, interactive Industries blueprint matrix, and Contact CTA; Leadership/Board omitted per user preference; SaaS pricing removed).
- [src/app/about/page.tsx], [src/app/services/page.tsx], [src/app/work/page.tsx], [src/app/work/[slug]/page.tsx], [src/app/industries/page.tsx], [src/app/contact/page.tsx], [src/app/api/contact/route.ts]: Built consistent inner pages, filterable Work portfolio, 6 static case-study template routes, server-validated mailto + copyable enquiry handoff (`hello@quadraloom.com` / `cheran6272cherry@gmail.com`), and legal pages (`/legal/privacy-policy`, `/legal/tos`).
- [src/app/products/page.tsx], [src/app/blog/page.tsx], [src/app/sitemap.ts], [src/app/robots.ts]: Added permanent redirects for `/products` -> `/work` and `/blog` -> `/about`, plus XML sitemap and robots configuration.
- Related tasks/tests: Verified with `npm run lint`, `npx tsc --noEmit`, and `npx next build --webpack`.

## [2026-12-24] Feature: Leadership & Board Section on Home Page
- [src/components/TeamShowcaseSection.tsx]: Configured leadership/board members list with Cheran Raju (`Founder`) and Maurya (`Board of Directors`).
- [src/components/ui/TeamShowcase.tsx]: Improved mobile responsiveness (`flex-wrap`, `gap-6`), heading semantics (`h2`), contrast, and card styling.
- [src/app/page.tsx]: Added `<TeamShowcaseSection />` to the home page.
- Reason: Display Cheran (Founder) and Maurya (Board of Directors) on the home page.
- Related tasks/tests: Verified with `npm run lint`, `npx tsc --noEmit`, and `npx next build --webpack`.

## [2026-12-24] Security & Upgrade: Next.js 16.5.3 and React 19.3.1
- [package.json], [package-lock.json]: Upgraded `next` (`^16.5.3`), `react` (`^19.3.1`), `react-dom` (`^19.3.1`), and `eslint-config-next` (`^16.5.3`).
- [eslint.config.mjs]: Switched from `FlatCompat` to native ESLint 9 flat-config imports (`eslint-config-next/core-web-vitals`, `eslint-config-next/typescript`).
- [tsconfig.json]: Applied Next.js 16 TypeScript updates (`jsx: "react-jsx"` and `.next/dev/types/**/*.ts`).
- [src/components/providers/AccessibilityProvider.tsx], [src/components/ui/ThemeToggle.tsx], [src/components/ui/TotallyRentResultsGoal.tsx], [src/components/ui/animated-service-card.tsx], [src/components/ui/metal-button.tsx], [src/components/ui/shader-lines.tsx], [tailwind.config.ts]: Updated hook/effect patterns and Tailwind config types to satisfy `eslint-config-next@16.5.3` (`eslint-plugin-react-hooks` v7) and TypeScript checks.
- Reason: Resolved Vercel "Vulnerable version of Next.js detected" build failure on `next@15.5.6`.
- Related tasks/tests: Verified with `npm run lint`, `npx tsc --noEmit`, and `npx next build --webpack`.

## [2025-11-20] Fix: MarqueeProps Type Definition
- [src/components/ui/marquee.tsx]: Extended `React.HTMLAttributes<HTMLDivElement>` and removed `[key: string]: any` from `MarqueeProps`.
- Reason: Resolved TypeScript `no-explicit-any` build error.
- Related tasks/tests: Verified with `npm run build`.

## [2025-10-23] Feature: Navbar Pricing Link to Home Pricing Section
- [src/components/Navbar.tsx]: Updated the `href` logic to correctly link 'Pricing' to '/#pricing'.
- Reason: To provide navigation to the pricing section on the home page.
- Related tasks/tests: N/A

## [2025-10-23] Fix: Navbar href Syntax (Re-addressed)
- [src/components/Navbar.tsx]: Removed extra closing curly brace from the `href` attribute.
- Reason: Resolved a build error caused by incorrect JSX syntax. This is a re-application of a previous fix.
- Related tasks/tests: N/A

## [2025-10-23] Feature: Services Page Navigation Linking
- [src/components/Navbar.tsx]: Updated the `href` logic to correctly link 'Services' to '/services'.
- Reason: To provide navigation to the newly created Services page.
- Related tasks/tests: N/A

## [2025-10-23] Fix: Hydration Mismatch in ContactPageSection & Feature: Services Page
- [src/components/ContactPageSection.tsx]: Removed dynamic `Math.random()` from CSS animation to fix hydration mismatch.
- [src/app/services/page.tsx]: Created a new Services page with basic structure.
- Reason: Resolved hydration error and added new requested feature.
- Related tasks/tests: N/A

## [2025-10-23] Docs: Update README.md and GEMINI.md
- [README.md]: Updated 'Features' and 'Core Components' sections to reflect recent code changes, renames, and deletions. Removed 'Recent Changes and Actions' section and added a reference to CHANGELOG.md.
- [GEMINI.md]: Removed '4. Recent Changes and Actions' section and updated '5. Key Files and Directories' to reflect recent code changes, renames, and deletions.
- Reason: To ensure all documentation is up-to-date, descriptive, and reflects the current state of the codebase.
- Related tasks/tests: N/A

## [2025-10-23] Fix: ContactPageSection Import Type
- [src/app/contact/page.tsx]: Changed the import statement for `ContactPageSection` from a default import to a named import.
- Reason: Resolved 'Element type is invalid' runtime error due to mismatch between export and import types.
- Related tasks/tests: N/A

## [2025-10-23] Fix: ContactPageSection href Syntax
- [src/components/ContactPageSection.tsx]: Corrected the syntax of the `href` attribute for the mailto link.
- Reason: Resolved a build error caused by incorrect JSX syntax.
- Related tasks/tests: N/A

## [2025-10-23] Feature: Update ContactPageSection with proper form
- [src/components/ContactPageSection.tsx]: Replaced content with a proper contact form including input fields and form handling.
- Reason: To make the contact form functional and collect user inputs as per the provided reference.
- Related tasks/tests: N/A

## [2025-10-23] Feature: Navbar Logo Redirect to Home
- [src/components/Navbar.tsx]: Changed the `href` of the logo to `/`.
- Reason: To ensure that clicking the logo always redirects to the main home page.
- Related tasks/tests: N/A

## [2025-10-23] Fix: Contact Page Loading Loop
- [src/components/ContactSection.tsx]: Renamed component to `ContactPageSection` and updated its export.
- [src/app/contact/page.tsx]: Updated import and usage of `ContactPageSection`.
- Reason: Resolved infinite loading loop caused by recursive import/naming conflict.
- Related tasks/tests: N/A

## [2025-10-23] Fix: Products Page Component Imports and Usage
- [src/app/products/page.tsx]: Corrected import and usage of `ProductsHeroSection` (formerly `velocity-text`).
- [src/app/products/page.tsx]: Corrected import and usage of `TotallyRent` (formerly `hero-section-1`).
- [src/app/products/page.tsx]: Corrected import and usage of `TotallyRentResultsGoal` (formerly `case-studies`).
- Reason: Resolved 'Module not found' errors due to incorrect component names and usages after refactoring.
- Related tasks/tests: N/A

## [2025-10-23] Fix: InteractiveFAQ Component Export Name
- [src/components/ui/InteractiveFAQ.tsx]: Changed the export name from `FAQ` to `InteractiveFAQ`.
- Reason: Resolved 'Element type is invalid' runtime error due to mismatch between export and import names.
- Related tasks/tests: N/A

## [2025-10-23] Fix: Remove Testimonial from Contact Page
- [src/app/contact/page.tsx]: Removed import and usage of Testimonial component.
- Reason: Testimonial component was deleted during refactoring, causing a 'Module not found' error.
- Related tasks/tests: N/A

## [2025-10-23] Refactor: File Structure and Naming Conventions
- Renamed `src/components/ui/FAQ.tsx` to `src/components/ui/InteractiveFAQ.tsx` and updated its usage in `src/app/page.tsx`.
- Removed `src/components/FAQ.tsx`, `src/components/TestimonialCard.tsx`, and `src/components/ui/Testimonial.tsx` due to redundancy or better alternatives.
- Renamed `src/components/CreativePricingDemo.tsx` to `src/components/CreativePricingSection.tsx` and updated all imports/usages.
- Renamed `src/components/DemoContactSection.tsx` to `src/components/ContactSection.tsx` and updated all imports/usages.
- Renamed `src/components/DemoHeroAsciiOne.tsx` to `src/components/HeroAsciiOne.tsx` and updated all imports/usages.
- Renamed `src/components/TeamShowcaseDemo.tsx` to `src/components/TeamShowcaseSection.tsx` and updated all imports/usages.
- Renamed `src/components/ThemeToggleDemo.tsx` to `src/components/ThemeToggleButton.tsx` and updated all imports/usages.
- Renamed `src/components/DemoOne.tsx` to `src/components/HeroSectionOne.tsx` and updated all imports/usages.
- Removed `src/components/ui/demo.tsx`.
- Standardized naming conventions for various components in `src/components` and `src/components/ui` directories to PascalCase (e.g., `client-webgl-shader.tsx` to `ClientWebGLShader.tsx`, `contact-section.tsx` to `ContactSection.tsx`, etc.) and updated all imports/usages.
- Reason: Comprehensive refactoring to improve code organization, consistency, and maintainability.
- Related tasks/tests: N/A

## [2025-10-23] Fix: FAQ Component Import Type
- [src/app/page.tsx]: Changed the import statement for the FAQ component from a named import to a default import.
- Reason: Resolved 'Element type is invalid' runtime error due to incorrect import type.
- Related tasks/tests: N/A

## [2025-10-23] Fix: Pass Testimonial Prop to HeroTestimonialSection
- [src/app/page.tsx]: Passed the first item from testimonialsData as the 'testimonial' prop to HeroTestimonialSection.
- Reason: Resolved TypeError: Cannot read properties of undefined (reading 'avatar') in TestimonialCard.
- Related tasks/tests: N/A

## [2025-10-23] Fix: TeamShowcase Component Usage
- [src/app/page.tsx]: Corrected the usage of the TeamShowcase component, replacing <TeamShowcaseDemo /> with <TeamShowcase members={developers} />.
- Reason: Resolved ReferenceError due to incorrect component usage.
- Related tasks/tests: N/A

## [2025-10-23] Fix: TeamShowcase Component Import and Usage
- [src/app/page.tsx]: Corrected the import statement for TeamShowcase and updated its usage with the 'members' prop.
- Reason: Resolved 'Module not found' error and ensured correct component rendering.
- Related tasks/tests: N/A

## [2025-10-23] Fix: TeamShowcaseDemo Component Import
- [src/app/page.tsx]: Added import statement for TeamShowcaseDemo component.
- Reason: Resolved ReferenceError due to undefined component.
- Related tasks/tests: N/A

## [2025-10-23] Fix: Testimonial Component Import
- [src/components/ui/HeroTestimonialSection.tsx]: Corrected the import statement and component usage for TestimonialCard.
- Reason: Resolved build error related to module not found and incorrect import/export.
- Related tasks/tests: N/A

## [2025-10-23] Fix: Build Errors in page.tsx
- [src/app/page.tsx]: Removed duplicate declarations of 'sampleTiers'.
- [src/app/page.tsx]: Corrected the import path for the FAQ component.
- Reason: Resolved build errors related to identifier redeclaration and module not found.
- Related tasks/tests: N/A