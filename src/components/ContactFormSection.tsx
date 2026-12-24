"use client"
import React from 'react';
import { ContactSection } from '@/components/ui/ContactSection';
import { Linkedin, Twitter, Facebook } from 'lucide-react'; // Import lucide-react icons

/**
 * Demo component to showcase the ContactSection.
 * This demonstrates how to use the ContactSection component with various props.
 */
const ContactFormSection: React.FC = () => {
  const customSocialLinks = [
    { id: '1', name: 'Facebook', icon: <Facebook className="h-4 w-4" />, href: 'https://facebook.com/yourprofile' },
    { id: '2', name: 'Twitter', icon: <Twitter className="h-4 w-4" />, href: 'https://twitter.com/yourprofile' },
    { id: '3', name: 'LinkedIn', icon: <Linkedin className="h-4 w-4" />, href: 'https://linkedin.com/yourprofile' },
  ];

  interface FormData {
    name: string;
    email: string;
    message: string;
    projectType: string[];
  }

  const handleFormSubmit = (data: FormData) => {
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
        contactEmail="hello@quadraloom.com"
        socialLinks={customSocialLinks}
        onSubmit={handleFormSubmit}
        // backgroundImageSrc is removed as background is handled by WebGLShader
      />
    </div>
  );
};

export default ContactFormSection;