import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

// Providers
import { CartProvider } from "@/context/CartContext";

// Components
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";

// Fonts Setup
const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter", 
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "700", "900"],
});

// SEO Metadata
export const metadata: Metadata = {
  title: "Khan Baba Coffee | The Exceptional Taste",
  description: "Experience the premium craft of roasting. From bean to cup, we deliver excellence in every sip.",
  keywords: ["Coffee", "Espresso", "Premium Cafe", "Khan Baba", "Specialty Coffee"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${montserrat.variable} antialiased bg-black text-white selection:bg-yellow-500 selection:text-black`}
      >
        {/* Cart Context pure app ko wrap kar raha hai */}
        <CartProvider>
          
          <div className="flex flex-col min-h-screen">
            {/* 1. Navbar ko ab active kar diya hai */}
            <Navbar /> 
            
            <main className="flex-grow">
              {children}
            </main>

            {/* 2. Footer ko bhi active kar diya hai */}
            <Footer />
          </div>

        </CartProvider>
      </body>
    </html>
  );
}