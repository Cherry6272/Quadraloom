"use client"

import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

import { Linkedin, Twitter, Instagram } from 'lucide-react';
import Image from "next/image";


interface FormData {
  name: string;
  email: string;
  message: string;
  projectType: string[];
}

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
   * Path to the GIF file in your assets folder.
   */
  gifSrc?: string;
  /**
   * Callback function when the form is submitted.
   * @param data The form data.
   */
  onSubmit?: (data: FormData) => void;
}

const defaultSocialLinks = [
  { id: '1', name: 'X', icon: <Twitter className="h-4 w-4 text-foreground" />, href: '#x' },
  { id: '2', name: 'Instagram', icon: <Instagram className="h-4 w-4 text-foreground" />, href: '#instagram' },
  { id: '3', name: 'LinkedIn', icon: <Linkedin className="h-4 w-4 text-foreground" />, href: '#linkedin' },
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  title = "We can turn your dream project into reality",
  mainMessage = "Let's talk! 👋",
  contactEmail = "hello@quadraloom.com",
  socialLinks = defaultSocialLinks,
  gifSrc = "/lumi.gif",
  onSubmit,
}) => {
  const [formData, setFormData] = React.useState<FormData>({
    name: '',
    email: '',
    message: '',
    projectType: [],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(formData);
    console.log("Form submitted:", formData);
  };

  React.useEffect(() => {
    const styleElement = document.createElement('style');
    styleElement.setAttribute('jsx', 'true');
    styleElement.setAttribute('global', 'true');
    styleElement.textContent = `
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
    `;
    document.head.appendChild(styleElement);

    return () => {
      document.head.removeChild(styleElement);
    };
  }, []);

  return (
    <section className="relative min-h-screen w-screen overflow-hidden bg-transparent">
      {/* Main Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-between w-full h-full p-4 md:p-8 lg:p-12">
        {/* Main Section - Grid Layout */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-7xl p-4 md:p-8 rounded-xl flex-grow">
          {/* Left Side: Contact Form */}
          <form onSubmit={handleSubmit} className="bg-white dark:bg-zinc-900 p-6 md:p-8 rounded-lg border-2 border-zinc-900 dark:border-white shadow-[4px_4px_0px_0px] shadow-zinc-900 dark:shadow-white space-y-6">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                placeholder="Your name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="mt-2"
              />
            </div>
            <div>
              <Label>Project Type</Label>
              <div className="grid grid-cols-2 gap-4 mt-2">
                {["Web Development", "Mobile App", "UI/UX Design", "Consulting"].map((type) => (
                  <div key={type} className="flex items-center space-x-2">
                    <Checkbox
                      id={type}
                      checked={formData.projectType.includes(type)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setFormData({ ...formData, projectType: [...formData.projectType, type] });
                        } else {
                          setFormData({ ...formData, projectType: formData.projectType.filter((t) => t !== type) });
                        }
                      }}
                    />
                    <Label htmlFor={type} className="font-normal cursor-pointer">{type}</Label>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                placeholder="Tell us about your project..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="mt-2"
              />
            </div>
            <Button
              type="submit"
              className={cn(
                "w-full h-12 font-handwritten text-lg relative",
                "border-2 border-zinc-900 dark:border-white",
                "shadow-[4px_4px_0px_0px] shadow-zinc-900 dark:shadow-white",
                "hover:shadow-[6px_6px_0px_0px]",
                "hover:-translate-x-[2px] hover:-translate-y-[2px]",
                "bg-amber-400 text-zinc-900",
                "hover:bg-amber-300",
                "active:bg-amber-400",
                "dark:hover:bg-amber-300",
                "dark:active:bg-amber-400"
              )}
            >
              Send a message
            </Button>
          </form>

          {/* Right Side: Info */}
          <div className="bg-white dark:bg-zinc-900 p-6 md:p-8 rounded-lg border-2 border-zinc-900 dark:border-white shadow-[4px_4px_0px_0px] shadow-zinc-900 dark:shadow-white">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">{mainMessage}</h2>

            {/* Email & Socials */}
            <div className="mb-6">
              <p className="text-zinc-900 dark:text-white mb-2">Mail us at</p>
              <a href={`mailto:${contactEmail}`} className="text-zinc-900 dark:text-white hover:underline font-medium">
                {contactEmail}
              </a>
              <div className="flex items-center space-x-3 mt-4">
                <span className="text-zinc-900 dark:text-white">OR</span>
                {socialLinks.map((link) => (
                  <Button key={link.id} variant="outline" size="icon" asChild>
                    <a href={link.href} aria-label={link.name}>
                      {link.icon}
                    </a>
                  </Button>
                ))}
              </div>
            </div>

            <hr className="my-6 border-border" />
            {/* GIF */}
            <div className="w-full rounded-lg overflow-hiddenshadow-[4px_4px_0px_0px]">
              <Image
                src={gifSrc}
                alt="Animation"
                width={500}
                height={500}
                className="w-full h-auto"
              />
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight drop-shadow-lg max-w-lg text-right">
              {title}
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
};