"use client";

import { ShoppingCart, Star, ArrowRight } from "lucide-react";
import Container from "../layout/Container";
import Link from "next/link";

const products = [
  {
    id: 1,
    name: "Golden Crema Espresso",
    price: 12.0,
    rating: 5,
    tag: "Best Seller",
    image: "/images/coffee-1.jpg",
  },
  {
    id: 2,
    name: "Midnight Velvet Latte",
    price: 14.5,
    rating: 4.8,
    tag: "New Arrival",
    image: "/images/coffee-2.jpg",
  },
  {
    id: 3,
    name: "Caramel Cloud Macchiato",
    price: 11.0,
    rating: 5,
    tag: "Signature",
    image: "/images/coffee-3.jpg",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-orange-600/5 blur-[120px] rounded-full pointer-events-none" />

      <Container>
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="space-y-4">
            <span className="text-yellow-500 font-bold tracking-[0.3em] uppercase text-xs italic">
              Menu Highlights
            </span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none">
              EXCEPTIONAL <br /> <span className="text-white/20 font-outline-1 italic">SELECTIONS</span>
            </h2>
          </div>
          <Link 
            href="/exceptional-taste" 
            className="group flex items-center gap-2 text-yellow-500 font-bold tracking-widest text-sm uppercase hover:text-white transition-colors"
          >
            View Full Menu <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div 
              key={product.id}
              className="group relative bg-white/[0.03] border border-white/10 rounded-[3rem] p-6 hover:border-yellow-500/40 transition-all duration-500 overflow-hidden"
            >
              {/* Product Tag */}
              <div className="absolute top-8 left-8 z-10 bg-yellow-500 text-black text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                {product.tag}
              </div>

              {/* Image Container */}
              <div className="relative aspect-square rounded-[2.5rem] overflow-hidden bg-black mb-8">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                {/* Replace with <Image /> when you have real assets */}
                <div className="w-full h-full bg-zinc-900 group-hover:scale-110 transition-transform duration-700" />
                
                {/* Quick Add Button */}
                <button className="absolute bottom-6 right-6 z-20 w-14 h-14 bg-white text-black rounded-2xl flex items-center justify-center hover:bg-yellow-500 transition-all active:scale-95 shadow-2xl translate-y-20 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 duration-500">
                  <ShoppingCart size={22} />
                </button>
              </div>

              {/* Product Info */}
              <div className="space-y-4 px-2">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold group-hover:text-yellow-500 transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star size={14} className="fill-current" />
                    <span className="text-xs font-bold text-white">{product.rating}</span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center pt-2">
                  <p className="text-2xl font-black tracking-tighter text-white">
                    ${product.price.toFixed(2)}
                  </p>
                  <span className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold">
                    Pure Arabica
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}