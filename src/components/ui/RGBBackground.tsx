"use client";

import { cn } from "@/lib/utils";

interface RGBBackgroundProps {
  className?: string;
  children?: React.ReactNode;
  variant?: "warm" | "cold" | "subtle";
}

export default function RGBBackground({ 
  className, 
  children, 
  variant = "warm" 
}: RGBBackgroundProps) {
  
  // Variants define karte hain ke "Khan Baba" ka mood kaisa hoga
  const variants = {
    // Warm: Coffee, Caramel, aur Gold tones
    warm: "from-yellow-900/20 via-orange-900/10 to-black",
    // Cold: Midnight Blue aur Espresso tones
    cold: "from-blue-900/20 via-zinc-900/10 to-black",
    // Subtle: Sirf halki si greyish depth
    subtle: "from-zinc-800/10 via-black to-black",
  };

  return (
    <div className={cn("relative w-full overflow-hidden bg-black", className)}>
      
      {/* 1. Main Animated Gradient Orb (Top Left) */}
      <div className={cn(
        "absolute -top-[10%] -left-[10%] w-[70%] h-[70%] rounded-full blur-[120px] opacity-50 animate-blob",
        variant === "warm" ? "bg-yellow-600/20" : "bg-blue-600/20"
      )} />

      {/* 2. Secondary Animated Gradient Orb (Bottom Right) */}
      <div className={cn(
        "absolute -bottom-[10%] -right-[10%] w-[60%] h-[60%] rounded-full blur-[100px] opacity-30 animate-blob animation-delay-2000",
        variant === "warm" ? "bg-orange-600/20" : "bg-indigo-600/20"
      )} />

      {/* 3. Noise Texture Overlay (Premium feel ke liye) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* 4. Content Wrapper */}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>

      {/* Tailwind Custom Animations (Ise globals.css mein daalna hoga) */}
      <style jsx global>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite alternate;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
}