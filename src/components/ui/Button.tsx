import { cn } from "@/lib/utils";
import { ArrowRight, ShoppingCart, Play, Loader2 } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "glass";
  size?: "sm" | "md" | "lg" | "icon";
  isLoading?: boolean;
  icon?: React.ReactNode;
}

export default function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  isLoading,
  icon,
  ...props
}: ButtonProps) {
  
  // Base Styles
  const baseStyles = "inline-flex items-center justify-center font-black uppercase tracking-widest transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:pointer-events-none overflow-hidden relative group";

  // Variant Styles
  const variants = {
    primary: "bg-yellow-500 text-black hover:bg-yellow-400 shadow-[0_0_20px_rgba(234,179,8,0.2)] hover:shadow-[0_0_30px_rgba(234,179,8,0.4)]",
    secondary: "bg-white text-black hover:bg-yellow-500",
    outline: "bg-transparent border-2 border-white/20 text-white hover:border-yellow-500 hover:text-yellow-500",
    ghost: "bg-transparent text-gray-400 hover:text-white hover:bg-white/5",
    glass: "bg-white/5 backdrop-blur-md border border-white/10 text-white hover:bg-white/10",
  };

  // Size Styles
  const sizes = {
    sm: "px-4 py-2 text-[10px] rounded-lg",
    md: "px-8 py-4 text-xs rounded-xl",
    lg: "px-10 py-5 text-sm rounded-2xl",
    icon: "p-3 rounded-xl",
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      disabled={isLoading}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="animate-spin mr-2" size={18} />
      ) : (
        <>
          {children}
          {icon && <span className="ml-2 group-hover:translate-x-1 transition-transform">{icon}</span>}
        </>
      )}
      
      {/* Premium Hover Glow Effect */}
      <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
    </button>
  );
}