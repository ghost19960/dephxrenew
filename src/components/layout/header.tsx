
"use client";

import { AnimatedLogo } from "@/components/animated-logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import Link from "next/link";
import { NavMenu } from "./nav-menu";
import { FloatingNav } from "./floating-nav";

export function Header() {
  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-50 px-4 hidden md:block">
        <div className="container mx-auto max-w-6xl flex items-center justify-between glass-card p-3 rounded-2xl relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2">
            <Link href="/" aria-label="Back to Homepage">
              <AnimatedLogo className="w-16 h-10" />
            </Link>
          </div>
          <div className="flex-1 flex justify-center">
            <NavMenu />
          </div>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>
      </header>
      <FloatingNav />
    </>
  );
}
