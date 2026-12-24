"use client";

import * as React from "react";
import { Minus, Plus, Type, Eye, Sun, Monitor, RefreshCcw, Accessibility } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { useAccessibility } from "@/components/providers/AccessibilityProvider";
import { cn } from "@/lib/utils";

export function AccessibilityToolbar() {
    const {
        fontSize,
        setFontSize,
        highContrast,
        setHighContrast,
        grayscale,
        setGrayscale,
        readableFont,
        setReadableFont,
        reset,
    } = useAccessibility();

    const handleIncreaseFont = () => {
        if (fontSize < 150) setFontSize(fontSize + 10);
    };

    const handleDecreaseFont = () => {
        if (fontSize > 75) setFontSize(fontSize - 10);
    };

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    size="icon"
                    className="acc-ignore fixed bottom-4 right-4 z-50 w-auto h-12 px-4 rounded-full shadow-[4px_4px_0px_0px] shadow-[#070707] bg-[#ffb900] text-zinc-900 border-2 border-[#111111] hover:bg-white hover:text-[#000000] hover:shadow-[6px_6px_0px_0px] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:scale-105 transition-all duration-300 focus-visible:ring-4 focus-visible:ring-primary flex items-center justify-center gap-2"
                    aria-label="Accessibility Tools"
                >
                    <Accessibility className="h-5 w-5" />
                    <span className="font-bold text-xs">WCAG 2.2</span>
                </Button>
            </PopoverTrigger>
            <PopoverContent
                className={cn(
                    "acc-ignore w-80 p-0 mr-4 mb-4",
                    "bg-white dark:bg-zinc-900",
                    "border-2 border-zinc-900 dark:border-white",
                    "rounded-lg shadow-[4px_4px_0px_0px] shadow-zinc-900 dark:shadow-white",
                    "transition-all duration-300"
                )}
                side="top"
                align="end"
            >
                <div className="p-4 space-y-4">
                    <div className="flex items-center justify-between border-b pb-2 border-zinc-200 dark:border-zinc-800">
                        <h3 className="font-semibold text-lg text-zinc-900 dark:text-white">Accessibility</h3>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={reset}
                            className="h-8 px-2 text-muted-foreground hover:text-foreground"
                            aria-label="Reset all settings"
                        >
                            <RefreshCcw className="h-4 w-4 mr-2" />
                            Reset
                        </Button>
                    </div>

                    {/* Font Size Control */}
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm font-medium text-zinc-900 dark:text-white">
                            <Type className="h-4 w-4" />
                            <span>Text Size ({fontSize}%)</span>
                        </div>
                        <div className="flex items-center gap-2 bg-muted/50 p-1 rounded-lg">
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={handleDecreaseFont}
                                disabled={fontSize <= 75}
                                className="h-8 w-8"
                                aria-label="Decrease text size"
                            >
                                <Minus className="h-4 w-4" />
                            </Button>
                            <div className="flex-1 text-center font-mono text-sm text-zinc-900 dark:text-white">
                                {fontSize}%
                            </div>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={handleIncreaseFont}
                                disabled={fontSize >= 150}
                                className="h-8 w-8"
                                aria-label="Increase text size"
                            >
                                <Plus className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>

                    {/* Toggles */}
                    <div className="grid grid-cols-1 gap-2">
                        <Button
                            variant={highContrast ? "default" : "outline"}
                            className={cn(
                                "justify-start",
                                highContrast && "bg-primary text-primary-foreground hover:bg-primary/90"
                            )}
                            onClick={() => setHighContrast(!highContrast)}
                            aria-pressed={highContrast}
                        >
                            <Sun className="h-4 w-4 mr-2" />
                            High Contrast
                        </Button>

                        <Button
                            variant={grayscale ? "default" : "outline"}
                            className={cn(
                                "justify-start",
                                grayscale && "bg-primary text-primary-foreground hover:bg-primary/90"
                            )}
                            onClick={() => setGrayscale(!grayscale)}
                            aria-pressed={grayscale}
                        >
                            <Monitor className="h-4 w-4 mr-2" />
                            Grayscale
                        </Button>

                        <Button
                            variant={readableFont ? "default" : "outline"}
                            className={cn(
                                "justify-start",
                                readableFont && "bg-primary text-primary-foreground hover:bg-primary/90"
                            )}
                            onClick={() => setReadableFont(!readableFont)}
                            aria-pressed={readableFont}
                        >
                            <Eye className="h-4 w-4 mr-2" />
                            Readable Font
                        </Button>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    );
}
