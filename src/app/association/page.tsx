import { Handshake, Globe, Award, ShieldCheck } from "lucide-react";
import Image from "next/image";

export const metadata = {
  title: "Our Associations | Khan Baba Coffee",
  description: "Global partners and local farmers that make Khan Baba Coffee exceptional.",
};

export default function AssociationPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="max-w-3xl mb-20 animate-in fade-in slide-in-from-bottom duration-1000">
          <span className="text-yellow-500 font-bold tracking-[0.3em] uppercase text-sm italic">
            Network & Partnerships
          </span>
          <h1 className="text-5xl md:text-7xl font-black mt-4 leading-tight tracking-tighter">
            GLOBAL <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-600">
              ASSOCIATIONS
            </span>
          </h1>
          <p className="text-gray-400 text-lg mt-6 leading-relaxed">
            We don't just brew coffee; we build relationships. From ethical sourcing with local farmers 
            to collaborations with international roasting experts, our network ensures the "Khan Baba" quality.
          </p>
        </div>

        {/* Stats / Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-24">
          <FeatureCard icon={<Globe />} title="Global Sourcing" desc="Direct trade with 15+ countries" />
          <FeatureCard icon={<Handshake />} title="Fair Trade" desc="Supporting 200+ local farmers" />
          <FeatureCard icon={<Award />} title="Certified" desc="SCA Approved Quality Standards" />
          <FeatureCard icon={<ShieldCheck />} title="Verified" desc="100% Organic & Traceable" />
        </div>

        {/* Partners Showcase Section */}
        <div className="space-y-12">
          <h2 className="text-3xl font-bold border-l-4 border-yellow-500 pl-6 uppercase tracking-widest text-gray-200">
            Official Partners
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* Mock Partners - Replace with real logo paths in public/images */}
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div 
                key={i} 
                className="group relative h-40 bg-white/5 border border-white/10 rounded-[2rem] flex items-center justify-center p-8 hover:bg-yellow-500/10 hover:border-yellow-500/50 transition-all duration-500 cursor-pointer overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                {/* Placeholder for Logo */}
                <span className="text-gray-600 group-hover:text-yellow-500 font-black text-xl tracking-widest uppercase transition-colors">
                  Partner {i}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-32 p-12 rounded-[3rem] bg-gradient-to-br from-yellow-500 to-orange-700 text-black flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-4xl font-black leading-tight">WANT TO <br />ASSOCIATE WITH US?</h2>
            <p className="font-medium mt-2 opacity-80">Join the Khan Baba family and grow your brand globally.</p>
          </div>
          <button className="bg-black text-white px-10 py-5 rounded-full font-bold hover:scale-110 transition-transform shadow-2xl active:scale-95 whitespace-nowrap">
            BECOME A PARTNER
          </button>
        </div>

      </div>
    </main>
  );
}

// Sub-component for Stats
function FeatureCard({ icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
    <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/5 hover:border-white/20 transition-all group">
      <div className="w-14 h-14 rounded-2xl bg-yellow-500/10 flex items-center justify-center text-yellow-500 mb-6 group-hover:bg-yellow-500 group-hover:text-black transition-all duration-500">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-sm text-gray-500 font-medium leading-relaxed">{desc}</p>
    </div>
  );
}