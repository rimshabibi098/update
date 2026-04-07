import { cn } from "@/lib/utils"; // Tailwind class merger utility

interface ContainerProps {
  children: React.ReactNode;
  className?: string; // Additional classes pass karne ke liye
}

export default function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={cn(
        // 1. Max-width set karta hai (e.g., 1280px)
        "max-w-7xl",
        // 2. Content ko screen ke center mein lata hai
        "mx-auto",
        // 3. Mobile screens par side se thori jagah (padding) chorhta hai
        "px-4 md:px-6 lg:px-8",
        // 4. Poori width cover karta hai agar screen choti ho
        "w-full",
        // 5. Custom classes allow karta hai
        className
      )}
    >
      {children}
    </div>
  );
}