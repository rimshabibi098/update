"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingCart, Coffee } from "lucide-react";
import Container from "../layout/Container";
import HamburgerMenu from "./HamburgerMenu";
import NavItem from "./NavItem";
import { cn } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Satisfactory", href: "/satisfactory" },
  { name: "Association", href: "/association" },
  { name: "Location", href: "/pin-location" },
  { name: "Taste", href: "/exceptional-taste" },
  { name: "Reviews", href: "/reviews" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  
  // 1. useCart se cart nikala (Ensure hook returns { cart })
  const { cart } = useCart(); 

  // 2. FIX: Types define ki (total: number) aur (item: any) 
  // taake "implicitly has any" wala error khatam ho jaye.
  const cartCount = cart?.reduce((total: number, item: any) => {
    return total + (item.quantity || 0);
  }, 0) || 0;

  // Scroll effect for glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-[100] transition-all duration-500 border-b",
        scrolled 
          ? "bg-black/80 backdrop-blur-xl border-white/10 py-3" 
          : "bg-transparent border-transparent py-5"
      )}
    >
      <Container className="flex items-center justify-between">
        {/* 1. LOGO */}
        <Link href="/" className="flex items-center gap-2 group z-[110]">
          <div className="p-2 bg-yellow-500 rounded-xl shadow-lg shadow-yellow-500/20 group-hover:scale-110 transition-transform">
            <Coffee size={22} className="text-black" />
          </div>
          <span className="text-xl font-black tracking-tighter text-white uppercase italic">
            KHAN <span className="text-yellow-500">BABA</span>
          </span>
        </Link>

        {/* 2. DESKTOP NAVIGATION */}
        <div className="hidden lg:flex items-center gap-2 bg-white/5 border border-white/5 rounded-full px-2 py-1 backdrop-blur-sm">
          {navItems.map((item) => (
            <NavItem 
              key={item.href} 
              name={item.name} 
              href={item.href} 
              isActive={pathname === item.href} 
            />
          ))}
        </div>

        {/* 3. RIGHT ACTIONS */}
        <div className="flex items-center gap-4 z-[110]">
          {/* Cart Icon */}
          <Link 
            href="/cart" 
            className="relative p-3 rounded-full bg-white/5 hover:bg-yellow-500 hover:text-black transition-all group"
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-yellow-500 text-black text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-black group-hover:bg-white animate-in zoom-in">
                {cartCount}
              </span>
            )}
          </Link>

          <Link 
            href="/admin/login" 
            className="hidden md:block text-xs font-bold tracking-widest text-gray-500 hover:text-yellow-500 transition-colors uppercase"
          >
            Admin
          </Link>

          <HamburgerMenu isOpen={isOpen} toggle={toggleMenu} />
        </div>

        {/* 4. MOBILE MENU */}
        <div
          className={cn(
            "fixed inset-0 bg-black z-[90] flex flex-col items-center justify-center transition-all duration-700 ease-in-out lg:hidden",
            isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"
          )}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-yellow-500/10 blur-[100px] rounded-full" />
          
          <div className="flex flex-col items-center gap-8 relative z-10">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-3xl font-black uppercase tracking-tighter transition-all hover:text-yellow-500",
                  pathname === item.href ? "text-yellow-500 scale-110" : "text-white/60"
                )}
              >
                {item.name}
              </Link>
            ))}
            {/* Added Admin access in mobile too for better UX */}
            <Link 
              href="/admin/login" 
              className="mt-4 text-sm font-bold text-gray-600 hover:text-yellow-500 uppercase tracking-[0.3em]"
            >
              Admin Access
            </Link>
          </div>
        </div>
      </Container>
    </nav>
  );
}