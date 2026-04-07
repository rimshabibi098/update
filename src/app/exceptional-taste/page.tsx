import { Coffee, Flame, Droplets, Star, ChevronRight } from "lucide-react";
import Image from "next/image";

export const metadata = {
  title: "Exceptional Taste | Khan Baba Coffee",
  description: "Discover the secret behind our award-winning roasting and brewing process.",
};

export default function ExceptionalTastePage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* 1. Hero Section: The Art of Taste */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
            <div className="inline-block px-4 py-1 rounded-full border border-yellow-500/30 bg-yellow-500/5 text-yellow-500 text-xs font-bold tracking-[0.2em] uppercase">
              The Gold Standard
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none">
              EXCEPTIONAL <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-600">
                TASTE.
              </span>
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed max-w-md">
              At Khan Baba, taste isn't just a sense—it's an obsession. We source only the top 1% of Arabica beans, roasted to perfection.
            </p>
          </div>
          
          <div className="relative group animate-in fade-in zoom-in duration-1000">
            <div className="absolute -inset-4 bg-yellow-500/20 blur-3xl rounded-full opacity-50 group-hover:opacity-80 transition-opacity" />
            <div className="relative aspect-square rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl">
              {/* Replace with your high-res coffee splash image */}
              <div className="absolute inset-0 bg-[url('/images/coffee-splash.jpg')] bg-cover bg-center group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8">
                <p className="text-sm font-bold tracking-widest text-yellow-500">SIGNATURE BLEND 2024</p>
                <p className="text-2xl font-black">THE DARK REVELATION</p>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Three Pillars of Quality */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          <TastePillar 
            icon={<Flame size={32} />} 
            title="Master Roasting" 
            desc="Slow-roasted in small batches to preserve the delicate oils and bold aromas."
          />
          <TastePillar 
            icon={<Droplets size={32} />} 
            title="Pure Extraction" 
            desc="9-bar pressure extraction ensuring every drop is packed with intense flavor."
          />
          <TastePillar 
            icon={<Star size={32} />} 
            title="Elite Selection" 
            desc="Hand-picked cherries from high-altitude estates across the coffee belt."
          />
        </div>

        {/* 3. The "Taste Profile" Interactive Section */}
        <div className="bg-white/5 border border-white/10 rounded-[4rem] p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-yellow-500/5 blur-[100px] -z-10" />
          
          <div className="max-w-2xl">
            <h2 className="text-4xl font-black mb-8 italic">"A journey from the first sip to the last lingering note."</h2>
            
            <div className="space-y-6">
              <ProfileBar label="Aroma Intensity" width="95%" />
              <ProfileBar label="Body & Texture" width="88%" />
              <ProfileBar label="Acidity Level" width="40%" />
              <ProfileBar label="Sweetness" width="75%" />
            </div>

            <button className="mt-12 group flex items-center gap-4 bg-white text-black font-black py-5 px-10 rounded-full hover:bg-yellow-500 transition-all active:scale-95">
              EXPLORE FULL MENU <ChevronRight className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>

      </div>
    </main>
  );
}

// --- Helper Components ---

function TastePillar({ icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
    <div className="p-10 rounded-[3rem] bg-gradient-to-b from-white/5 to-transparent border border-white/5 hover:border-yellow-500/30 transition-all duration-500 group">
      <div className="text-yellow-500 mb-6 group-hover:scale-110 transition-transform duration-500 origin-left">
        {icon}
      </div>
      <h3 className="text-2xl font-bold mb-4">{title}</h3>
      <p className="text-gray-500 leading-relaxed group-hover:text-gray-300 transition-colors">{desc}</p>
    </div>
  );
}

function ProfileBar({ label, width }: { label: string, width: string }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm font-bold uppercase tracking-widest text-gray-400">
        <span>{label}</span>
        <span className="text-yellow-500">{width}</span>
      </div>
      <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-yellow-600 to-yellow-400 rounded-full" 
          style={{ width: width }} 
        />
      </div>
    </div>
  );
}