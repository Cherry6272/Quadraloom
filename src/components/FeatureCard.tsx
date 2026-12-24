'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  imageSrc: string; // New prop for image source
}

const FeatureCard = ({ icon, title, description, imageSrc }: FeatureCardProps) => {
  return (
    <div
      className={cn(
        "relative group",
        "transition-all duration-300",
        "rotate-[-1deg]" // Applying a fixed rotation for now
      )}
    >
      <div
        className={cn(
          "absolute inset-0 bg-white dark:bg-zinc-900",
          "border-2 border-zinc-900 dark:border-white",
          "rounded-lg shadow-[4px_4px_0px_0px] shadow-zinc-900 dark:shadow-white",
          "transition-all duration-300",
          "group-hover:shadow-[8px_8px_0px_0px]",
          "group-hover:translate-x-[-4px]",
          "group-hover:translate-y-[-4px]"
        )}
      />

      <div className="relative p-6">
        {/* Image above the title */}
        <Image src={imageSrc} alt={title} width={64} height={64} className="mb-4 rounded-lg" />
        <div className="flex items-center justify-center h-12 w-12 bg-blue-to-purple rounded-lg mb-4">
          {icon}
        </div>
        <h3 className="text-xl font-bold mb-2 text-zinc-900 dark:text-white">{title}</h3>
        <p className="text-zinc-600 dark:text-zinc-400">{description}</p>
      </div>
    </div>
  );
};

export default FeatureCard;