"use client"

import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Linkedin, Twitter, Instagram } from 'lucide-react';
import { SectionTitle } from "@/components/ui/section-title";
import Image from 'next/image';
import { cn } from "@/lib/utils";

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
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    message: '',
    projectType: [] as string[],
  });
  const [isSubmitted, setIsSubmitted] = React.useState(false);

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
    
    // Construct mailto link
    const subject = encodeURIComponent(`Contact Form Submission from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Looking for: ${formData.projectType.join(", ") || "N/A"}\n\n` +
      `Message:\n${formData.message}`
    );
    
    // Redirect to mailto
    window.location.href = `mailto:cheran6272cherry@gmail.com?subject=${subject}&body=${body}`;
    setIsSubmitted(true);
  };

  const projectTypeOptions = [
    'Website', 'Mobile App', 'Web App', 'E-Commerce',
    'Brand Identity', '3D & Animation', 'Social Media Marketing',
    'Brand Strategy & Consulting', 'Other'
  ];

  return (
    <section className="relative min-h-screen w-screen overflow-hidden bg-transparent">
      {/* Main Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-between w-full h-full p-4 md:p-8 lg:p-12">
        {/* Main Section - Grid Layout */}
        <SectionTitle
          tag="Got a project in mind?"
          title="Let us Talk"
          description="It dosent cost you a penny! We'd love to chit-chat about your ideas."
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-7xl p-4 md:p-8 rounded-xl flex-grow">
          {/* Left Side: Contact Form */}
          <div className="bg-white dark:bg-zinc-900 p-6 md:p-8 rounded-lg border-2 border-zinc-900 dark:border-white shadow-[4px_4px_0px_0px] shadow-zinc-900 dark:shadow-white">
            {isSubmitted ? (
              <div className="py-12 text-center space-y-6 animate-fade-in-up">
                <p className="text-emerald-500 font-bold text-2xl">✓ Message Prepared!</p>
                <p className="text-zinc-900 dark:text-white text-lg">
                  We have prepared an email draft with your request details.
                </p>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                  If your mail application did not open automatically, please click the button below to complete sending your message.
                </p>
                <Button
                  onClick={() => {
                    const subject = encodeURIComponent(`Contact Form Submission from ${formData.name}`);
                    const body = encodeURIComponent(
                      `Name: ${formData.name}\n` +
                      `Email: ${formData.email}\n` +
                      `Looking for: ${formData.projectType.join(", ") || "N/A"}\n\n` +
                      `Message:\n${formData.message}`
                    );
                    window.location.href = `mailto:cheran6272cherry@gmail.com?subject=${subject}&body=${body}`;
                  }}
                  className={cn(
                    "mx-auto h-12 font-handwritten text-lg relative",
                    "border-2 border-zinc-900 dark:border-white",
                    "shadow-[4px_4px_0px_0px] shadow-zinc-900 dark:shadow-white",
                    "bg-amber-400 text-zinc-900 hover:bg-amber-300"
                  )}
                >
                  Open Mail Client
                </Button>
              </div>
            ) : (
              <>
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

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                  <p className="text-zinc-900 dark:text-white">Leave us a brief message and we&apos;ll get back to you ASAP!</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-zinc-900 dark:text-white">Your name</Label>
                      <Input id="name" name="name" placeholder="Your name" value={formData.name} onChange={handleChange} required className="border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-zinc-900 dark:text-white">Email</Label>
                      <Input id="email" name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required className="border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-zinc-900 dark:text-white">Briefly describe your project idea...</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Briefly describe your project idea..."
                      className="min-h-[80px] border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="space-y-4">
                    <p className="text-zinc-900 dark:text-white">I&apos;m looking for...</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {projectTypeOptions.map((option) => (
                        <div key={option} className="flex items-center space-x-2">
                          <Checkbox
                            className="border-zinc-300 dark:border-zinc-700"
                            id={option.replace(/\s/g, '-').toLowerCase()}
                            checked={formData.projectType.includes(option)}
                            onCheckedChange={(checked) => handleCheckboxChange(option, checked as boolean)}
                          />
                          <Label htmlFor={option.replace(/\s/g, '-').toLowerCase()} className="text-sm font-normal text-zinc-900 dark:text-white">
                            {option}
                          </Label>
                        </div>
                      ))}
                    </div>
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
              </>
            )}
          </div>

          {/* Right Side: GIF and Title */}
          <div className="flex flex-col justify-end p-4 lg:p-8 space-y-6">
            {/* GIF */}
            <div className="w-full rounded-lg overflow-hiddenshadow-[4px_4px_0px_0px]">
              <Image
                src={gifSrc}
                alt="Animation"
                className="w-full h-auto"
                width={0}
                height={0}
                unoptimized
              />
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight drop-shadow-lg max-w-lg text-right">
              {title}
            </h1>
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
            transform: translateY(-100vh) translateX(calc(var(--animation-x-offset) * 10vw)) scale(1.2);
            opacity: 0;
          }
        }
        .animate-bubble {
          animation: bubble var(--animation-duration, 15s) ease-in-out infinite;
          animation-fill-mode: forwards;
          --animation-x-offset: 1; /* Static value to prevent hydration mismatch */
        }
      `}</style>
    </section>
  );
};
