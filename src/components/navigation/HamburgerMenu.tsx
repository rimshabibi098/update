"use client";

import { cn } from "@/lib/utils";

interface HamburgerProps {
  isOpen: boolean;
  toggle: () => void;
}

export default function HamburgerMenu({ isOpen, toggle }: HamburgerProps) {
  return (
    <button
      onClick={toggle}
      className="relative z-[100] flex flex-col items-center justify-center w-10 h-10 gap-1.5 focus:outline-none md:hidden group"
      aria-label="Toggle Menu"
    >
      {/* Top Line */}
      <span
        className={cn(
          "block h-0.5 w-7 bg-white rounded-full transition-all duration-300 ease-in-out",
          isOpen ? "rotate-45 translate-y-2 bg-yellow-500" : "group-hover:bg-yellow-400"
        )}
      />
      
      {/* Middle Line (Fades out when open) */}
      <span
        className={cn(
          "block h-0.5 w-7 bg-white rounded-full transition-all duration-300 ease-in-out",
          isOpen ? "opacity-0 -translate-x-4" : "group-hover:bg-yellow-400"
        )}
      />
      
      {/* Bottom Line */}
      <span
        className={cn(
          "block h-0.5 w-7 bg-white rounded-full transition-all duration-300 ease-in-out",
          isOpen ? "-rotate-45 -translate-y-2 bg-yellow-500" : "group-hover:bg-yellow-400"
        )}
      />
    </button>
  );
}