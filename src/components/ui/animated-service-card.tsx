"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, ArrowLeft, Code, Palette, Search, Bot, Smartphone, Cloud, Megaphone } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

// Shadcn UI Carousel Imports
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType } from "embla-carousel";
import { Button } from "@/components/ui/button";

// --- Carousel Context ---
type CarouselApi = EmblaCarouselType | undefined;
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
type CarouselOptions = UseCarouselParameters[0];
type CarouselPlugin = UseCarouselParameters[1];
type CarouselProps = {
    opts?: CarouselOptions;
    plugins?: CarouselPlugin;
    orientation?: "horizontal" | "vertical";
    setApi?: (api: CarouselApi) => void;
};
type CarouselContextProps = {
    carouselRef: ReturnType<typeof useEmblaCarousel>[0];
    api: ReturnType<typeof useEmblaCarousel>[1];
    scrollPrev: () => void;
    scrollNext: () => void;
    canScrollPrev: boolean;
    canScrollNext: boolean;
} & CarouselProps;

const CarouselContext = React.createContext<CarouselContextProps | null>(null);

function useCarousel() {
    const context = React.useContext(CarouselContext);
    if (!context) {
        throw new Error("useCarousel must be used within a <Carousel />");
    }
    return context;
}

// --- Main Carousel Component ---
const Carousel = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement> & CarouselProps
>(
    (
        {
            orientation = "horizontal",
            opts,
            setApi,
            plugins,
            className,
            children,
            ...props
        },
        ref,
    ) => {
        const [carouselRef, api] = useEmblaCarousel(
            {
                ...opts,
                axis: orientation === "horizontal" ? "x" : "y",
            },
            plugins,
        );
        const [canScrollPrev, setCanScrollPrev] = React.useState(false);
        const [canScrollNext, setCanScrollNext] = React.useState(false);

        const onSelect = React.useCallback((api: CarouselApi) => {
            if (!api) return;
            setCanScrollPrev(api.canScrollPrev());
            setCanScrollNext(api.canScrollNext());
        }, []);

        const scrollPrev = React.useCallback(() => {
            api?.scrollPrev();
        }, [api]);

        const scrollNext = React.useCallback(() => {
            api?.scrollNext();
        }, [api]);

        const handleKeyDown = React.useCallback(
            (event: React.KeyboardEvent<HTMLDivElement>) => {
                if (event.key === "ArrowLeft") {
                    event.preventDefault();
                    scrollPrev();
                } else if (event.key === "ArrowRight") {
                    event.preventDefault();
                    scrollNext();
                }
            },
            [scrollPrev, scrollNext],
        );

        React.useEffect(() => {
            if (!api || !setApi) return;
            setApi(api);
        }, [api, setApi]);

        React.useEffect(() => {
            if (!api) return;
            const rafId = requestAnimationFrame(() => onSelect(api));
            api.on("reInit", onSelect);
            api.on("select", onSelect);
            return () => {
                cancelAnimationFrame(rafId);
                api?.off("reInit", onSelect);
                api?.off("select", onSelect);
            };
        }, [api, onSelect]);

        return (
            <CarouselContext.Provider
                value={{
                    carouselRef,
                    api: api,
                    opts,
                    orientation,
                    scrollPrev,
                    scrollNext,
                    canScrollPrev,
                    canScrollNext,
                }}
            >
                <div
                    ref={ref}
                    onKeyDownCapture={handleKeyDown}
                    className={cn("relative", className)}
                    role="region"
                    aria-roledescription="carousel"
                    {...props}
                >
                    {children}
                </div>
            </CarouselContext.Provider>
        );
    },
);
Carousel.displayName = "Carousel";

// --- Carousel Content ---
const CarouselContent = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
    const { carouselRef, orientation } = useCarousel();
    return (
        <div ref={carouselRef} className="overflow-hidden rounded-3xl">
            <div
                ref={ref}
                className={cn(
                    "flex",
                    orientation === "horizontal" ? "" : "flex-col",
                    className,
                )}
                {...props}
            />
        </div>
    );
});
CarouselContent.displayName = "CarouselContent";

// --- Carousel Item ---
const CarouselItem = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
    const { orientation } = useCarousel();
    return (
        <div
            ref={ref}
            role="group"
            aria-roledescription="slide"
            className={cn(
                "min-w-0 shrink-0 grow-0 basis-full",
                orientation === "horizontal" ? "" : "",
                className,
            )}
            {...props}
        />
    );
});
CarouselItem.displayName = "CarouselItem";

// --- Carousel Controls ---
const CarouselPrevious = React.forwardRef<
    HTMLButtonElement,
    React.ComponentProps<typeof Button>
>(({ className, variant = "outline", size = "icon", ...props }, ref) => {
    const { scrollPrev, canScrollPrev } = useCarousel();
    return (
        <Button
            ref={ref}
            variant={variant}
            size={size}
            className={cn(
                "absolute h-10 w-10 rounded-full",
                "-left-12 top-1/2 -translate-y-1/2",
                className,
            )}
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            {...props}
        >
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Previous slide</span>
        </Button>
    );
});
CarouselPrevious.displayName = "CarouselPrevious";

const CarouselNext = React.forwardRef<
    HTMLButtonElement,
    React.ComponentProps<typeof Button>
>(({ className, variant = "outline", size = "icon", ...props }, ref) => {
    const { scrollNext, canScrollNext } = useCarousel();
    return (
        <Button
            ref={ref}
            variant={variant}
            size={size}
            className={cn(
                "absolute h-10 w-10 rounded-full",
                "-right-12 top-1/2 -translate-y-1/2",
                className,
            )}
            onClick={scrollNext}
            disabled={!canScrollNext}
            {...props}
        >
            <ArrowRight className="h-4 w-4" />
            <span className="sr-only">Next slide</span>
        </Button>
    );
});
CarouselNext.displayName = "CarouselNext";

// --- Icon Map ---
const Icons = {
    Palette,
    Bot,
    Code,
    Search,
    ArrowRight,
    Smartphone,
    Cloud,
    Megaphone,
};

// --- Service Card & Carousel Section ---
export interface Service {
    number: string;
    title: string;
    description: string;
    icon: keyof typeof Icons;
    gradient: string;
    bgImageSrc?: string;
}

// Sub-component for individual cards
const ServiceCard = ({ service, index }: { service: Service; index: number }) => {
    const Icon = Icons[service.icon];

    const cardVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                delay: index * 0.1,
            },
        },
    };

    return (
        <motion.div
            variants={cardVariants}
            className={cn(
                "relative flex h-[450px] w-full flex-col justify-between overflow-hidden rounded-3xl p-8 bg-gradient-to-r",
                service.gradient
            )}
        >
            {service.bgImageSrc && (
                <>
                    <Image
                        src={service.bgImageSrc}
                        alt={service.title}
                        fill
                        className="absolute inset-0 object-cover opacity-20 mix-blend-overlay transition-transform duration-500 hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-zinc-950/10" />
                </>
            )}
            {/* Card Content */}
            <div className="z-10 flex flex-col items-start text-left">
                <span className="mb-8 text-sm font-mono text-foreground/50">
                    ( {service.number} )
                </span>
                <Icon className="mb-auto h-12 w-12 text-foreground" />
            </div>
            <div className="z-10">
                <h3 className="mb-2 text-lg font-semibold uppercase tracking-wider text-white">
                    {service.title}
                </h3>
                <p className="text-sm text-white/80">{service.description}</p>
            </div>

            {/* Subtle overlay for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent"></div>
        </motion.div>
    );
};

// Main exportable component
export const ServiceCarousel = ({ services }: { services: Service[] }) => {
    const ref = React.useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.2 });

    return (
        <div className="w-full max-w-6xl mx-auto px-16">
            <Carousel
                ref={ref}
                opts={{
                    align: "start",
                    loop: true,
                }}
                className="relative"
            >
                <motion.div
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    transition={{ staggerChildren: 0.1 }}
                >
                    <CarouselContent className="-ml-4">
                        {services.map((service, index) => (
                            <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                                <div className="p-1">
                                    <ServiceCard service={service} index={index} />
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                </motion.div>
                <CarouselPrevious className="bg-foreground/10 border-0 hover:bg-foreground/20 text-foreground" />
                <CarouselNext className="bg-foreground/10 border-0 hover:bg-foreground/20 text-foreground" />
            </Carousel>
        </div>
    );
};
