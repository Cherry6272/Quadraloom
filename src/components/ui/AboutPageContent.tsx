"use client";
import { TimelineContent } from "@/components/ui/timeline-animation";
import { Zap } from "lucide-react";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function AboutPageContent() {
  const heroRef = useRef<HTMLDivElement>(null);

  return (
    <section id="story-content" className="py-16 md:py-24 px-4">
      <div className="max-w-6xl mx-auto" ref={heroRef}>
        <div className="flex flex-col lg:flex-row items-start gap-8">
          {/* Right side - Content */}
          <div className="flex-1">
            <TimelineContent
              as="h1"
              className="sm:text-4xl text-2xl md:text-5xl !leading-[110%] font-semibold text-white mb-8"
            >
              We are {" "}
              <TimelineContent
                as="span"
                className="text-blue-600 border-2 border-blue-500 inline-block xl:h-16  border-dotted px-2 rounded-md"
              >
                rethinking
              </TimelineContent>{" "}
              digital solutions to be more reliable and effortlessly user-first. Every step, We {" "}
              <TimelineContent
                as="span"
                className="text-orange-600 border-2 border-orange-500 inline-block xl:h-16 border-dotted px-2 rounded-md"
              >
                challenge
              </TimelineContent>{" "}
              the standard to create systems that simply {" "}
              <TimelineContent
                as="span"
                className="text-green-600 border-2 border-green-500 inline-block xl:h-16 border-dotted px-2 rounded-md"
              >
                work for you.
              </TimelineContent>
            </TimelineContent>

            <div className="mt-12 flex gap-2 justify-between">
              <TimelineContent
                as="div"
                className="mb-4 sm:text-xl text-xs"
              >
                <div className=" text-white font-semibold uppercase">
                  QuadraLoom
                </div>
                <div className=" font-medium text-yellow-500 mb-1 capitalize">
                  Looming a better digital experience
                </div>
              </TimelineContent>

              <Link href="/contact">
                <TimelineContent
                  as={Button}
                  className={cn(
                    "h-12 font-handwritten text-lg relative",
                    "border-2 border-zinc-900 dark:border-white",
                    "transition-all duration-300",
                    "shadow-[4px_4px_0px_0px] shadow-zinc-900 dark:shadow-white",
                    "hover:shadow-[6px_6px_0px_0px]",
                    "hover:translate-x-[-2px] hover:translate-y-[-2px]",
                    "bg-amber-400 text-zinc-900",
                    "hover:bg-amber-300",
                    "active:bg-amber-400",
                    "dark:hover:bg-amber-300",
                    "dark:active:bg-amber-400"
                  )}
                >
                  <Zap fill="black" size={16} className="mr-2" />
                  Let&apos;s Talk
                </TimelineContent>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}