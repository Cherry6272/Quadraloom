import React from 'react'
import Link from 'next/link'
import { Button } from "./button";
import { AnimatedGroup } from "./animated-group";
import Image from "next/image";
import { cn } from "@/lib/utils";

const transitionVariants = {
    item: {
        hidden: {
            opacity: 0,
            filter: 'blur(12px)',
            y: 12,
        },
        visible: {
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            transition: {
                type: 'spring' as const,
                bounce: 0.3,
                duration: 1.5,
            },
        },
    },
}

export function Product1() {
    return (
        <>
            <main className="overflow-hidden">
                <div
                    aria-hidden
                    className="z-[2] absolute inset-0 pointer-events-none isolate opacity-0 contain-strict hidden lg:block"
                >
                    <div className="w-[35rem] h-[80rem] -translate-y-[350px] absolute left-0 top-0 -rotate-45 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsla(0,0%,85%,.08)_0,hsla(0,0%,55%,.02)_50%,hsla(0,0%,45%,0)_80%)]" />
                    <div className="h-[80rem] absolute left-0 top-0 w-56 -rotate-45 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.06)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)] [translate:5%_-50%]" />
                    <div className="h-[80rem] -translate-y-[350px] absolute left-0 top-0 w-56 -rotate-45 bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.04)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)]" />
                </div>
                <section>
                    <div className="relative pt-24 md:pt-36">
                        <AnimatedGroup
                            variants={{
                                container: {
                                    visible: {
                                        transition: {
                                            delayChildren: 1,
                                        },
                                    },
                                },
                                item: {
                                    hidden: {
                                        opacity: 0,
                                        y: 20,
                                    },
                                    visible: {
                                        opacity: 1,
                                        y: 0,
                                        transition: {
                                            type: 'spring' as const,
                                            bounce: 0.3,
                                            duration: 2,
                                        },
                                    },
                                },
                            }}
                            className="absolute inset-0 -z-20"
                        >
                            <div className="absolute inset-x-0 top-56 -z-20 hidden lg:top-32 dark:block w-full h-full">
                                {/* <Image
                                    src="/assets/night-background.jpg"
                                    alt="background"
                                    width={3276}
                                    height={4095}
                                    className="w-full h-full object-cover"
                                /> */}
                            </div>
                        </AnimatedGroup>
                        <div aria-hidden className="absolute inset-0 -z-10 size-full [background:radial-gradient(125%_125%_at_50%_100%,transparent_0%,transparent_75%)]" />
                        <div className="mx-auto max-w-7xl px-6">
                            <div className="text-center sm:mx-auto lg:mr-auto lg:mt-0">
                                <AnimatedGroup variants={transitionVariants}>


                                    <h1 className="mt-4 max-w-4xl mx-auto text-balance text-6xl md:text-7xl lg:mt-8 xl:text-[5.25rem] text-white relative">
                                        Modern Solutions for Customer Engagement
                                        <span className="inline-block ml-3 align-middle py-1 px-3 bg-amber-400 text-zinc-900 font-sans text-sm font-semibold rounded-full border-2 border-zinc-900 shadow-[2px_2px_0px_0px] shadow-zinc-900 -rotate-3 uppercase">
                                            Soon
                                        </span>
                                    </h1>
                                    <p className="mx-auto mt-8 max-w-2xl text-balance text-lg text-white">
                                        Highly customizable components for building modern websites and applications that look and feel the way you mean it.
                                    </p>
                                </AnimatedGroup>

                                <AnimatedGroup
                                    variants={{
                                        container: {
                                            visible: {
                                                transition: {
                                                    staggerChildren: 0.05,
                                                    delayChildren: 0.75,
                                                },
                                            },
                                        },
                                        ...transitionVariants,
                                    }}
                                    className="mt-12 flex flex-col items-center justify-center gap-2 md:flex-row"
                                >
                                    <Button
                                        key={1}
                                        asChild
                                        className={cn(
                                            "rounded-xl px-5 text-base",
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
                                        <Link href="/contact">
                                            <span className="text-nowrap">Check it out!</span>
                                        </Link>
                                    </Button>
                                    <Button
                                        key={2}
                                        asChild
                                        size="lg"
                                        variant="ghost"
                                        className="h-10.5 rounded-xl px-5 text-white"
                                    >
                                        <Link href="/contact">
                                            <span className="text-nowrap">Request Callback</span>
                                        </Link>
                                    </Button>
                                </AnimatedGroup>
                            </div>
                        </div>

                        <AnimatedGroup
                            variants={{
                                container: {
                                    visible: {
                                        transition: {
                                            staggerChildren: 0.05,
                                            delayChildren: 0.75,
                                        },
                                    },
                                },
                                ...transitionVariants,
                            }}
                        >
                            <div className="relative -mr-56 mt-8 overflow-hidden px-2 sm:mr-0 sm:mt-12 md:mt-20">
                                <div
                                    aria-hidden
                                    className="bg-gradient-to-b to-background absolute inset-0 z-10 from-transparent from-35%"
                                />
                                <div className="inset-shadow-2xs ring-background dark:inset-shadow-white/20 bg-background relative mx-auto max-w-6xl overflow-hidden rounded-2xl border p-4 shadow-lg shadow-zinc-950/15 ring-1">
                                    <div className="bg-background aspect-15/8 relative hidden rounded-2xl dark:block">
                                        <Image
                                            src="/assets/mail2.png"
                                            alt="app screen"
                                            fill
                                            className="object-cover rounded-2xl"
                                        />
                                    </div>
                                    <div className="z-2 border-border/25 aspect-15/8 relative rounded-2xl border dark:hidden">
                                        <Image
                                            src="/assets/mail2-light.png"
                                            alt="app screen"
                                            fill
                                            className="object-cover rounded-2xl"
                                        />
                                    </div>
                                </div>
                            </div>
                        </AnimatedGroup>
                    </div>
                </section>
            </main>
        </>
    )
}
