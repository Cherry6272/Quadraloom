import React from "react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "dark" | "light";
  showWordmark?: boolean;
  className?: string;
  markClassName?: string;
}

export function BrandLogo({
  variant = "dark",
  showWordmark = true,
  className,
  markClassName,
}: BrandLogoProps) {
  const textColor = variant === "dark" ? "text-white" : "text-[#080A0D]";

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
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
        aria-hidden="true"
        className={cn(
          "h-6 w-6 shrink-0 transition-transform duration-300",
          textColor,
          markClassName
        )}
      >
        <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
      </svg>
      {showWordmark && (
        <span
          className={cn(
            "font-heading text-lg font-semibold tracking-tight",
            textColor
          )}
        >
          QuadraLoom
        </span>
      )}
    </span>
  );
}
