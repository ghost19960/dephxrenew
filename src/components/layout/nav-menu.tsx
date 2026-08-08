
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Home, Briefcase, Users, Info, Mail, FlaskConical, ShieldCheck, BookOpen, Handshake } from "lucide-react";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/research", label: "Research", icon: FlaskConical },
  { href: "/publications", label: "Publications", icon: BookOpen },
  { href: "/collaboration", label: "Collaboration", icon: Handshake },
  { href: "/intellectual-property", label: "IP", icon: ShieldCheck },
  { href: "/contact", label: "Contact", icon: Mail },
  { href: "/about", label: "About", icon: Info },
];

export function NavMenu() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-2">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
              isActive
                ? "text-primary bg-primary/10"
                : "text-foreground hover:text-primary"
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
