import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  variant?: "glass" | "solid" | "outline";
}

export default function Card({ 
  children, 
  className, 
  hoverEffect = true, 
  variant = "glass" 
}: CardProps) {
  
  const variants = {
    glass: "bg-white/[0.03] backdrop-blur-md border-white/10",
    solid: "bg-zinc-900 border-zinc-800",
    outline: "bg-transparent border-white/10 hover:border-yellow-500/50",
  };

  return (
    <div
      className={cn(
        "relative rounded-[2.5rem] border p-6 transition-all duration-500 overflow-hidden group",
        variants[variant],
        hoverEffect && "hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]",
        className
      )}
    >
      {/* Subtle Inner Glow on Hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

// --- Sub-Components for cleaner structure ---

export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mb-4", className)}>{children}</div>;
}

export function CardContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("space-y-2", className)}>{children}</div>;
}

export function CardFooter({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mt-6 pt-4 border-t border-white/5", className)}>{children}</div>;
}