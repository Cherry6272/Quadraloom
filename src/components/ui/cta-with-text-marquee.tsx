"use client";

import { cn } from "@/lib/utils";
import { ReactNode, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

interface HorizontalMarqueeProps {
    children: ReactNode;
    pauseOnHover?: boolean;
    reverse?: boolean;
    className?: string;
    speed?: number;
}

function HorizontalMarquee({
    children,
    pauseOnHover = false,
    reverse = false,
    className,
    speed = 40,
}: HorizontalMarqueeProps) {
    return (
        <div
            className={cn(
                "group flex overflow-hidden",
                className
            )}
            style={
                {
                    "--duration": `${speed}s`,
                } as React.CSSProperties
            }
        >
            <div
                className={cn(
                    "flex shrink-0 animate-marquee",
                    reverse && "[animation-direction:reverse]",
                    pauseOnHover && "group-hover:[animation-play-state:paused]"
                )}
            >
                {children}
            </div>
            <div
                className={cn(
                    "flex shrink-0 animate-marquee",
                    reverse && "[animation-direction:reverse]",
                    pauseOnHover && "group-hover:[animation-play-state:paused]"
                )}
                aria-hidden="true"
            >
                {children}
            </div>
        </div>
    );
}

const marqueeItems = [
    "Startups & Founders",
    "Product Leaders",
    "Enterprise Teams",
    "Growing Businesses",
    "Digital Innovators",
];

export default function CTAWithHorizontalMarquee() {
    const marqueeRef = useRef<HTMLDivElement>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({ name: "", email: "", notes: "" });
    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        const marqueeContainer = marqueeRef.current;
        if (!marqueeContainer) return;

        const updateOpacity = () => {
            const items = marqueeContainer.querySelectorAll('.marquee-item-horizontal');
            const containerRect = marqueeContainer.getBoundingClientRect();
            const centerX = containerRect.left + containerRect.width / 2;

            items.forEach((item) => {
                const itemRect = item.getBoundingClientRect();
                const itemCenterX = itemRect.left + itemRect.width / 2;
                const distance = Math.abs(centerX - itemCenterX);
                const maxDistance = containerRect.width / 2;
                const normalizedDistance = Math.min(distance / maxDistance, 1);
                const opacity = 1 - normalizedDistance * 0.75;
                (item as HTMLElement).style.opacity = opacity.toString();
            });
        };

        const animationFrame = () => {
            updateOpacity();
            requestAnimationFrame(animationFrame);
        };

        const frame = requestAnimationFrame(animationFrame);

        return () => cancelAnimationFrame(frame);
    }, []);

    return (
        <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-6 py-12 overflow-hidden">
            <div className="w-full animate-fade-in-up">
                <div className="flex flex-col gap-12 lg:gap-16">
                    {/* Top Content */}
                    <div className="space-y-8 max-w-3xl mx-auto text-center px-6">
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-medium leading-tight tracking-tight text-foreground animate-fade-in-up [animation-delay:200ms]">
                            Get Started in Minutes
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed animate-fade-in-up [animation-delay:400ms]">
                            Accelerate your roadmap with custom software, intelligent workflows,
                            and seamless digital experiences built by QuadraLoom.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center animate-fade-in-up [animation-delay:600ms]">
                            <button className="group relative px-6 py-3 bg-foreground text-background rounded-md font-medium overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg">
                                <span className="relative z-10">GET STARTED</span>
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700"></div>
                            </button>
                            <Button
                                onClick={() => setIsModalOpen(true)}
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
                                BOOK A 15 MINUTE DEMO
                            </Button>
                        </div>
                    </div>

                    {/* Bottom Marquee */}
                    <div ref={marqueeRef} className="relative w-full animate-fade-in-up [animation-delay:800ms]">
                        <div className="relative">
                            <HorizontalMarquee speed={30}>
                                {marqueeItems.map((item, idx) => (
                                    <div
                                        key={idx}
                                        className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light tracking-tight px-12 marquee-item-horizontal whitespace-nowrap"
                                    >
                                        {item}
                                    </div>
                                ))}
                            </HorizontalMarquee>

                            {/* Left vignette */}
                            <div className="pointer-events-none absolute top-0 left-0 bottom-0 w-64 bg-gradient-to-r from-background via-background/50 to-transparent z-10"></div>

                            {/* Right vignette */}
                            <div className="pointer-events-none absolute top-0 right-0 bottom-0 w-64 bg-gradient-to-l from-background via-background/50 to-transparent z-10"></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal for 15-Minute Demo Booking */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-zinc-900 border-2 border-zinc-900 dark:border-white rounded-3xl shadow-[8px_8px_0px_0px] shadow-zinc-900 dark:shadow-white p-6 md:p-8 max-w-md w-full relative text-left animate-fade-in-up">
                        <button
                            onClick={() => {
                                setIsModalOpen(false);
                                setIsSubmitted(false);
                            }}
                            className="absolute top-4 right-4 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white font-bold text-xl"
                        >
                            ✕
                        </button>
                        {isSubmitted ? (
                            <div className="space-y-4 py-4 text-center">
                                <p className="text-emerald-500 font-bold text-2xl">✓ Request Received!</p>
                                <p className="text-zinc-900 dark:text-white text-lg">
                                    We have received your demo request details for <strong className="text-amber-500">{formData.name}</strong>.
                                </p>
                                <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                                    We will get back regarding your 15-minute demo scheduling shortly at <span className="underline">{formData.email}</span>.
                                </p>
                                <Button
                                    onClick={() => {
                                        setIsModalOpen(false);
                                        setIsSubmitted(false);
                                        setFormData({ name: "", email: "", notes: "" });
                                    }}
                                    className={cn(
                                        "mt-6 h-12 font-handwritten text-lg relative",
                                        "border-2 border-zinc-900 dark:border-white",
                                        "shadow-[4px_4px_0px_0px] shadow-zinc-900 dark:shadow-white",
                                        "bg-amber-400 text-zinc-900 hover:bg-amber-300 w-full"
                                    )}
                                >
                                    Close
                                </Button>
                            </div>
                        ) : (
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    setIsSubmitted(true);
                                }}
                                className="space-y-6"
                            >
                                <div>
                                    <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Book a 15-Min Demo</h2>
                                    <p className="text-zinc-600 dark:text-zinc-400 text-sm mt-1">Please fill in your details and we will reach out shortly.</p>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-zinc-900 dark:text-white">Your Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        placeholder="e.g. Your Name"
                                        className="w-full border-2 border-zinc-900 dark:border-zinc-700 rounded-lg p-2.5 bg-transparent text-zinc-900 dark:text-white focus:outline-none"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-zinc-900 dark:text-white">Your Email</label>
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        placeholder="e.g. hello@quadraloom.com"
                                        className="w-full border-2 border-zinc-900 dark:border-zinc-700 rounded-lg p-2.5 bg-transparent text-zinc-900 dark:text-white focus:outline-none"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-zinc-900 dark:text-white">Additional Notes (Optional)</label>
                                    <textarea
                                        value={formData.notes}
                                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                        placeholder="e.g. Focus areas, goals..."
                                        className="w-full border-2 border-zinc-900 dark:border-zinc-700 rounded-lg p-2.5 bg-transparent text-zinc-900 dark:text-white focus:outline-none min-h-[80px]"
                                    />
                                </div>
                                <Button
                                    type="submit"
                                    className={cn(
                                        "w-full h-12 font-handwritten text-lg relative",
                                        "border-2 border-zinc-900 dark:border-white",
                                        "shadow-[4px_4px_0px_0px] shadow-zinc-900 dark:shadow-white",
                                        "bg-amber-400 text-zinc-900 hover:bg-amber-300"
                                    )}
                                >
                                    Submit Request
                                </Button>
                            </form>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
