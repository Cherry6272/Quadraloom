"use client";
import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion';
import { cn } from '@/lib/utils';

export const ProductsHeroSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const scrollVelocity = useVelocity(scrollYProgress);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  });

  const skewVelocity = useTransform(smoothVelocity, [-1, 1], ["45deg", "-45deg"]);

  const translateX = useTransform(scrollYProgress, [0, 1], [0, -3000]);
  const smoothTranslateX = useSpring(translateX, {
    mass: 3,
    stiffness: 400,
    damping: 50
  });

  return (
    <section 
      ref={containerRef} 
      className={cn(
        "h-[500vh] text-white",
        "transition-colors duration-300"
      )}
    >
      
      <div className="sticky top-0 left-0 right-0 w-screen flex h-screen flex-col justify-end items-center overflow-hidden">
        <Title />
        <motion.p
          style={{
            skewX: skewVelocity,
            x: smoothTranslateX
          }}
          className={cn(
            "origin-bottom-left whitespace-nowrap text-7xl font-black uppercase leading-[0.85] md:text-9xl md:leading-[0.85]",
            "text-white"
          )}
        >
          View products with global Userbase. View products with global Userbase. View products with global Userbase.
        </motion.p>
        <ScrollIndicators />
      </div>
    </section>
  );
};

const Title = () => (
  <div className="flex items-center justify-center align-center px-4 h-full">
    <h1 className="text-3xl font-bold sm:text-5xl md:text-7xl text-center">
      <span className="text-white">
        Life is TOO short <br />
        to offer only services. <br />
        We also have our {" "}
      </span>
      <span className={cn(
        "inline-block -skew-x-[18deg] font-black relative",
        "text-white"
      )}>
        PRODUCTS
        <span className="absolute -top-3 -right-6 py-0.5 px-2 bg-amber-400 text-zinc-900 font-sans text-xs font-bold rounded-md border border-zinc-900 shadow-[1px_1px_0px_0px] shadow-zinc-900 rotate-12 skew-x-[18deg] uppercase">
            Soon
        </span>
      </span>.
    </h1>
  </div>
);

const ScrollIndicators = () => (
  <>
    <div className={cn(
      "absolute left-4 top-1/2 hidden -translate-y-1/2 text-xs lg:block",
      "text-white"
    )}>
      <span style={{ writingMode: "vertical-lr" }}>SCROLL</span>
      <ScrollIcon />
    </div>
    <div className={cn(
      "absolute right-4 top-1/2 hidden -translate-y-1/2 text-xs lg:block",
      "text-white"
    )}>
      <span style={{ writingMode: "vertical-lr" }}>SCROLL</span>
      <ScrollIcon />
    </div>
  </>
);

const ScrollIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="mx-auto"
  >
    <path d="M12 5v14" />
    <path d="m19 12-7 7-7-7" />
  </svg>
);
