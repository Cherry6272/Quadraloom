import React from "react";
import { cn } from "@/lib/utils";

export function CornerTicks({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0", className)}>
      <span className="absolute -left-px -top-px h-2.5 w-2.5 border-l border-t border-[#C7CDD4]/55" />
      <span className="absolute -right-px -top-px h-2.5 w-2.5 border-r border-t border-[#C7CDD4]/55" />
      <span className="absolute -bottom-px -left-px h-2.5 w-2.5 border-b border-l border-[#C7CDD4]/55" />
      <span className="absolute -bottom-px -right-px h-2.5 w-2.5 border-b border-r border-[#C7CDD4]/55" />
    </div>
  );
}

export function SectionEyebrow({
  code,
  label,
  className,
}: {
  code: string;
  label: string;
  className?: string;
}) {
  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <span className="border border-[#C7CDD4]/30 bg-[#191F26]/70 px-2 py-0.5 font-mono text-[10px] tracking-[0.2em] text-[#E8EBEF]">
        {code}
      </span>
      <span className="h-px w-6 bg-[#C7CDD4]/30" aria-hidden="true" />
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C7CDD4]">
        {label}
      </span>
    </div>
  );
}
