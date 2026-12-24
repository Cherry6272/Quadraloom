# CLAUDE.md - QuadraLoom Project Guide

This document provides a concise overview of the QuadraLoom project, essential for any developer or AI assistant to get started. It combines the project's description and features from the `README.md` with the setup and configuration details from `LLM.md`.

## 1. Project Overview

QuadraLoom is a modern SaaS landing page built with Next.js, Tailwind CSS, and shadcn/ui. It is a comprehensive platform for collaboration, showcasing various features and interactive components. The application features a responsive design with theme toggling (light/dark modes) and interactive WebGL backgrounds.

## 2. Core Features

*   **Hero and Demo Sections**: Engaging introduction and application showcase.
*   **Features Overview**: Highlights core functionalities.
*   **Testimonials**: User feedback with a marquee effect.
*   **FAQ**: Frequently asked questions section.
*   **Creative Pricing**: Dynamic pricing tiers.
*   **Team Showcase**: Introduces the team.
*   **Theme Toggling**: Light and dark mode support.
*   **Responsive Navigation**: Sticky navbar for easy access.

## 3. Technologies Used

*   **Framework**: Next.js
*   **Styling**: Tailwind CSS
*   **UI Components**: shadcn/ui, Radix UI
*   **Icons**: Lucide React
*   **Font**: Geist
*   **Animations**: Framer Motion
*   **3D Graphics**: Three.js (for WebGL shaders)

## 4. Project Setup and Structure

### 4.1 Getting Started

To set up the project locally, follow these steps:

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    The application will be available at [http://localhost:3000](http://localhost:3000).

### 4.2 Key Dependencies

- **`next`**, **`react`**, **`react-dom`**
- **`tailwindcss`**, **`shadcn/ui`**, **`@radix-ui/*`**
- **`framer-motion`**, **`lucide-react`**, **`next-themes`**
- **`three`** (for WebGL)

### 4.3 Core Components

The application is built with a set of reusable React components located in the `src/components` directory. Key components include:
- `Navbar`
- `ThemeToggleDemo`
- `Footer`
- `DemoOne`
- `Features`
- `WebGLShader`
- `TestimonialsSection`
- `FAQ`
- `CreativePricing`
- `TeamShowcaseDemo`
- `Blog`
- `AboutPageHero`
- `AboutTimeline`
- `Testimonial`
- `ContactSection`

## 5. Recent Changes and Actions

- **Blog Page**: Implemented a theme-aware blog page with individual containers for each blog post.
- **Contact Page Hero Section Transparency**: Resolved transparency issues in the hero section of the contact page.
- **Contact Form Theming**: Implemented theme-consistent styling for the contact form, including background, text, and input field borders.
- **CTA Content Section Theming**: Applied theme-aware styling to the CTA content section, matching the form box design.
- **Hero Section Image Replacement**: Replaced the dynamic Unicorn Studio project with a static `contact-banner.png` image in the hero section.
- **Theme-Aware UI Elements**: Ensured social icons and input fields correctly reflect theme changes (light/dark mode).
- **Primary Color Update**: Changed the primary theme color to yellow for consistency across buttons.
- **Contact Section Layout Adjustment**: Swapped the order of the title and form within the contact section for better layout.
- **New Component**: Introduced a `SectionTitle` component for reusable title and description sections.
- **CTA Content Box Refinements**: Increased padding and adjusted the width of the CTA content box.
- **Image Sizing and Positioning**: Fine-tuned the size and position of `contact-banner.png` in the hero section.

This guide should provide all the necessary context to begin developing and contributing to the QuadraLoom project.
