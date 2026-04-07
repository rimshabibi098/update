"use client";

import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
// import { useCart } from "@/hooks/useCart"; // Aapka custom hook

export default function CartPage() {
  // Mock Data (Jab tak aapka Context ready nahi hota)
  const cartItems = [
    { id: 1, name: "Caramel Macchiato", price: 12.0, quantity: 2, image: "/images/coffee-1.jpg" },
    { id: 2, name: "Dark Roast Blend", price: 15.5, quantity: 1, image: "/images/coffee-2.jpg" },
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = 5.0;
  const total = subtotal + deliveryFee;

  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen bg-[#050505] text-white pt-40 pb-20 flex flex-col items-center justify-center px-6">
        <div className="p-6 bg-white/5 rounded-full mb-6">
          <ShoppingBag size={64} className="text-gray-600" />
        </div>
        <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
        <p className="text-gray-400 mb-8 text-center max-w-sm">
          Looks like you haven't added any "Khan Baba" specials to your cart yet.
        </p>
        <Link href="/exceptional-taste" className="bg-yellow-500 text-black font-bold py-4 px-10 rounded-full hover:bg-yellow-400 transition-all">
          EXPLORE MENU
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#050505] text-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl md:text-6xl font-black mb-12 tracking-tighter">
          YOUR <span className="text-yellow-500">SELECTIONS</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* 1. Items List (8 Columns) */}
          <div className="lg:col-span-8 space-y-6">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center gap-6 p-6 bg-white/5 border border-white/10 rounded-[2rem] group hover:border-yellow-500/30 transition-all">
                {/* Product Image */}
                <div className="relative w-24 h-24 rounded-2xl overflow-hidden bg-black border border-white/10 flex-shrink-0">
                   <div className="absolute inset-0 bg-yellow-500/10" /> {/* Placeholder filter */}
                   {/* <Image src={item.image} alt={item.name} fill className="object-cover" /> */}
                </div>

                {/* Details */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold">{item.name}</h3>
                  <p className="text-yellow-500 font-medium">${item.price.toFixed(2)}</p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-4 bg-black/40 p-2 rounded-xl border border-white/10">
                  <button className="p-1 hover:text-yellow-500 transition-colors"><Minus size={18} /></button>
                  <span className="font-bold min-w-[20px] text-center">{item.quantity}</span>
                  <button className="p-1 hover:text-yellow-500 transition-colors"><Plus size={18} /></button>
                </div>

                {/* Remove */}
                <button className="p-3 text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all">
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>

          {/* 2. Order Summary (4 Columns) */}
          <div className="lg:col-span-4">
            <div className="sticky top-32 p-8 bg-gradient-to-br from-white/10 to-transparent border border-white/10 rounded-[3rem] space-y-6">
              <h3 className="text-2xl font-bold pb-4 border-b border-white/10">Summary</h3>
              
              <div className="space-y-4 text-gray-400">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-white">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="text-white">${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="pt-4 border-t border-white/10 flex justify-between text-xl font-black text-white">
                  <span>Total</span>
                  <span className="text-yellow-500">${total.toFixed(2)}</span>
                </div>
              </div>

              <button className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-black py-5 rounded-2xl transition-all flex items-center justify-center gap-3 shadow-xl shadow-yellow-500/10 group">
                CHECKOUT NOW
                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
              </button>

              <p className="text-[10px] text-center text-gray-600 uppercase tracking-widest font-bold">
                Secure Checkout Powered by Khan Baba Pay
              </p>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}