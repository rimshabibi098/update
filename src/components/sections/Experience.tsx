import { Sparkles, CupSoda, Moon, Trophy } from "lucide-react";
import Container from "../layout/Container";
import Link from "next/link";

export default function Experience() {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute -left-20 top-0 w-96 h-96 bg-yellow-500/5 blur-[120px] rounded-full pointer-events-none" />
      
      <Container>
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* 1. Visual Side (Left) */}
          <div className="flex-1 relative group w-full">
            <div className="absolute -inset-2 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-[3rem] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative aspect-[4/5] md:aspect-video lg:aspect-square rounded-[2.5rem] overflow-hidden border border-white/10 bg-zinc-900">
              {/* Replace with a high-quality interior or steam coffee image */}
              <div className="absolute inset-0 bg-[url('/images/experience-bg.jpg')] bg-cover bg-center transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              
              {/* Floating Badge */}
              <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl flex items-center gap-4 animate-in fade-in slide-in-from-bottom duration-1000">
                <div className="h-12 w-12 rounded-full bg-yellow-500 flex items-center justify-center text-black">
                  <Trophy size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-yellow-500 uppercase tracking-widest">Award Winning</p>
                  <p className="text-sm font-medium">Voted #1 Aesthetic Cafe 2024</p>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Content Side (Right) */}
          <div className="flex-1 space-y-10">
            <div className="space-y-4">
              <span className="text-yellow-500 font-bold tracking-[0.3em] uppercase text-xs italic">
                Beyond the Cup
              </span>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-tight">
                A SENSORY <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-600">
                  REVELATION.
                </span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                Khan Baba isn't just about the caffeine; it’s about the silence between the sips. 
                We’ve designed an atmosphere where luxury meets comfort.
              </p>
            </div>

            {/* Feature List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ExperienceFeature 
                icon={<Sparkles size={20} />} 
                title="Premium Vibes" 
                desc="Curated playlists and ambient lighting." 
              />
              <ExperienceFeature 
                icon={<Moon size={20} />} 
                title="Late Night" 
                desc="Open until 2 AM for the night owls." 
              />
            </div>

            {/* CTA */}
            <div className="pt-6">
              <Link 
                href="/satisfactory" 
                className="inline-flex items-center gap-4 bg-white text-black font-black py-5 px-10 rounded-full hover:bg-yellow-500 transition-all active:scale-95 group"
              >
                THE FULL EXPERIENCE
                <div className="w-8 h-px bg-black group-hover:w-12 transition-all"></div>
              </Link>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}

// Sub-component for small features
function ExperienceFeature({ icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
    <div className="flex gap-4 group">
      <div className="shrink-0 w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-yellow-500 group-hover:bg-yellow-500 group-hover:text-black transition-all">
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-white text-sm uppercase tracking-wide">{title}</h4>
        <p className="text-xs text-gray-500 mt-1 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}