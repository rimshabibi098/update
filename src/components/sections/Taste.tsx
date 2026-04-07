import { Coffee, Wind, Flame, Star } from "lucide-react";
import Container from "../layout/Container";
import Link from "next/link";

export default function Taste() {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Background Radial Gradient for Depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-yellow-900/10 via-transparent to-transparent pointer-events-none" />

      <Container>
        <div className="flex flex-col items-center text-center mb-20 space-y-4">
          <span className="text-yellow-500 font-bold tracking-[0.4em] uppercase text-xs italic">
            The Sensory Journey
          </span>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none">
            BEYOND <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">THE SIP.</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-lg">
            Every bean tells a story of high altitudes, volcanic soil, and master roasting. 
            We don't just serve coffee; we serve an awakening.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Taste Element 1 */}
          <TasteNode 
            icon={<Wind className="text-yellow-500" size={32} />}
            title="The Aroma"
            desc="Notes of dark chocolate and toasted hazelnuts that fill the room before the first drop hits your lips."
          />

          {/* Taste Element 2 (Center - Featured) */}
          <TasteNode 
            icon={<Flame className="text-orange-500" size={32} />}
            title="The Roast"
            desc="Small-batch precision roasting ensures zero bitterness and maximum oil retention for a velvety finish."
            featured
          />

          {/* Taste Element 3 */}
          <TasteNode 
            icon={<Coffee className="text-yellow-500" size={32} />}
            title="The Body"
            desc="A full-bodied, syrupy texture that coats the palate with a long-lasting, clean aftertaste."
          />
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 flex justify-center">
          <Link 
            href="/exceptional-taste" 
            className="group relative px-12 py-5 bg-white text-black font-black uppercase tracking-widest text-xs rounded-full overflow-hidden hover:text-white transition-colors duration-500"
          >
            <span className="relative z-10">Discover The Secret</span>
            <div className="absolute inset-0 bg-yellow-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

// --- Helper Component ---
function TasteNode({ icon, title, desc, featured }: { icon: any; title: string; desc: string; featured?: boolean }) {
  return (
    <div className={`group p-10 rounded-[3.5rem] transition-all duration-700 ${
      featured 
      ? "bg-gradient-to-b from-yellow-500/10 to-transparent border border-yellow-500/20 scale-105 z-10 shadow-2xl shadow-yellow-500/5" 
      : "hover:bg-white/5 border border-transparent hover:border-white/10"
    }`}>
      <div className="mb-8 flex justify-center group-hover:scale-110 transition-transform duration-500">
        <div className="p-5 rounded-3xl bg-black border border-white/10 shadow-xl group-hover:border-yellow-500/50 transition-colors">
          {icon}
        </div>
      </div>
      <h3 className="text-2xl font-black mb-4 text-white uppercase tracking-tighter">{title}</h3>
      <p className="text-gray-500 leading-relaxed text-sm font-medium group-hover:text-gray-300 transition-colors">
        {desc}
      </p>
      
      {featured && (
        <div className="mt-6 flex justify-center gap-1">
          {[1,2,3,4,5].map(i => <Star key={i} size={12} className="fill-yellow-500 text-yellow-500" />)}
        </div>
      )}
    </div>
  );
}