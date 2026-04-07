import { MapPin, Phone, Clock, Navigation } from "lucide-react";

// Metadata for SEO (Next.js 15 App Router Standard)
export const metadata = {
  title: "Pin Location | Khan Baba Coffee",
  description: "Visit our flagship cafe in the heart of the city.",
};

export default function PinLocationPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase">
            Pin Our <span className="text-yellow-500">Spot</span>
          </h1>
          <p className="text-gray-500 max-w-xl mx-auto text-lg">
            High-end coffee deserves a high-end atmosphere. Come visit us at our prime location.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Contact Details (4 Columns) */}
          <div className="lg:col-span-4 space-y-4">
            <LocationCard 
              icon={<MapPin className="text-yellow-500" />}
              title="Our Base"
              desc="Plot 12-C, 2nd Comm Lane, Phase 6, Karachi, Pakistan"
            />
            <LocationCard 
              icon={<Clock className="text-yellow-500" />}
              title="Timing"
              desc="8:00 AM - 2:00 AM (Daily)"
            />
            <LocationCard 
              icon={<Phone className="text-yellow-500" />}
              title="Order / Inquiry"
              desc="+92 21 34567890"
            />
            
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              className="flex items-center justify-center gap-3 w-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-5 rounded-2xl transition-all active:scale-[0.98] mt-6 shadow-lg shadow-yellow-500/20"
            >
              <Navigation size={22} />
              GET LIVE DIRECTIONS
            </a>
          </div>

          {/* Right: Map (8 Columns) */}
          <div className="lg:col-span-8 h-[500px] lg:h-[600px] w-full rounded-[2.5rem] overflow-hidden border border-white/10 relative group">
            {/* Glossy Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none z-10" />
            
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.123456789!2d67.068!3d24.860!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDUxJzM2LjAiTiA2N8KwMDQnMDQuOCJF!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(1.2)" }}
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>

        </div>
      </div>
    </main>
  );
}

// Reusable UI Card for this page
function LocationCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="p-6 rounded-[2rem] bg-gradient-to-br from-white/10 to-transparent border border-white/5 hover:border-yellow-500/30 transition-all duration-500 group">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-black rounded-xl border border-white/10 group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] text-gray-500 font-bold">{title}</h3>
          <p className="text-gray-200 font-medium leading-relaxed">{desc}</p>
        </div>
      </div>
    </div>
  );
}