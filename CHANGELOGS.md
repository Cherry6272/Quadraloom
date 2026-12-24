# Changelog

## Commit <commit_hash>: refactor: Rename UI components

**Date:** <current_date>
**Author:** Gemini

### Changes Made:

1.  **Renamed `src/components/ui/about-page.tsx` to `src/components/ui/AboutPageHero.tsx`**
2.  **Renamed `src/components/ui/about-section-2.tsx` to `src/components/ui/AboutTimeline.tsx`**
3.  **Renamed `src/components/ui/blog-section-with-rich-preview.tsx` to `src/components/ui/blog.tsx`**
4.  **Renamed `src/components/ui/faq-monocrhome.tsx` to `src/components/ui/FAQ.tsx`**
5.  **Renamed `src/components/ui/footer-taped-design.tsx` to `src/components/ui/Footer.tsx`**
6.  **Renamed `src/components/ui/testimonial-1.tsx` to `src/components/ui/Testimonial.tsx`**
7.  **Updated all imports and component usages to reflect the new names.**

## Commit <commit_hash>: feat: Implement theme-aware blog page

**Date:** <current_date>
**Author:** Gemini

### Changes Made:

1.  **Modified `src/components/ui/blog-section-with-rich-preview.tsx`**:
    *   Wrapped each blog post in a container with theme-aware styling.
    *   Made all text elements (titles, descriptions, dates) theme-aware.
    *   Removed the on-hover transparency effect.
2.  **Modified `src/components/ui/newsletter.tsx`**:
    *   Reduced the top and bottom padding of the newsletter section by half.

## Commit 4b987a6: docs: Update README and generate GEMINI.md and LLM.md documentation

**Date:** Tue Oct 21 22:53:31 2025 +0530
**Author:** Shyam Rithul R S

### Changes Made:

1.  **Updated `README.md`**:
    *   **Prompt:** `Update the README.md file to provide a comprehensive overview of the QuadraLoom application, including its purpose, key features, and the main components used. This update will replace the generic Next.js boilerplate with specific details about the project.`
    *   **Code**:
```diff
--- a/README.md
+++ b/README.md
@@ -1,4 +1,6 @@
-This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://next
 js.org/docs/app/api-reference/cli/create-next-app).
+# QuadraLoom
+
+QuadraLoom is a modern SaaS landing page built with Next.js, Tailwind CSS, and shadcn/ui. It serve
s as a comprehensive platform for collaboration, showcasing various features and interactive compon
ents.
 
 ## Getting Started
 
@@ -24,9 +26,43 @@
 
bun dev
 
 Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
 
-You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the 
+## Features
+
+The QuadraLoom landing page includes the following key sections and features:
+
+*   **Hero Section**: An engaging introduction to the platform.
+*   **Demo Section**: Showcasing a primary demo of the application's capabilities.
+*   **Features Overview**: Highlighting the core functionalities and benefits.
+*   **Testimonials**: Displaying feedback from satisfied users with a marquee effect.
+*   **FAQ**: A section addressing frequently asked questions.
+*   **Creative Pricing**: A dynamic pricing display with different tiers.
+*   **Team Showcase**: Introducing the team behind QuadraLoom.
+*   **Theme Toggling**: Allows users to switch between light and dark themes.
+*   **Responsive Navigation**: A sticky navigation bar for easy access to different sections.
+*   **Interactive Backgrounds**: Utilizing WebGL shaders for a modern visual experience.
+
+## Core Components
+
+The application is structured using a variety of reusable React components:
+
+*   `Navbar`: The main navigation bar, providing links and branding.
+*   `ThemeToggleDemo`: A component for switching between light and dark modes.
+*   `FooterTapedDesign`: The application's footer with a unique taped design.
+*   `DemoOne`: A component showcasing a primary demo.
+*   `Features`: Displays the key features of the platform.
+*   `WebGLShader`: Implements interactive background effects.
+*   `TestimonialsSection` (from `testimonials-with-marquee`): Renders user testimonials with a mar
+quee animation.
+*   `FAQ1` (from `faq-monocrhome`): Displays frequently asked questions in a monochrome style.
+*   `CreativePricing`: Presents different pricing tiers for the service.
+*   `TeamShowcaseDemo`: Highlights the team members.
+
+## Technologies Used
 
-This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/f
onts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Ve
rcel.
+*   [Next.js](https://nextjs.org/) - React framework for production
+*   [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework
+*   [shadcn/ui](https://ui.shadcn.com/) - Re-usable components built using Radix UI and Tailwind C
SS
+*   [Lucide React](https://lucide.dev/) - Beautifully simple and consistent icon toolkit
+*   [Geist Font](https://vercel.com/font) - A new font family for Vercel, optimized for Next.js
 
 ## Learn More
```

2.  **Created `GEMINI.md`**:
    *   **Prompt:** `Generate a GEMINI.md file that summarizes the project's purpose, technologies, build/run instructions, and development conventions.`
    *   **Code**:
```markdown
# QuadraLoom Project Overview for Gemini

This document provides a concise overview of the QuadraLoom project, intended to serve as instructional context for future interactions with the Gemini AI agent. It summarizes the project's purpose, technologies, build instructions, and development conventions.

## 1. Project Overview

QuadraLoom is a modern SaaS landing page application built with **Next.js**, **Tailwind CSS**, and **shadcn/ui**. Its primary purpose is to showcase various features and interactive components for a collaboration platform. The application features a responsive design, theme toggling, dynamic backgrounds, and interactive sections for features, testimonials, pricing, and team showcases.

**Key Technologies:**

*   **Framework**: Next.js (React)
*   **Styling**: Tailwind CSS, shadcn/ui
*   **Animation**: Framer Motion
*   **3D Graphics**: Three.js (for WebGLShader)
*   **Icons**: Lucide React
*   **Theming**: next-themes
*   **UI Primitives**: Radix UI (via shadcn/ui)

## 2. Building and Running

### 2.1 Installation

To set up the project, first clone the repository and install the dependencies:

```bash
git clone <repository-url>
cd quadraloom
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

### 2.2 Development Server

To run the application in development mode:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### 2.3 Build and Start

To build the application for production and then start it:

```bash
npm run build
npm run start
```

## 3. Development Conventions

### 3.1 Code Structure

The project follows a standard Next.js `src` directory structure:

*   `src/app`: Contains the main application pages and layout.
*   `src/assets`: Stores static assets like images.
*   `src/components`: Houses reusable React components.
*   `src/components/ui`: Contains UI components, often built with shadcn/ui and Radix UI primitives.
*   `src/lib`: Includes utility functions.

### 3.2 Styling

*   **Tailwind CSS**: Used for all styling, with custom configurations defined in `tailwind.config.ts`.
*   **CSS Variables**: Theming is managed using CSS variables, primarily for dark mode support.
*   **`cn` Utility**: The `cn` utility function (from `src/lib/utils.ts`) is used for conditionally joining and merging Tailwind CSS classes.

### 3.3 Linting

ESLint is configured using `eslint.config.mjs` with `next/core-web-vitals` and `next/typescript` extensions to ensure code quality and consistency.

### 3.4 Component-Based Architecture

The application is built with a strong emphasis on reusable React components. Components are organized logically, with UI primitives often residing in the `src/components/ui` directory.

### 3.5 Animation

`framer-motion` is used for declarative animations, enhancing the user experience with smooth transitions and interactive elements.

### 3.6 Testing

Playwright is included as a dev dependency (`@playwright/test`, `playwright`), indicating an intention for end-to-end testing. Specific test commands are not explicitly defined in `package.json` beyond `eslint`.

## 4. Key Files and Directories

*   `package.json`: Defines project metadata, scripts, and dependencies.
*   `next.config.ts`: Next.js configuration.
*   `tailwind.config.ts`: Tailwind CSS configuration, including custom themes, colors, and animations.
*   `postcss.config.mjs`: PostCSS configuration for Tailwind CSS.
*   `eslint.config.mjs`: ESLint configuration for code linting.
*   `tsconfig.json`: TypeScript compiler configuration.
*   `src/app/layout.tsx`: Defines the root layout, global components (Navbar, Footer), and metadata.
*   `src/app/page.tsx`: The main landing page, composing various sections and custom components.
*   `src/lib/utils.ts`: Contains utility functions, notably the `cn` helper.
*   `src/components/`: Directory for all custom React components.
*   `public/`: Directory for static assets.
```

3.  **Created `LLM.md`**:
    *   **Prompt:** `Create a LLM.md file that details each and every element of the app including with a proper prompt and code structure to recreate it if necessary as it is from the LLM.md file alone. Be as detailed as possible.`
    *   **Code:** (The full content of LLM.md is too long to include here, but it was generated in the previous steps and includes all the code for the components and configuration files.)

## Commit 6e7fb78: feat: Implement Contact Us page and update navigation

**Date:** Tue Oct 21 23:36:11 2025 +0530
**Author:** Vishnu Bhagirathan

### Changes Made:

1.  **Modified `package.json`**:
    *   **Prompt:** `Install the specified NPM dependencies.`
    *   **Code**:
```diff
--- a/package.json
+++ b/package.json
@@ -11,7 +11,9 @@
   "dependencies": {
     "@radix-ui/react-accordion": "^1.2.12",
     "@radix-ui/react-avatar": "^1.1.10",
+    "@radix-ui/react-checkbox": "^1.3.3",
     "@radix-ui/react-dialog": "^1.1.15",
+    "@radix-ui/react-label": "^2.1.7",
     "@radix-ui/react-slot": "^1.2.3",
     "class-variance-authority": "^0.7.1",
     "clsx": "^2.1.1",
```

2.  **Modified `package-lock.json`:** (Updated due to dependency changes)

3.  **Modified `src/components/Navbar.tsx`**:
    *   **Prompt:** `Add 'Contact' to the navItems array and update the href for the 'Contact Us' button to '/contact'.`
    *   **Code**:
```diff
--- a/src/components/Navbar.tsx
+++ b/src/components/Navbar.tsx
@@ -7,7 +7,7 @@
 import { Menu, X } from "lucide-react";
 import { cn } from "@/lib/utils";
 
-const Navbar = () => {
-  const navItems = ["Features", "Pricing", "Testimonials", "Products", "FAQ"];
+const Navbar = () => {
+  const navItems = ["Features", "Pricing", "Testimonials", "Products", "FAQ", "Contact"];
 
   return (
     <header className="fixed top-0 left-0 right-0 z-50">
@@ -46,7 +46,7 @@
             {navItems.map((item) => (
               <a
                 key={item}
-                href="#"
+                href={item === "Contact" ? "/contact" : `#${item.toLowerCase()}`}
                 className={cn(
                   "relative text-zinc-600 dark:text-zinc-400 py-3 px-6 rounded-lg inline-block tra
 nsition-all duration-300 ease-in-out transform hover:scale-105 hover:-translate-y-1",
@@ -63,7 +63,7 @@
             <Button
               className="cursor-pointer w-full h-12 font-handwritten text-lg relative border-2 bor
 der-zinc-900 dark:border-white transition-all duration-300 ease-in-out shadow-[4px_4px_0px_0px] sha
 dow-zinc-900 dark:shadow-white hover:shadow-[6px_6px_0px_0px] hover:-translate-x-[2px] hover:-trans
-late-y-[2px] hover:scale-105 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white hover:bg-whi
te dark:hover:bg-zinc-700 active:bg-zinc-50 dark:active:bg-zinc-800"
             >
-              Contact Us
+              <a href="/contact">Contact Us</a>
             </Button>
           </div>
 
@@ -101,7 +101,7 @@
                   {navItems.map((item) => (
                     <a
                       key={item}
-                      href="#"
+                      href={item === "Contact" ? "/contact" : `#${item.toLowerCase()}`}
                       className={cn(
                         "relative text-zinc-900 dark:text-white py-3 px-6 rounded-lg inline-block 
 transition-all duration-300 ease-in-out transform hover:scale-105 hover:-translate-y-1",
@@ -115,7 +115,7 @@
                     <Button
                       className="cursor-pointer w-full h-12 font-handwritten text-lg relative bord
 er-2 border-zinc-900 dark:border-white transition-all duration-300 ease-in-out shadow-[4px_4px_0px_
 0px] shadow-zinc-900 dark:shadow-white hover:shadow-[6px_6px_0px_0px] hover:-translate-x-[2px] hove
r:-translate-y-[2px] hover:scale-105 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white hove
r:bg-white dark:hover:bg-zinc-700 active:bg-zinc-50 dark:active:bg-zinc-800"
                     >
-                      Contact Us
+                      <a href="/contact">Contact Us</a>
                     </Button>
                   </div>
                 </div>
```

4.  **Modified `src/components/ui/input.tsx`**:
    *   **Prompt:** `Update the existing src/components/ui/input.tsx with the provided shadcn/input code.`
    *   **Code**:
```diff
--- a/src/components/ui/input.tsx
+++ b/src/components/ui/input.tsx
@@ -2,20 +2,24 @@
 
 import { cn } from "@/lib/utils"
 
-function Input({ className, type, ...props }: React.ComponentProps<"input">) {
-  return (
-    <input
-      type={type}
-      data-slot="input"
-      className={cn(
-        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:tex
 t-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transpar
 ent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file: h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none di
sabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
-        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
-        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:borde
r-destructive",
-        className
-      )}
-      {...props}
-    />
-  )
-}
+export interface InputProps
+  extends React.InputHTMLAttributes<HTMLInputElement> {}
 
-export { Input }
+const Input = React.forwardRef<HTMLInputElement, InputProps>(
+  ({ className, type, ...props }, ref) => {
+    return (
+      <input
+        type={type}
+        className={cn(
+          "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-of
fset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foregroun
d placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:r
ing-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
+          className
+        )}
+        ref={ref}
+        {...props}
+      />
+    )
+  }
+)
+Input.displayName = "Input"
+
+export { Input }
```

5.  **Created `src/app/contact/page.tsx`**:
    *   **Prompt:** `Create the new Contact Us page (src/app/contact/page.tsx).`
    *   **Code**:
```typescript
import Navbar from "@/components/Navbar";
import { WebGLShader } from "@/components/ui/web-gl-shader";
import DemoContactSection from "@/components/DemoContactSection";

export default function ContactPage() {
  return (
    <main className="relative">
      <WebGLShader />
      <div className="relative z-10">
        <Navbar />
        <DemoContactSection />
      </div>
    </main>
  );
}
```

6.  **Created `src/components/DemoContactSection.tsx`**:
    *   **Prompt:** `Copy demo.tsx to src/components/DemoContactSection.tsx` and `Update src/components/DemoContactSection.tsx`
    *   **Code**:
```typescript
import React from 'react';
import { ContactSection } from '@/components/ui/contact';
import { Linkedin, Twitter, Facebook } from 'lucide-react'; // Import lucide-react icons

/**
 * Demo component to showcase the ContactSection.
 * This demonstrates how to use the ContactSection component with various props.
 */
const DemoContactSection: React.FC = () => {
  const customSocialLinks = [
    { id: '1', name: 'Facebook', icon: <Facebook className="h-4 w-4" />, href: 'https://facebook.com/yourprofile' },
    { id: '2', name: 'Twitter', icon: <Twitter className="h-4 w-4" />, href: 'https://twitter.com/yourprofile' },
    { id: '3', name: 'LinkedIn', icon: <Linkedin className="h-4 w-4" />, href: 'https://linkedin.com/yourprofile' },
  ];

  const handleFormSubmit = (data: any) => {
    alert("Demo form submitted! Check console for data.");
    console.log("Demo form data:", data);
    // In a real application, you'd send this data to an API
  };

  return (
    <div className="min-h-screen"> {/* Removed background styling */}
      {/*
        The ContactSection component is highly customizable via props.
        Here we demonstrate overriding some default values and providing
        a custom submission handler.
      */}
      <ContactSection
        title="Let's build something amazing together!"
        mainMessage="Reach out to us today! ✨"
        contactEmail="info@yourcompany.com"
        socialLinks={customSocialLinks}
        onSubmit={handleFormSubmit}
        // backgroundImageSrc is removed as background is handled by WebGLShader
      />
    </div>
  );
};

export default DemoContactSection;
```

7.  **Created `src/components/ui/checkbox.tsx`**:
    *   **Prompt:** `Copy the provided shadcn dependency files to src/components/ui.`
    *   **Code**:
```typescript
"use client"

import * as React from "react"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>
>(({ className, ...props }, ref) => (
  <CheckboxPrimitive.Root
    ref={ref}
    className={cn(
      "peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",
      className,
    )}
    {...props}
  >
    <CheckboxPrimitive.Indicator
      className={cn("flex items-center justify-center text-current")}
    >
      <Check className="h-4 w-4" />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
))
Checkbox.displayName = "Checkbox"

export { Checkbox }
```

8.  **Created `src/components/ui/contact.tsx`**:
    *   **Prompt:** `Copy contact.tsx to src/components/ui/contact.tsx` and `Update src/components/ui/contact.tsx`
    *   **Code**:
```typescript
"use client"

import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Linkedin, Twitter, Instagram } from 'lucide-react'; // Import lucide-react icons

interface ContactSectionProps {
  /**
   * The title for the contact section.
   */
  title?: string;
  /**
   * The subtitle or main message for the introductory part.
   */
  mainMessage?: string;
  /**
   * The contact email to display.
   */
  contactEmail?: string;
  /**
   * Array of social media links. Each object should have an 'id', 'name', 'icon' (ReactNode), and 'href'.
   */
  socialLinks?: Array<{ id: string; name: string; icon: React.ReactNode; href: string }>;
  /**
   * Callback function when the form is submitted.
   * @param data The form data.
   */
  onSubmit?: (data: any) => void;
}

const defaultSocialLinks = [
  { id: '1', name: 'X', icon: <Twitter className="h-4 w-4" />, href: '#x' },
  { id: '2', name: 'Instagram', icon: <Instagram className="h-4 w-4" />, href: '#instagram' },
  { id: '3', name: 'LinkedIn', icon: <Linkedin className="h-4 w-4" />, href: '#linkedin' },
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  title = "We can turn your dream project into reality",
  mainMessage = "Let's talk! 👋",
  contactEmail = "hello@pixelperfect.com",
  socialLinks = defaultSocialLinks,
  onSubmit,
}) => {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    message: '',
    projectType: [],
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (type: string, checked: boolean) => {
    setFormData((prev) => {
      const currentTypes = prev.projectType;
      if (checked) {
        return { ...prev, projectType: [...currentTypes, type] };
      } else {
        return { ...prev, projectType: currentTypes.filter((t) => t !== type) };
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(formData);
    console.log("Form submitted:", formData);
    // You might want to add a success message or clear the form here
  };

  const projectTypeOptions = [
    'Website', 'Mobile App', 'Web App', 'E-Commerce',
    'Brand Identity', '3D & Animation', 'Social Media Marketing',
    'Brand Strategy & Consulting', 'Other'
  ];

  return (
    <section className="relative min-h-screen w-screen overflow-hidden bg-transparent"> {/* Changed bg-background to bg-transparent */}
      {/* Main Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-between w-full h-full p-4 md:p-8 lg:p-12">
        {/* Main Section - Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-7xl p-4 md:p-8 rounded-xl flex-grow">
          {/* Left Side: Title */}
          <div className="flex flex-col justify-end p-4 lg:p-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight drop-shadow-lg max-w-lg">
              {title}
            </h1>
          </div>

          {/* Right Side: Contact Form */}
          <div className="bg-background/90 p-6 md:p-8 rounded-lg shadow-xl border border-border">
            <h2 className="text-2xl font-bold text-white mb-6">{mainMessage}</h2>

            {/* Email & Socials */}
            <div className="mb-6">
              <p className="text-white mb-2">Mail us at</p>
              <a href={`mailto:${contactEmail}`} className="text-white hover:underline font-medium">
                {contactEmail}
              </a>
              <div className="flex items-center space-x-3 mt-4">
                <span className="text-white">OR</span>
                {socialLinks.map((link) => (
                  <Button key={link.id} variant="outline" size="icon" asChild>
                    <a href={link.href} aria-label={link.name}>
                      {link.icon} {/* Use the lucide-react icon */}
                    </a>
                  </Button>
                ))}
              </div>
            </div>

            <hr className="my-6 border-border" />

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <p className="text-white">Leave us a brief message</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-white">Your name</Label>
                  <Input id="name" name="name" placeholder="Your name" value={formData.name} onChange={handleChange} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-white">Email</Label>
                  <Input id="email" name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-white">Briefly describe your project idea...</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Briefly describe your project idea..."
                  className="min-h-[80px]"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-4">
                <p className="text-white">I'm looking for...</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {projectTypeOptions.map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <Checkbox
                        id={option.replace(/\s/g, '-').toLowerCase()}
                        checked={formData.projectType.includes(option)}
                        onCheckedChange={(checked) => handleCheckboxChange(option, checked as boolean)}
                      />
                      <Label htmlFor={option.replace(/\s/g, '-').toLowerCase()} className="text-sm font-normal text-white">
                        {option}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <Button type="submit" className="w-full">
                Send a message
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* CSS for bubble animation */}
      <style jsx global>{`
        @keyframes bubble {
          0% {
            transform: translateY(0) translateX(0) scale(0.5);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) translateX(calc(var(--rand-x-offset) * 10vw)) scale(1.2);
            opacity: 0;
          }
        }
        .animate-bubble {
          animation: bubble var(--animation-duration, 15s) ease-in-out infinite;
          animation-fill-mode: forwards;
          --rand-x-offset: ${Math.random() > 0.5 ? 1 : -1};
        }
      `}</style>
    </section>
  );
};
```