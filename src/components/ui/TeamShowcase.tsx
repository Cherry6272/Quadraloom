
"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils"; // Assuming you have a utility for class names
import { Button } from "@/components/ui/button"; // Assuming a shadcn button component
import Image from "next/image";

// TypeScript interface for each team member
interface TeamMember {
  name: string;
  role: string;
  imageSrc: string;
  themeColor: string; // e.g., 'bg-[#F9D4D5]'
}

// Props for the main component
interface TeamShowcaseProps {
  title?: string;
  description?: string;
  buttonText?: string;
  members: TeamMember[];
  className?: string;
}

const TeamShowcase = React.forwardRef<HTMLDivElement, TeamShowcaseProps>(
  (
    {
      title = "MEET OUR FOUNDERS",
      description = "Meet the visionary minds behind our platform. Our founders bring a wealth of experience in technology, design, and business, united by a passion for creating solutions that empower our users.",
      buttonText,
      members,
      className,
      ...props
    },
    ref
  ) => {
    // Animation variants for the container to stagger children
    const containerVariants = {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.2,
        },
      },
    };

    // Animation variants for each card
    const cardVariants = {
      hidden: { y: 20, opacity: 0 },
      visible: {
        y: 0,
        opacity: 1,
        transition: {
          type: "spring" as const,
          stiffness: 100,
          damping: 10,
        },
      },
    };

    return (
      <section
        ref={ref}
        className={cn("w-full bg-background text-foreground py-16 px-4 md:px-8 overflow-hidden", className)}
        {...props}
      >
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          {/* Header Section */}
          <div className="max-w-xl mb-12">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 text-white">
              {title}
            </h2>
            <p className="text-white/80 mb-8">{description}</p>
            {buttonText && <Button size="lg">{buttonText}</Button>}
          </div>

          {/* Members Showcase Section */}
          <motion.div
            className="w-full flex flex-wrap justify-center items-end gap-6 px-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <AnimatePresence>
              {members.map((member, index) => (
                <motion.div
                  key={member.name}
                  className="group w-full max-w-[200px] md:max-w-[250px]"
                  variants={cardVariants}
                  whileHover={{ y: -10, scale: 1.05, zIndex: 40 }}
                  style={{ zIndex: members.length - index }}
                >
                  <div
                    className={cn(
                      "relative pt-4 pb-2 px-4 rounded-xl h-[180px] md:h-[210px] flex flex-col items-center justify-between text-center overflow-hidden border-2 border-zinc-900 dark:border-white shadow-[4px_4px_0px_0px] shadow-zinc-900 dark:shadow-white",
                      member.themeColor
                    )}
                  >
                    <div className="relative z-10 text-white drop-shadow-sm">
                      <h3 className="font-bold text-sm md:text-base tracking-wide">{member.name}</h3>
                      {member.role && <p className="text-xs md:text-sm font-medium opacity-95 mt-0.5">{member.role}</p>}
                    </div>
                    <Image
                      src={member.imageSrc}
                      alt={member.name}
                      width={250}
                      height={250}
                      className="absolute bottom-0 left-0 w-full h-[72%] object-contain object-bottom grayscale group-hover:grayscale-0 transition-all duration-300 ease-in-out"
                    />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    );
  }
);

TeamShowcase.displayName = "TeamShowcase";

export { TeamShowcase };
export type { TeamMember, TeamShowcaseProps };
