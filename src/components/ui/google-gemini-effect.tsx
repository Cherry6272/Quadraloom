"use client";
import { useScroll, useTransform, motion } from "framer-motion";
import React from "react";
import { cn } from "@/lib/utils";

export const GoogleGeminiEffect = ({

  title,
  description,
  className,
}: {
  pathLengths: number[];
  title?: string;
  description?: string;
  className?: string;
}) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const pathLengthFirst = useTransform(scrollYProgress, [0, 0.8], [0.2, 1.2]);
  const pathLengthSecond = useTransform(scrollYProgress, [0, 0.8], [0.15, 1.2]);
  const pathLengthThird = useTransform(scrollYProgress, [0, 0.8], [0.1, 1.2]);
  const pathLengthFourth = useTransform(scrollYProgress, [0, 0.8], [0.05, 1.2]);
  const pathLengthFifth = useTransform(scrollYProgress, [0, 0.8], [0, 1.2]);

  return (
    <div
      className={cn(
        "h-[400vh] w-full bg-black dark:bg-black relative pt-40",
        className
      )}
      ref={ref}
    >
      <div className="sticky top-0 left-0 right-0 h-[50vh] overflow-hidden">
        <motion.div className="flex justify-center items-center h-full">
          <div className="relative w-[80vw] h-[80vw] md:w-[40vw] md:h-[40vw]">
            <motion.svg
              viewBox="0 0 100 100"
              className="absolute inset-0 w-full h-full"
            >
              <motion.path
                d="M 50 0 L 100 50 L 50 100 L 0 50 Z"
                fill="none"
                stroke="url(#gradient1)"
                strokeWidth="2"
                style={{ pathLength: pathLengthFirst }}
              />
              <motion.path
                d="M 50 10 L 90 50 L 50 90 L 10 50 Z"
                fill="none"
                stroke="url(#gradient2)"
                strokeWidth="2"
                style={{ pathLength: pathLengthSecond }}
              />
              <motion.path
                d="M 50 20 L 80 50 L 50 80 L 20 50 Z"
                fill="none"
                stroke="url(#gradient3)"
                strokeWidth="2"
                style={{ pathLength: pathLengthThird }}
              />
              <motion.path
                d="M 50 30 L 70 50 L 50 70 L 30 50 Z"
                fill="none"
                stroke="url(#gradient4)"
                strokeWidth="2"
                style={{ pathLength: pathLengthFourth }}
              />
              <motion.path
                d="M 50 40 L 60 50 L 50 60 L 40 50 Z"
                fill="none"
                stroke="url(#gradient5)"
                strokeWidth="2"
                style={{ pathLength: pathLengthFifth }}
              />

              <defs>
                <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#EC4899" />
                </linearGradient>
                <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#EC4899" />
                </linearGradient>
                <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#10B981" />
                  <stop offset="100%" stopColor="#F59E0B" />
                </linearGradient>
                <linearGradient id="gradient4" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#EF4444" />
                  <stop offset="100%" stopColor="#6366F1" />
                </linearGradient>
                <linearGradient id="gradient5" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#F97316" />
                  <stop offset="100%" stopColor="#14B8A6" />
                </linearGradient>
              </defs>
            </motion.svg>
          </div>
        </motion.div>
        <div className="absolute top-0 left-0 right-0 flex flex-col items-center justify-center h-full text-white">
          {title && (
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-3xl md:text-5xl font-bold text-center"
            >
              {title}
            </motion.h2>
          )}
          {description && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="mt-4 text-lg md:text-xl text-center max-w-2xl"
            >
              {description}
            </motion.p>
          )}
        </div>
      </div>
    </div>
  );
};
