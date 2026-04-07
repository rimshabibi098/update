import { MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import Container from "../layout/Container";
import Link from "next/link";

export default function Location() {
  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-yellow-500/5 blur-[100px] rounded-full -translate-y-1/2" />

      <Container>
        <div className="flex flex-col lg:flex-row gap-12 items-stretch">
          
          {/* 1. INFO CARD (Left) */}
          <div className="flex-1 bg-white/[0.03] border border-white/10 rounded-[3rem] p-8 md:p-12 space-y-10 animate-in fade-in slide-in-from-left duration-700">
            <div>
              <span className="text-yellow-500 font-bold tracking-[0.3em] uppercase text-xs">Visit Us</span>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter mt-4 leading-tight uppercase">
                Find Your <br /> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-600">Sanctuary</span>
              </h2>
            </div>

            <div className="space-y-8">
              <LocationDetail 
                icon={<MapPin size={24} className="text-yellow-500" />} 
                title="Our Address" 
                value="Shop 42, Coffee Boulevard, Blue Area, Islamabad" 
              />
              <LocationDetail 
                icon={<Clock size={24} className="text-yellow-500" />} 
                title="Opening Hours" 
                value="08:00 AM - 12:00 AM Daily" 
              />
              <LocationDetail 
                icon={<Phone size={24} className="text-yellow-500" />} 
                title="Contact & Booking" 
                value="+92 300 1234567" 
              />
            </div>

            <Link 
              href="/pin-location" 
              className="inline-flex items-center gap-3 text-white font-bold group border-b-2 border-yellow-500 pb-2 hover:text-yellow-500 transition-all w-fit uppercase tracking-widest text-xs"
            >
              GET FULL DIRECTIONS <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </div>

          {/* 2. MAP PREVIEW (Right) */}
          <div className="flex-1 relative min-h-[400px] rounded-[3rem] overflow-hidden border border-white/10 group">
             {/* Replace this div with an <iframe> or Google Maps component */}
             <div className="absolute inset-0 bg-[url('/images/map-dark.jpg')] bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700" />
             <div className="absolute inset-0 bg-yellow-500/10 mix-blend-overlay" />
             
             {/* Center Marker Overlay */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  <div className="absolute -inset-4 bg-yellow-500 rounded-full blur-xl opacity-40 animate-pulse" />
                  <div className="relative bg-black border-2 border-yellow-500 p-4 rounded-2xl shadow-2xl">
                    <MapPin className="text-yellow-500" size={32} />
                  </div>
                </div>
             </div>

             {/* Bottom Label */}
             <div className="absolute bottom-6 left-6 right-6 p-4 bg-black/60 backdrop-blur-md border border-white/10 rounded-2xl">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-yellow-500">Live Status</p>
                <p className="text-sm font-bold text-white">Cafe is currently busy • 15 min wait</p>
             </div>
          </div>

        </div>
      </Container>
    </section>
  );
}

// --- Helper Component ---
function LocationDetail({ icon, title, value }: { icon: any, title: string, value: string }) {
  return (
    <div className="flex items-start gap-5 group">
      <div className="mt-1 p-3 bg-white/5 rounded-xl border border-white/5 group-hover:bg-yellow-500 group-hover:text-black transition-all duration-500">
        {icon}
      </div>
      <div>
        <h4 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-1">{title}</h4>
        <p className="text-lg font-bold text-gray-200 group-hover:text-white transition-colors">{value}</p>
      </div>
    </div>
  );
}