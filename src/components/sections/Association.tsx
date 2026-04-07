import { Handshake, ShieldCheck, Globe, Award } from "lucide-react";
import Container from "../layout/Container";

const partnerLogos = [
  { name: "Global Roast", id: 1 },
  { name: "Eco Farmers", id: 2 },
  { name: "Elite Brews", id: 3 },
  { name: "Coffee Guild", id: 4 },
  { name: "Pure Beans", id: 5 },
  { name: "Urban Roasters", id: 6 },
];

export default function Association() {
  return (
    <section className="py-24 bg-[#080808] border-y border-white/5 relative overflow-hidden">
      {/* Background Subtle Glow */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-yellow-500/5 blur-[120px] rounded-full pointer-events-none" />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Text Content (5 Columns) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-yellow-500 font-bold tracking-[0.3em] uppercase text-xs italic">
                Our Network
              </span>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-none">
                TRUSTED <br /> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-600">
                  PARTNERS.
                </span>
              </h2>
              <p className="text-gray-400 leading-relaxed text-lg">
                We collaborate with the world’s most ethical farmers and award-winning roasters to bring 
                unmatched quality to Khan Baba’s community.
              </p>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center gap-3 text-sm font-bold text-gray-300">
                <ShieldCheck className="text-yellow-500" size={20} /> Certified Organic
              </div>
              <div className="flex items-center gap-3 text-sm font-bold text-gray-300">
                <Globe className="text-yellow-500" size={20} /> Direct Trade
              </div>
            </div>
          </div>

          {/* Right Side: Partners Grid (7 Columns) */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {partnerLogos.map((partner) => (
                <div 
                  key={partner.id}
                  className="h-32 flex items-center justify-center rounded-3xl bg-white/[0.03] border border-white/5 hover:border-yellow-500/30 hover:bg-yellow-500/5 transition-all duration-500 group cursor-pointer"
                >
                  {/* Yahan aap partner ka logo dalenge <Image /> ke saath */}
                  <span className="text-gray-600 group-hover:text-yellow-500 font-black uppercase tracking-widest text-xs transition-colors">
                    {partner.name}
                  </span>
                </div>
              ))}
              
              {/* Join Association Card */}
              <div className="h-32 flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 hover:border-yellow-500/50 transition-all group cursor-pointer">
                <Handshake size={24} className="text-gray-700 group-hover:text-yellow-500 mb-2" />
                <span className="text-[10px] font-bold text-gray-600 uppercase tracking-widest group-hover:text-white">
                  Join Us
                </span>
              </div>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}