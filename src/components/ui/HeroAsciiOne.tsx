'use client';


import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function HeroAsciiOne() {


  return (
    <main className="relative min-h-screen overflow-hidden"> {/* Removed bg-black */}
      {/* Background Animation */}
      <div className="absolute inset-0 w-1/2 h-full hidden lg:flex items-center justify-start pl-32">
        <Image src="/assets/contact-banner.png" alt="Sisyphus" width={500} height={500} className="w-auto h-auto max-w-full max-h-full transform scale-95" />
      </div>

      {/* Mobile stars background */}
      <div className="absolute inset-0 w-full h-full lg:hidden stars-bg"></div>

      {/* Corner Frame Accents */}
      <div className="absolute top-0 left-0 w-8 h-8 lg:w-12 lg:h-12 border-t-2 border-l-2 border-white/30 z-20"></div>
      <div className="absolute top-0 right-0 w-8 h-8 lg:w-12 lg:h-12 border-t-2 border-r-2 border-white/30 z-20"></div>
      <div className="absolute left-0 w-8 h-8 lg:w-12 lg:h-12 border-b-2 border-l-2 border-white/30 z-20" style={{ bottom: '5vh' }}></div>
      <div className="absolute right-0 w-8 h-8 lg:w-12 lg:h-12 border-b-2 border-r-2 border-white/30 z-20" style={{ bottom: '5vh' }}></div>

      {/* CTA Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-end pt-16 lg:pt-0" style={{ marginTop: '5vh' }}>
        <div className="w-full lg:w-1/2 px-6 lg:px-16 lg:pr-[10%]">
          <div className="bg-white dark:bg-zinc-900 p-10 md:p-12 rounded-lg border-2 border-zinc-900 dark:border-white shadow-[4px_4px_0px_0px] shadow-zinc-900 dark:shadow-white">
            <div className="max-w-xl relative lg:ml-auto">
              {/* Top decorative line */}
              <div className="flex items-center gap-2 mb-3 opacity-60">
                <div className="w-8 h-px bg-zinc-900 dark:bg-white"></div>
                <span className="text-zinc-900 dark:text-white text-[10px] font-mono tracking-wider">∞</span>
                <div className="flex-1 h-px bg-zinc-900 dark:bg-white"></div>
              </div>

              {/* Title with dithered accent */}
              <div className="relative">
                <div className="hidden lg:block absolute -right-3 top-0 bottom-0 w-1 dither-pattern opacity-40"></div>
                <h1 className="text-2xl lg:text-5xl font-bold text-zinc-900 dark:text-white mb-3 lg:mb-4 leading-tight font-mono tracking-wider whitespace-nowrap lg:-ml-[5%]" style={{ letterSpacing: '0.1em' }}>
                  ENDLESS PURSUIT
                </h1>
              </div>

              {/* Decorative dots pattern - desktop only */}
              <div className="hidden lg:flex gap-1 mb-3 opacity-40">
                {Array.from({ length: 40 }).map((_, i) => (
                  <div key={i} className="w-0.5 h-0.5 bg-zinc-900 dark:bg-white rounded-full"></div>
                ))}
              </div>

              {/* Description with subtle grid pattern */}
              <div className="relative">
                <p className="text-xs lg:text-base text-zinc-600 dark:text-zinc-400 mb-5 lg:mb-6 leading-relaxed font-mono opacity-80">
                  Like Sisyphus, we push forward — not despite the struggle, but because of it. Every iteration, every pixel, every line of code is our boulder. And every push makes us stronger.
                </p>
                
                {/* Technical corner accent - desktop only */}
                <div className="hidden lg:block absolute -left-4 top-1/2 w-3 h-3 border border-zinc-900 dark:border-white opacity-30" style={{ transform: 'translateY(-50%)' }}>
                  <div className="absolute top-1/2 left-1/2 w-1 h-1 bg-zinc-900 dark:bg-white" style={{ transform: 'translate(-50%, -50%)' }}></div>
                </div>
              </div>

              {/* Buttons with technical accents */}
              <div className="flex flex-col lg:flex-row gap-3 lg:gap-4">
                <Button className="font-mono text-xs lg:text-sm">
                  BEGIN THE CLIMB
                </Button>
                
                <Button className="font-mono text-xs lg:text-sm">
                  EMBRACE THE JOURNEY
                </Button>
              </div>

              {/* Bottom technical notation - desktop only */}
              <div className="hidden lg:flex items-center gap-2 mt-6 opacity-40">
                <span className="text-zinc-900 dark:text-white text-[9px] font-mono">∞</span>
                <div className="flex-1 h-px bg-zinc-900 dark:bg-white"></div>
                <span className="text-zinc-900 dark:text-white text-[9px] font-mono">QUARDA.LOOM</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .dither-pattern {
          background-image: 
            repeating-linear-gradient(0deg, transparent 0px, transparent 1px, white 1px, white 2px),
            repeating-linear-gradient(90deg, transparent 0px, transparent 1px, white 1px, white 2px);
          background-size: 3px 3px;
        }
        
        .stars-bg {
          background-image: 
            radial-gradient(1px 1px at 20% 30%, white, transparent),
            radial-gradient(1px 1px at 60% 70%, white, transparent),
            radial-gradient(1px 1px at 50% 50%, white, transparent),
            radial-gradient(1px 1px at 80% 10%, white, transparent),
            radial-gradient(1px 1px at 90% 60%, white, transparent),
            radial-gradient(1px 1px at 33% 80%, white, transparent),
            radial-gradient(1px 1px at 15% 60%, white, transparent),
            radial-gradient(1px 1px at 70% 40%, white, transparent);
          background-size: 200% 200%, 180% 180%, 250% 250%, 220% 220%, 190% 190%, 240% 240%, 210% 210%, 230% 230%;
          background-position: 0% 0%, 40% 40%, 60% 60%, 20% 20%, 80% 80%, 30% 30%, 70% 70%, 50% 50%;
          opacity: 0.3;
        }
      `}</style>
    </main>
  );
}