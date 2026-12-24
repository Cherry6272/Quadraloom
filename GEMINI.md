# GEMINI.md – QuadraLoom Project-Specific Instructions

This file extends the global GEMINI.md configuration and provides project-specific context for the **QuadraLoom** SaaS landing page application.

## Project Purpose

QuadraLoom is a **service + product company**. We build public-facing software solutions that address real-world pain points through market research and innovation. We also provide B2B and B2C consulting and development services.

This specific repository houses our **marketing landing page**, designed to represent the QuadraLoom platform and its value propositions.

## Tech Stack

This application is built using the following technologies:

- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS, shadcn/ui
- **Animation**: Framer Motion
- **Theming**: next-themes for light/dark mode
- **Icons**: Lucide React
- **UI Primitives**: Radix UI (via shadcn/ui)
- **3D Graphics (optional)**: Three.js for advanced visuals
- **Testing (optional)**: Playwright is installed but not enforced unless requested

## Developer Guidance

- **Responsiveness** is expected across all breakpoints (mobile, tablet, desktop).
- **Theme awareness** must be respected. Use `next-themes` and CSS variables.
- **Accessibility (a11y)** should be considered in every UI element.
- Use the `cn()` utility from `src/lib/utils.ts` for class name composition.
- Always ask the user before choosing a package manager (`npm`, `yarn`, `pnpm`, or `bun`).

## Directory Conventions

The project follows a component-based structure aligned with standard Next.js conventions:

- `src/app` — Top-level pages, layout, routing.
- `src/components` — Custom React components.
- `src/components/ui` — UI primitives and reusable base elements (from shadcn/ui or built on Radix).
- `src/lib` — Utility modules and helpers (`cn()` is located here).
- `src/assets` — Static images and brand assets.
- `public/` — Publicly accessible static content.

## For detailed changes, please refer to [CHANGELOG.md](./CHANGELOG.md).

## 5. Key Files and Directories

*   `package.json`: Defines project metadata, scripts, and dependencies.
*   `next.config.ts`: Next.js configuration.
*   `tailwind.config.ts`: Tailwind CSS configuration, including custom themes, colors, and animations.
*   `postcss.config.mjs`: PostCSS configuration for Tailwind CSS.
*   `eslint.config.mjs`: ESLint configuration for code linting.
*   `tsconfig.json`: TypeScript compiler configuration.
*   `src/app/layout.tsx`: Defines the root layout, global components (Navbar, Footer), and metadata.
*   `src/app/page.tsx`: The main landing page, composing various sections and custom components.
*   `src/app/blog/page.tsx`: The blog page.
*   `src/app/about/page.tsx`: The about page.
*   `src/app/contact/page.tsx`: The contact page.
*   `src/app/products/page.tsx`: The products page.
*   `src/lib/utils.ts`: Contains utility functions, notably the `cn` helper.
*   `src/components/`: Directory for all custom React components.
    *   `ClientWebGLShader.tsx`: Implements interactive background effects.
    *   `ContactPageSection.tsx`: A section with a contact form, utilizing `ContactSection` from `ui`.
    *   `CreativePricingSection.tsx`: Presents different pricing tiers for the service, utilizing `CreativePricing` from `ui`.
    *   `HeroAsciiOne.tsx`: A component for ASCII art hero section.
    *   `HeroSectionOne.tsx`: A component showcasing a primary demo.
    *   `TeamShowcaseSection.tsx`: Highlights the team members, utilizing `TeamShowcase` from `ui`.
    *   `ThemeToggleButton.tsx`: A component for switching between light and dark modes.
*   `src/components/ui/AboutPageHero.tsx`: The hero section of the about page.
*   `src/components/ui/AboutTimeline.tsx`: A section with a timeline animation on the about page.
*   `src/components/ui/blog.tsx`: The component that renders the blog section.
*   `src/components/ui/InteractiveFAQ.tsx`: Displays frequently asked questions with interactive elements.
*   `src/components/ui/Footer.tsx`: The application's footer with a unique taped design.
*   `src/components/ui/TotallyRent.tsx`: A component for the products page hero section.
*   `src/components/ui/TotallyRentResultsGoal.tsx`: A component for displaying case studies or results goals.
*   `public/`: Directory for static assets.

## Testing

Playwright and associated devDependencies are installed but not mandatory. If requested:
- Use `@playwright/test` for E2E flows.
- Prefer `data-testid` or `data-e2e` attributes for targeting elements.

---

This file is meant to provide clear, focused context specific to this repository. All workflow rules (planning, TDD, changelog entries, atomic commits, clarification-first mindset) are inherited from the global `GEMINI.md`.
