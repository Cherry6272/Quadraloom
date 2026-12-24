"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

interface AccessibilityContextType {
    fontSize: number;
    setFontSize: (size: number) => void;
    highContrast: boolean;
    setHighContrast: (enabled: boolean) => void;
    grayscale: boolean;
    setGrayscale: (enabled: boolean) => void;
    readableFont: boolean;
    setReadableFont: (enabled: boolean) => void;
    reset: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(
    undefined
);

export function AccessibilityProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [fontSize, setFontSize] = useState(100);
    const [highContrast, setHighContrast] = useState(false);
    const [grayscale, setGrayscale] = useState(false);
    const [readableFont, setReadableFont] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        let cancelled = false;
        Promise.resolve().then(() => {
            if (cancelled) return;
            setMounted(true);
            const storedFontSize = localStorage.getItem("acc-fontSize");
            const storedHighContrast = localStorage.getItem("acc-highContrast");
            const storedGrayscale = localStorage.getItem("acc-grayscale");
            const storedReadableFont = localStorage.getItem("acc-readableFont");

            if (storedFontSize) setFontSize(parseInt(storedFontSize));
            if (storedHighContrast) setHighContrast(storedHighContrast === "true");
            if (storedGrayscale) setGrayscale(storedGrayscale === "true");
            if (storedReadableFont) setReadableFont(storedReadableFont === "true");
        });
        return () => {
            cancelled = true;
        };
    }, []);

    useEffect(() => {
        if (!mounted) return;
        localStorage.setItem("acc-fontSize", fontSize.toString());
        localStorage.setItem("acc-highContrast", highContrast.toString());
        localStorage.setItem("acc-grayscale", grayscale.toString());
        localStorage.setItem("acc-readableFont", readableFont.toString());

        const root = document.documentElement;

        // Apply Font Size
        root.style.setProperty("--acc-text-scale", (fontSize / 100).toString());

        // Apply Grayscale
        if (grayscale) {
            root.classList.add("acc-grayscale");
        } else {
            root.classList.remove("acc-grayscale");
        }

        // Apply High Contrast
        if (highContrast) {
            root.classList.add("acc-high-contrast");
        } else {
            root.classList.remove("acc-high-contrast");
        }

        // Apply Readable Font
        if (readableFont) {
            root.classList.add("acc-readable-font");
        } else {
            root.classList.remove("acc-readable-font");
        }

    }, [fontSize, highContrast, grayscale, readableFont, mounted]);

    const reset = () => {
        setFontSize(100);
        setHighContrast(false);
        setGrayscale(false);
        setReadableFont(false);
    };

    return (
        <AccessibilityContext.Provider
            value={{
                fontSize,
                setFontSize,
                highContrast,
                setHighContrast,
                grayscale,
                setGrayscale,
                readableFont,
                setReadableFont,
                reset,
            }}
        >
            {children}
        </AccessibilityContext.Provider>
    );
}

export function useAccessibility() {
    const context = useContext(AccessibilityContext);
    if (context === undefined) {
        throw new Error(
            "useAccessibility must be used within an AccessibilityProvider"
        );
    }
    return context;
}
