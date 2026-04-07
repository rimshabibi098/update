"use client";

import Image from "next/image";
import { ShoppingCart, Star, Plus, Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import Button from "./Button"; // Humara pehle wala Button component

interface ProductCardProps {
  id: string | number;
  name: string;
  price: number;
  image: string;
  category: string;
  rating?: number;
  className?: string;
}

export default function ProductCard({
  name,
  price,
  image,
  category,
  rating = 5.0,
  className
}: ProductCardProps) {
  return (
    <div className={cn(
      "group relative bg-white/[0.02] border border-white/5 rounded-[3rem] p-5 transition-all duration-700 hover:bg-white/[0.05] hover:border-yellow-500/20 hover:-translate-y-2",
      className
    )}>
      
      {/* 1. Image & Overlay Actions */}
      <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-zinc-900 mb-6">
        {/* Badge */}
        <div className="absolute top-5 left-5 z-20 bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full">
          <p className="text-[9px] font-black uppercase tracking-widest text-yellow-500">{category}</p>
        </div>

        {/* Wishlist Button */}
        <button className="absolute top-5 right-5 z-20 p-2 rounded-full bg-black/20 backdrop-blur-sm text-white hover:bg-yellow-500 hover:text-black transition-all">
          <Heart size={16} />
        </button>

        {/* Product Image */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
        {/* Replace with <Image /> tag when you have real assets */}
        <div className="w-full h-full bg-[url('/images/coffee-placeholder.jpg')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" />

        {/* Hover: Quick Add Button */}
        <div className="absolute inset-x-5 bottom-5 z-20 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          <Button variant="primary" className="w-full shadow-2xl" icon={<Plus size={18} />}>
            Quick Add
          </Button>
        </div>
      </div>

      {/* 2. Content Info */}
      <div className="px-2 space-y-3">
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-bold text-white tracking-tight leading-tight group-hover:text-yellow-500 transition-colors">
            {name}
          </h3>
          <div className="flex items-center gap-1 bg-yellow-500/10 px-2 py-0.5 rounded-md">
            <Star size={12} className="fill-yellow-500 text-yellow-500" />
            <span className="text-[10px] font-black text-yellow-500">{rating}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Price</span>
            <p className="text-2xl font-black text-white tracking-tighter">
              ${price.toFixed(2)}
            </p>
          </div>
          
          {/* Subtle Cart Icon for Mobile/Non-hover */}
          <div className="lg:hidden p-3 bg-white/5 rounded-2xl border border-white/10">
            <ShoppingCart size={18} className="text-yellow-500" />
          </div>
        </div>
      </div>

      {/* Background Decorative Glow */}
      <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-yellow-500/10 blur-[50px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}