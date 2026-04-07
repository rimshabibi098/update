import { Coffee, Sparkles, ShieldCheck, Heart, Zap } from "lucide-react";

export const metadata = {
  title: "The Satisfactory Experience | Khan Baba Coffee",
  description: "Beyond the cup: Discover the ultimate satisfaction in every sip.",
};

export default function SatisfactoryPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* 1. Big Visual Header */}
        <div className="relative text-center mb-32 animate-in fade-in zoom-in duration-1000">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-yellow-500/20 blur-[120px] rounded-full -z-10" />
          <span className="text-yellow-500 font-bold tracking-[0.4em] uppercase text-xs mb-4 block">
            Pure Bliss
          </span>
          <h1 className="text-6xl md:text-[8rem] font-black tracking-tighter leading-none uppercase">
            Satis<span className="text-transparent bg-clip-text bg-gradient-to-b from-yellow-400 to-orange-700 font-outline-2">factory.</span>
          </h1>
          <p className="text-gray-400 text-lg mt-8 max-w-2xl mx-auto leading-relaxed">
            Satisfaction isn't just a promise; it's our DNA. From the first aroma to the last drop, we ensure an experience that lingers in your soul.
          </p>
        </div>

        {/* 2. The Satisfaction Pillars (Interactive Cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-32">
          
          <ExperienceCard 
            title="The Aroma Therapy" 
            number="01"
            desc="Our beans release a scent profile that instantly triggers relaxation and focus. It's the first step to true satisfaction."
            icon={<Sparkles className="text-yellow-500" />}
          />

          <ExperienceCard 
            title="Precision Brewing" 
            number="02"
            desc="Every cup is brewed at exactly 92°C with 9-bar pressure. Science meets art for that perfect, consistent taste."
            icon={<Zap className="text-yellow-500" />}
          />

          <ExperienceCard 
            title="Ethical Comfort" 
            number="03"
            desc="Knowing your coffee is 100% fair-trade and organic makes every sip feel even better. Satisfaction with a conscience."
            icon={<ShieldCheck className="text-yellow-500" />}
          />

          <ExperienceCard 
            title="The Gold Vibe" 
            number="04"
            desc="The ambient lighting, the dark decor, and the premium seating—we've crafted a space where time slows down."
            icon={<Heart className="text-yellow-500" />}
          />

        </div>

        {/* 3. Satisfaction Quote Section */}
        <div className="relative p-12 md:p-24 rounded-[4rem] bg-gradient-to-br from-white/5 to-transparent border border-white/10 text-center overflow-hidden">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-yellow-500/10 blur-3xl" />
          
          <h2 className="text-3xl md:text-5xl font-serif italic mb-8 leading-tight">
            "At Khan Baba, we don't sell coffee. <br className="hidden md:block" /> 
            We provide a 15-minute escape from the world."
          </h2>
          
          <div className="flex items-center justify-center gap-4">
             <div className="h-px w-12 bg-yellow-500" />
             <p className="text-yellow-500 font-bold tracking-widest uppercase text-sm">The Founders Creed</p>
             <div className="h-px w-12 bg-yellow-500" />
          </div>
        </div>

      </div>
    </main>
  );
}

// --- Helper Component ---

function ExperienceCard({ title, desc, number, icon }: any) {
  return (
    <div className="group p-10 rounded-[3rem] bg-white/[0.03] border border-white/5 hover:border-yellow-500/30 transition-all duration-700 relative overflow-hidden">
      <div className="absolute top-8 right-8 text-6xl font-black text-white/5 group-hover:text-yellow-500/10 transition-colors">
        {number}
      </div>
      
      <div className="mb-6 p-4 bg-black w-fit rounded-2xl border border-white/10 group-hover:border-yellow-500/50 transition-colors">
        {icon}
      </div>
      
      <h3 className="text-3xl font-bold mb-4 group-hover:text-yellow-500 transition-colors">{title}</h3>
      <p className="text-gray-500 leading-relaxed max-w-sm group-hover:text-gray-300 transition-colors">
        {desc}
      </p>
    </div>
  );
}