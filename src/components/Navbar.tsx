"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setMobileOpen(false), 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || mobileOpen
          ? "bg-[#11151A]/95 backdrop-blur-md border-b border-[#C7CDD4]/15 shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link
          href="/"
          aria-label="QuadraLoom Home"
          className="focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C7CDD4] rounded-sm"
          onClick={() => setMobileOpen(false)}
        >
          <BrandLogo variant="dark" />
        </Link>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
          {siteConfig.navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative py-2 text-sm font-medium tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C7CDD4]",
                  active ? "text-white" : "text-[#C7CDD4]/80 hover:text-white"
                )}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-[#C7CDD4]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 border border-[#C7CDD4]/45 bg-[#191F26]/70 px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#080A0D] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C7CDD4]"
          >
            <span>Discuss a Project</span>
            <ArrowUpRight className="h-4 w-4 text-[#C7CDD4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#080A0D]" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center border border-[#C7CDD4]/25 bg-[#11151A]/80 text-[#E8EBEF] transition-colors hover:border-[#C7CDD4]/60 hover:text-white lg:hidden focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C7CDD4]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#C7CDD4]/15 bg-[#11151A] px-6 py-6 lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {siteConfig.navLinks.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center justify-between border-b border-[#C7CDD4]/10 py-3.5 text-base font-medium transition-colors",
                    active ? "text-white" : "text-[#C7CDD4]/80 hover:text-white"
                  )}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#C7CDD4]">
                      Active
                    </span>
                  )}
                </Link>
              );
            })}
            <div className="pt-5">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 border border-[#C7CDD4]/60 bg-[#E8EBEF] px-5 py-3 text-sm font-semibold text-[#080A0D] transition-colors hover:bg-white"
              >
                <span>Discuss a Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
