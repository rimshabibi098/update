"use client";

import { Coffee, ArrowRight, Play } from "lucide-react";
import Container from "../layout/Container";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#050505]">
      
      {/* 1. Background Elements (Glows & Gradients) */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-yellow-500/10 blur-[150px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-orange-600/5 blur-[120px] rounded-full pointer-events-none" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT CONTENT (7 Columns) */}
          <div className="lg:col-span-7 space-y-8 animate-in fade-in slide-in-from-left duration-1000">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
              </span>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-300">
                Premium Roastery Now Open
              </span>
            </div>

            <h1 className="text-6xl md:text-8xl lg:text-[100px] font-black tracking-tighter leading-[0.9] uppercase">
              BREWING <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-600">
                PERFECTION.
              </span>
            </h1>

            <p className="text-gray-400 text-lg md:text-xl max-w-xl leading-relaxed font-medium">
              Experience the boldest flavors and finest beans. Khan Baba Coffee brings a 
              legacy of taste straight to your cup.
            </p>

            <div className="flex flex-wrap gap-6 pt-4">
              <Link 
                href="/exceptional-taste" 
                className="group bg-yellow-500 hover:bg-yellow-400 text-black font-black py-5 px-10 rounded-2xl transition-all flex items-center gap-3 shadow-[0_0_30px_rgba(234,179,8,0.3)] active:scale-95"
              >
                ORDER NOW 
                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
              </Link>

              <button className="flex items-center gap-4 text-white font-bold group">
                <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                  <Play size={20} fill="currentColor" />
                </div>
                <span className="tracking-widest text-xs uppercase">Watch Story</span>
              </button>
            </div>

            {/* Stats Summary */}
            <div className="pt-12 flex gap-12 border-t border-white/5">
              <HeroStat label="Active Users" value="12K+" />
              <HeroStat label="Elite Blends" value="45+" />
              <HeroStat label="Cafe Outlets" value="08" />
            </div>
          </div>

          {/* RIGHT VISUAL (5 Columns) */}
          <div className="lg:col-span-5 relative hidden lg:block animate-in fade-in zoom-in duration-1000 delay-300">
             {/* Floating Elements */}
             <div className="absolute -top-10 -right-10 p-6 bg-black/40 backdrop-blur-xl border border-white/10 rounded-[2rem] z-20 animate-bounce duration-[3000ms]">
                <Coffee className="text-yellow-500" size={40} />
             </div>

             <div className="relative aspect-[4/5] rounded-[4rem] overflow-hidden border border-white/10 shadow-2xl rotate-2 hover:rotate-0 transition-all duration-700">
                <div className="absolute inset-0 bg-[url('/images/hero-coffee.jpg')] bg-cover bg-center" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
             </div>
          </div>

        </div>
      </Container>
    </section>
  );
}

function HeroStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <h4 className="text-2xl font-black text-white">{value}</h4>
      <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">{label}</p>
    </div>
  );
}