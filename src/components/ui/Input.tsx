import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: LucideIcon; // Lucide icon pass karne ke liye
}

export default function Input({
  label,
  error,
  icon: Icon,
  className,
  id,
  ...props
}: InputProps) {
  return (
    <div className="w-full space-y-2 group">
      {/* 1. Label */}
      {label && (
        <label 
          htmlFor={id} 
          className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 group-focus-within:text-yellow-500 transition-colors ml-1"
        >
          {label}
        </label>
      )}

      {/* 2. Input Container */}
      <div className="relative">
        {Icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-yellow-500 transition-colors">
            <Icon size={18} />
          </div>
        )}

        <input
          id={id}
          className={cn(
            // Base Styles
            "w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 transition-all duration-300 outline-none text-white text-sm font-medium",
            // Padding based on icon
            Icon ? "pl-12 pr-4" : "px-6",
            // Hover & Focus States
            "hover:bg-white/[0.05] hover:border-white/20",
            "focus:bg-black focus:border-yellow-500 focus:ring-4 focus:ring-yellow-500/10",
            // Error State
            error && "border-red-500/50 focus:border-red-500 focus:ring-red-500/10",
            className
          )}
          {...props}
        />
      </div>

      {/* 3. Error Message */}
      {error && (
        <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest ml-1 animate-in fade-in slide-in-from-top-1">
          {error}
        </p>
      )}
    </div>
  );
}