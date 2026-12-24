"use client";

import React from "react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const navItems = ["Home", "Blog", "Services", "Products", "About"];
  const router = useRouter();

  const getHref = (item: string) => {
    if (item === "Products") return "/products";
    if (item === "About") return "/about";
    if (item === "Contact") return "/contact";
    if (item === "Blog") return "/blog";
    if (item === "Services") return "/services";
    if (item === "Home") return "/";
    return `#${item.toLowerCase()}`;
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    // close mobile menu always
    setIsMenuOpen(false);

    // if it's an internal hash anchor (/#pricing) and user is already on home, smooth-scroll
    if (href.startsWith("/#")) {
      const id = href.split("#")[1];
      if (typeof window !== "undefined" && window.location.pathname === "/") {
        e.preventDefault();
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          // update URL hash without full reload
          history.replaceState(null, "", `/#${id}`);
        } else {
          // fallback: navigate to home with hash
          router.push(href);
        }
        return;
      }
    }

    // For normal links, allow Link to do its job (no preventDefault)
    // But if we want to programmatically navigate for non-relative anchors:
    if (href.startsWith("/#") && typeof window !== "undefined") {
      // Not on home — use router to navigate to the homepage with hash
      // e.preventDefault() so Link doesn't do a default navigation twice
      e.preventDefault();
      router.push(href);
    }
  };

  return (
    <header className="fixed top-2 left-2 right-2 md:top-4 md:left-4 md:right-4 z-50">
      <div className={cn("relative group", "transition-all duration-300")}>
        <div
          className={cn(
            "absolute inset-0 bg-white dark:bg-zinc-900",
            "border-2 border-zinc-900 dark:border-white",
            "rounded-lg shadow-[4px_4px_0px_0px] shadow-zinc-900 ",
            "transition-all duration-300"
          )}
        />
        <div className="relative container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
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
              className="h-6 w-6 text-zinc-900 dark:text-white transition-transform duration-300 ease-in-out hover:scale-110"
            >
              <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
            </svg>
            <span className="font-semibold text-zinc-900 dark:text-white transition-transform duration-300 ease-in-out hover:scale-105">
              QuadraLoom
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              const href = getHref(item);
              return (
                <Link
                  key={item}
                  href={href}
                  onClick={(e) => handleNavClick(e as unknown as React.MouseEvent<HTMLAnchorElement>, href)}
                  className={cn(
                    "relative text-zinc-600 dark:text-zinc-400 py-3 px-6 rounded-lg inline-block transition-all duration-300 ease-in-out transform hover:scale-105 hover:-translate-y-1",
                    "hover:text-white hover:bg-[url('../assets/tape.png')] hover:bg-cover hover:bg-center hover:bg-no-repeat"
                  )}
                >
                  {item}
                  <span className="absolute left-0 bottom-0 w-0  transition-all duration-300 ease-in-out group-hover:w-full rounded"></span>
                </Link>
              );
            })}
          </nav>

          {/* Desktop Button */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              asChild
              className="cursor-pointer w-full h-12 font-handwritten text-lg relative border-2 border-zinc-900 dark:border-white transition-all duration-300 ease-in-out shadow-[4px_4px_0px_0px] shadow-zinc-900 dark:shadow-white hover:shadow-[6px_6px_0px_0px] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:scale-105 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white hover:bg-white dark:hover:bg-zinc-700 active:bg-zinc-50 dark:active:bg-zinc-800"
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 text-zinc-900 dark:text-white" />
              ) : (
                <Menu className="h-6 w-6 text-zinc-900 dark:text-white" />
              )}
            </Button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="absolute top-16 left-0 w-full bg-white dark:bg-zinc-900 border-t-2 border-zinc-900 dark:border-white md:hidden">
              <nav className="flex flex-col items-center gap-4 py-4">
                {navItems.map((item) => {
                  const href = getHref(item);
                  return (
                    <Link
                      key={item}
                      href={href}
                      onClick={(e) => handleNavClick(e as unknown as React.MouseEvent<HTMLAnchorElement>, href)}
                      className="text-zinc-600 dark:text-zinc-400"
                    >
                      {item}
                    </Link>
                  );
                })}
                <Button
                  asChild
                  className="cursor-pointer w-full h-12 font-handwritten text-lg relative border-2 border-zinc-900 dark:border-white transition-all duration-300 ease-in-out shadow-[4px_4px_0px_0px] shadow-zinc-900 dark:shadow-white hover:shadow-[6px_6px_0px_0px] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:scale-105 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white hover:bg-white dark:hover:bg-zinc-700 active:bg-zinc-50 dark:active:bg-zinc-800"
                >
                  <Link href="/contact" onClick={() => setIsMenuOpen(false)}>
                    Contact Us
                  </Link>
                </Button>
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
