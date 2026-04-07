"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

// 1. TypeScript Interface: Is se 'Property name does not exist' wala error khatam hoga
interface NavItemProps {
  name: string;
  href: string;
  isActive: boolean;
}

export default function NavItem({ name, href, isActive }: NavItemProps) {
  return (
    <li>
      <Link
        href={href}
        className={cn(
          "px-4 py-2 text-sm font-bold uppercase tracking-widest transition-all duration-300 rounded-full inline-block",
          // Active state logic
          isActive 
            ? "text-yellow-500 bg-white/10 shadow-[0_0_15px_rgba(234,179,8,0.1)]" 
            : "text-gray-400 hover:text-white hover:bg-white/5"
        )}
      >
        {name}
      </Link>
    </li>
  );
}