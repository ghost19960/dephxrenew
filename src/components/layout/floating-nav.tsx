
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Briefcase, Users, Info, Mail, FlaskConical, ShieldCheck, BookOpen, Handshake } from "lucide-react";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { AnimatedLogo } from "../animated-logo";
import { ThemeToggle } from "../ui/theme-toggle";

const mobileNavItems = [
  { href: "/publications", icon: BookOpen, label: "Publications" },
  { href: "/intellectual-property", icon: ShieldCheck, label: "IP" },
  { href: "/", icon: Home, label: "Home" },
  { href: "/research", icon: FlaskConical, label: "Research" },
  { href: "/collaboration", icon: Handshake, label: "Collaboration" },
];

export function FloatingNav() {
  const pathname = usePathname();

  return (
    <>
      <header className="fixed top-4 left-4 right-4 z-50 md:hidden">
        <div className="glass-card flex items-center justify-between p-1 rounded-2xl">
          <Link href="/" aria-label="Back to Homepage">
            <AnimatedLogo className="w-16 h-10" />
          </Link>
          <div className="flex items-center gap-1">
            <TooltipProvider>
              <Tooltip delayDuration={0}>
                <TooltipTrigger asChild>
                  <Link
                    href="/contact"
                    className={cn(
                      "flex items-center justify-center w-9 h-9 rounded-full transition-colors text-foreground hover:bg-accent hover:text-accent-foreground",
                       pathname === "/contact" && "bg-accent text-accent-foreground"
                    )}
                  >
                    <Mail className="w-5 h-5" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Contact</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <footer className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 md:hidden">
        <TooltipProvider>
          <nav className="glass-card flex items-center justify-center gap-2 p-2 rounded-full">
            {mobileNavItems.map((item) => {
              const isActive = pathname === item.href;
              const isHome = item.href === "/";
              
              if (isHome) {
                return (
                  <Tooltip key={item.href} delayDuration={0}>
                    <TooltipTrigger asChild>
                      <Link
                        href={item.href}
                        className={cn(
                          "relative flex items-center justify-center rounded-full transition-all duration-300",
                          "w-16 h-16 -my-4 bg-primary text-primary-foreground shadow-lg hover:bg-primary/90",
                          "animate-glow"
                        )}
                      >
                        <item.icon className="w-7 h-7" />
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{item.label}</p>
                    </TooltipContent>
                  </Tooltip>
                );
              }

              return (
                <Tooltip key={item.href} delayDuration={0}>
                  <TooltipTrigger asChild>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center justify-center w-12 h-12 rounded-full transition-colors",
                        "hover:bg-accent hover:text-accent-foreground",
                        isActive ? "bg-accent text-accent-foreground" : "text-foreground"
                      )}
                    >
                      <item.icon className="w-5 h-5" />
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{item.label}</p>
                  </TooltipContent>
                </Tooltip>
              );
            })}
          </nav>
        </TooltipProvider>
      </footer>
    </>
  );
}
