'use client'
import { Button } from "./ui/button";
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'


export default function HeroSectionOne() {
  const slides = [
    {
      title: 'Design is Everything',
      description:
        'Unleashing creativity through bold visuals, seamless interfaces, and limitless possibilities.',
    },
    {
      title: 'Empowering Innovation',
      description:
        'At QuadraLoom, we craft intelligent digital solutions that transform ideas into powerful products.',
    },
    {
      title: 'Building the Future',
      description:
        'From design to deployment, we engineer seamless experiences that drive growth and inspire users.',
    },
  ]

  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [slides.length])

  const current = slides[index]

  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden rounded-xl min-h-screen pt-5">
      <div className="relative p-2 w-full mx-auto max-w-3xl">
        <main className="relative py-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.title}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.95 }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
            >
              <h1 className="mb-3 text-white text-center text-4xl md:text-[clamp(2rem,8vw,7rem)] font-extrabold tracking-tighter">
                {current.title}
              </h1>
              <p className="text-white/80 px-6 text-center text-sm sm:text-base lg:text-lg">
                {current.description}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="my-8 flex items-center justify-center gap-1">
            <span className="relative flex h-3 w-3 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400"></span>
            </span>
            <p className="text-xs text-blue-200">Available for New Projects</p>
          </div>

          <div className="flex justify-center">
            <Button
              asChild
              className="cursor-pointer w-auto h-12 font-handwritten text-lg relative border-2 border-[#111111] transition-all duration-300 shadow-[4px_4px_0px_0px] shadow-[#070707] hover:shadow-[6px_6px_0px_0px] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:scale-105 bg-[#ffb900] text-zinc-900 hover:bg-white hover:text-[#000000] active:bg-[#ffb900]"
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </main>
      </div>
    </div>
  )
}