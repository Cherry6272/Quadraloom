"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Quote } from "lucide-react";

interface DirectorMessage {
  name: string;
  role: string;
  message: string;
  featured?: boolean;
}

const directors: DirectorMessage[] = [
  {
    name: "Cheran",
    role: "CEO",
    message: "At QuadraLoom, we look at code not just as a set of instructions, but as the warp and weft of digital human interaction. We don't build software to fill a catalog; we weave ecosystems that bridge gaps, simplify operations, and connect lives. Our goal is to craft tools that feel less like technology and more like a natural extension of your daily workflow.",
    featured: true,
  },
  {
    name: "Shyam Rithul",
    role: "CFO",
    message: "Technology succeeds when it becomes invisible. We build interfaces and systems that users don't have to learn—they just inhabit them naturally. Design is the bridge between human intent and software utility.",
  },
  {
    name: "Vishnu",
    role: "COO",
    message: "Underneath every beautiful interface is the engineering infrastructure. We build for resilience, scale, and high-performance, ensuring that our systems stand up to the most demanding operational challenges.",
  },
  {
    name: "Saneep",
    role: "CTO",
    message: "Our focus is always on translating complex technical capability into operational ease. We align business goals with engineering execution to ship products that deliver real value.",
  },
];

export default function DirectorsSection() {
  return (
    <section className="py-24 px-6 bg-transparent">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center md:text-left">
          <p className="text-amber-500 font-bold uppercase tracking-wider text-xs sm:text-sm">Leaders & Thinkers</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mt-2 tracking-tight">
            From the Directors
          </h2>
        </div>

        {/* Directors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {directors.map((director, index) => {
            if (director.featured) {
              return (
                <div
                  key={director.name}
                  className={cn(
                    "md:col-span-3 bg-zinc-900 border-2 border-amber-400 rounded-3xl p-8 relative flex flex-col md:flex-row gap-8 items-start justify-between overflow-hidden shadow-[8px_8px_0px_0px] shadow-amber-400/30"
                  )}
                >
                  <div className="absolute top-0 right-0 p-8 text-amber-400/10 pointer-events-none select-none">
                    <Quote className="w-48 h-48 -rotate-12" />
                  </div>
                  <div className="flex-1 space-y-4 relative z-10">
                    <span className="inline-block px-3 py-1 bg-amber-400 text-zinc-950 font-bold text-[10px] rounded-full uppercase tracking-widest border border-zinc-950">
                      Featured Vision
                    </span>
                    <p className="text-white text-lg md:text-xl leading-relaxed italic font-light">
                      &ldquo;{director.message}&rdquo;
                    </p>
                    <div className="pt-4 border-t border-zinc-800">
                      <h4 className="text-xl font-bold text-white">{director.name}</h4>
                      <p className="text-amber-400 text-sm font-semibold">{director.role}</p>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={director.name}
                className={cn(
                  "bg-zinc-900/50 border-2 border-zinc-800 hover:border-zinc-700 rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 shadow-[4px_4px_0px_0px] shadow-zinc-950"
                )}
              >
                <div className="space-y-4">
                  <div className="text-zinc-500">
                    <Quote className="w-8 h-8 text-zinc-700" />
                  </div>
                  <p className="text-zinc-300 text-sm leading-relaxed italic">
                    &ldquo;{director.message}&rdquo;
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-zinc-800/80">
                  <h4 className="text-lg font-bold text-white">{director.name}</h4>
                  <p className="text-zinc-400 text-xs">{director.role}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
