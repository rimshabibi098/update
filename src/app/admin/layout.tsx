"use client";

import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Coffee, 
  Users, 
  Settings, 
  LogOut, 
  Bell,
  Search
} from "lucide-react";
import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Agar user login page par hai, toh hum sidebar nahi dikhayenge
  const isLoginPage = pathname === "/admin/login";

  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-[#050505] text-white">
      
      {/* 1. SIDEBAR */}
      <aside className="w-72 bg-black border-r border-white/10 flex flex-col sticky top-0 h-screen hidden lg:flex">
        <div className="p-8">
          <Link href="/" className="text-2xl font-black tracking-tighter text-yellow-500">
            KHAN BABA <span className="text-white text-xs block tracking-widest opacity-50">ADMIN PANEL</span>
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <AdminNavLink href="/admin/dashboard" icon={<LayoutDashboard size={20} />} label="Overview" active={pathname === "/admin/dashboard"} />
          <AdminNavLink href="/admin/products" icon={<Coffee size={20} />} label="Manage Menu" active={pathname === "/admin/products"} />
          <AdminNavLink href="/admin/customers" icon={<Users size={20} />} label="Customers" active={pathname === "/admin/customers"} />
          <AdminNavLink href="/admin/settings" icon={<Settings size={20} />} label="Settings" active={pathname === "/admin/settings"} />
        </nav>

        <div className="p-6 border-t border-white/10">
          <button className="flex items-center gap-3 w-full p-4 rounded-2xl text-red-500 hover:bg-red-500/10 transition-all font-bold">
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* 2. MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col">
        
        {/* TOP HEADER */}
        <header className="h-20 border-b border-white/10 bg-black/50 backdrop-blur-md px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="relative w-96 hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input 
              type="text" 
              placeholder="Search orders, products..." 
              className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 outline-none focus:border-yellow-500/50 transition-all text-sm"
            />
          </div>

          <div className="flex items-center gap-6">
            <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
              <Bell size={22} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-yellow-500 rounded-full border-2 border-black"></span>
            </button>
            <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-yellow-500 to-orange-600 border-2 border-white/10" />
          </div>
        </header>

        {/* DYNAMIC PAGE CONTENT */}
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

// Sidebar Link Component
function AdminNavLink({ href, icon, label, active }: { href: string, icon: any, label: string, active: boolean }) {
  return (
    <Link 
      href={href}
      className={`flex items-center gap-4 px-4 py-4 rounded-2xl transition-all duration-300 group ${
        active 
          ? "bg-yellow-500 text-black font-extrabold shadow-lg shadow-yellow-500/20" 
          : "text-gray-400 hover:bg-white/5 hover:text-white"
      }`}
    >
      <span className={`${active ? "text-black" : "group-hover:text-yellow-500"} transition-colors`}>
        {icon}
      </span>
      <span className="text-sm tracking-wide">{label}</span>
    </Link>
  );
}