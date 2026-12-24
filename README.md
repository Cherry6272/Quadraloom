# QuadraLoom

QuadraLoom is a modern SaaS landing page built with Next.js, Tailwind CSS, and shadcn/ui. It serves as a comprehensive platform for collaboration, showcasing various features and interactive components.

## Getting Started

First, install the dependencies:

```bash
npm i
# or
npm install
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Features

The QuadraLoom landing page includes the following key sections and features:

*   **Hero Section**: An engaging introduction to the platform, now featuring a dynamic text carousel and a static image instead of the dynamic Unicorn Studio project. (Implemented using `HeroSectionOne`)
*   **Primary Demo Section**: Showcasing a primary demo of the application's capabilities. (Implemented using `HeroSectionOne`)
*   **Features Overview**: Highlighting the core functionalities and benefits.
*   **Testimonials**: Displaying feedback from satisfied users with a marquee effect.
*   **Interactive FAQ**: A section addressing frequently asked questions with interactive elements. (Implemented using `InteractiveFAQ`)
*   **Creative Pricing**: A dynamic pricing display with different tiers.
*   **Team Showcase**: Introducing the team behind QuadraLoom. (Implemented using `TeamShowcaseSection`)
*   **Theme Toggling**: Allows users to switch between light and dark themes. (Implemented using `ThemeToggleButton`)
*   **Responsive Navigation**: A sticky navigation bar for easy access to different sections.
*   **Interactive Backgrounds**: Utilizing WebGL shaders for a modern visual experience.
*   **Blog Page**: A dedicated page to display blog posts and articles with theme-aware styling.

## Core Components

The application is structured using a variety of reusable React components:

*   `Navbar`: The main navigation bar, providing links and branding.
*   `ThemeToggleButton`: A component for switching between light and dark modes.
*   `Footer`: The application's footer with a unique taped design.
*   `HeroSectionOne`: A component showcasing a primary demo.
*   `Features`: Displays the key features of the platform.
*   `ClientWebGLShader`: Implements interactive background effects.
*   `TestimonialsSection` (from `testimonials-with-marquee`): Renders user testimonials with a marquee animation.
*   `InteractiveFAQ`: Displays frequently asked questions with interactive elements.
*   `CreativePricingSection`: Presents different pricing tiers for the service, utilizing `CreativePricing` from `ui`.
*   `SectionTitle`: A reusable component for displaying themed titles and descriptions.
*   `TeamShowcaseSection`: Highlights the team members, utilizing `TeamShowcase` from `ui`.
*   `Blog`: A component that displays blog posts with theme-aware styling.
*   `AboutPageHero`: The hero section of the about page.
*   `AboutTimeline`: A section with a timeline animation on the about page.
*   `ContactPageSection`: A section with a contact form, utilizing `ContactSection` from `ui`.
*   `HeroAsciiOne`: A component for ASCII art hero section.
*   `TotallyRent`: A component for the products page hero section.
*   `TotallyRentResultsGoal`: A component for displaying case studies or results goals.

## For detailed changes, please refer to [CHANGELOG.md](./CHANGELOG.md).

## Technologies Used

*   [Next.js](https://nextjs.org/) - React framework for production
*   [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework
*   [shadcn/ui](https://ui.shadcn.com/) - Re-usable components built using Radix UI and Tailwind CSS
*   [Lucide React](https://lucide.dev/) - Beautifully simple and consistent icon toolkit
*   [Geist Font](https://vercel.com/font) - A new font family for Vercel, optimized for Next.js

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
