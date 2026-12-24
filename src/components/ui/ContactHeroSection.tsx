"use client";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@radix-ui/react-tooltip";
import { ArrowDown, ArrowUp } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

export default function ContactHeroSection() {
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);

  interface StatItem {
    percentage: string;
    logo: string;
    label: string;
    isIncrease: boolean;
  }

  const stats: StatItem[] = [
    {
      percentage: "80%",
      label: "manual payment tasks",
      isIncrease: false,
      logo: "/assets/logo 1.png",
    },
    {
      percentage: "30%",
      label: "international fees",
      isIncrease: false,
      logo: "/assets/logo 2.jpg",
    },
    {
      percentage: "25%",
      label: "payment reconciliation",
      isIncrease: false,
      logo: "/assets/logo 3.png",
    },
    {
      percentage: "$100K",
      label: "saved per year",
      isIncrease: true,
      logo: "/assets/logo 4.png",
    },
  ];

  return (
    <div className="min-h-screen w-full grid place-content-center py-16 px-4 md:px-8 lg:px-16 relative">
      <div className="max-w-6xl mx-auto w-full p-6">
        {/* Community Badge */}
        <div className="flex justify-center mb-8">
          <div className="bg-[#f1efec] text-black px-4 py-1 rounded-full text-xs uppercase tracking-wider font-medium">
            Talk to Us
          </div>
        </div>

        {/* Main Heading with Images */}
        <div className="min-h-[200px]">
          <div className="text-center max-w-screen-xl mx-auto relative text-white">
            <h1 className="text-2xl md:text-3xl lg:text-5xl font-semibold leading-tight">
              From idea <br className="sm:hidden" />
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="inline-block mx-2 align-middle">
                      <div
                        className="relative overflow-hidden sm:w-16 w-12 h-12 transition-all duration-300 rounded-full border-2 border-white"
                        onMouseEnter={() => setHoveredImage("image1")}
                        onMouseLeave={() => setHoveredImage(null)}
                        style={{
                          width: hoveredImage === "image1" ? "9rem" : "3rem",
                        }}
                      >
                        <Image
                          src="/assets/client-1.jpg"
                          alt="Client Image"
                          width={150}
                          height={150}
                          className="object-cover w-full h-full"
                          style={{ objectPosition: "center" }}
                        />
                      </div>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent
                    side="bottom"
                    className="max-w-xs bg-white text-black p-4 rounded-lg shadow-lg border-none z-10"
                  >
                    <p className="mb-2 text-sm">
                      &quot;It&apos;s great to have a good sense of where my money is
                      going and be able to adjust as necessary. I love the
                      transparency.&quot;
                    </p>
                    <p className="font-medium text-sm">John Doe</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              to impact <br />
              we streamline
            </h1>

            <h1 className="text-2xl md:text-3xl lg:text-5xl font-bold leading-tight">
              product
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="inline-block mx-2 align-middle">
                      <div
                        className="relative overflow-hidden sm:w-16 w-14 h-14 transition-all duration-300 rounded-full border-2 border-white"
                        onMouseEnter={() => setHoveredImage("image2")}
                        onMouseLeave={() => setHoveredImage(null)}
                        style={{
                          width: hoveredImage === "image2" ? "9rem" : "3.5rem",
                        }}
                      >
                        <Image
                          src="/assets/client-2.jpg"
                          alt="Client Image"
                          width={150}
                          height={150}
                          className="object-cover w-full h-full"
                          style={{ objectPosition: "center" }}
                        />
                      </div>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent
                    side="bottom"
                    className="max-w-xs bg-white text-black p-4 rounded-lg shadow-lg border-none"
                  >
                    <p className="mb-2 text-sm">
                      &quot;It&apos;s great to have a good sense of where my money is
                      going and be able to adjust as necessary. I love the
                      transparency.&quot;
                    </p>
                    <p className="font-medium text-sm">John Doe</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              deployment for
            </h1>
            <h1 className="text-2xl md:text-3xl lg:text-5xl font-bold text-white leading-tight">
              modern teams.
            </h1>
          </div>
        </div>

        {/* Clients Section */}
        <div className="sm:flex grid grid-cols-2 gap-8 bg-white dark:bg-zinc-900 mt-8 w-full mx-auto px-8 py-6 border-2 border-zinc-900 dark:border-white rounded-md shadow-[4px_4px_0px_0px] shadow-zinc-900 dark:shadow-white">
          {stats.map((stat, index) => {
            return (
              <div
                key={stat.label}
                className="flex-1 relative group overflow-hidden h-16"
              >
                {index !== 0 && (
                  <div className="hidden sm:block w-0.5 h-10 border-r border-dashed border-black dark:border-white absolute left-0 top-1/2 -translate-y-1/2 z-10" />
                )}

                {/* Sliding Wrapper */}
                <div className="w-full transition-transform duration-500 ease-in-out group-hover:-translate-y-1/2">
                  {/* Front Face: Logo / Image */}
                  <div className="h-16 w-full flex items-center justify-center">
                    <div className="relative w-12 h-12">
                      <Image
                        src={stat.logo}
                        alt={stat.label}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>

                  {/* Back Face: Stat Details */}
                  <div className="h-16 w-full flex flex-col items-center justify-center px-2">
                    <div className="flex items-center justify-center gap-1 w-full">
                      {stat.isIncrease ? (
                        <ArrowUp className="md:w-4 md:h-4 w-3 h-3 text-green-500" />
                      ) : (
                        <ArrowDown className="md:w-4 md:h-4 w-3 h-3 text-gray-800 dark:text-gray-200" />
                      )}
                      <span className="md:text-xl text-lg font-semibold text-zinc-900 dark:text-white text-center">
                        {stat.percentage}
                      </span>
                    </div>
                    <p className="text-zinc-900 dark:text-white text-[10px] text-center capitalize leading-tight w-full">
                      {stat.label}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}