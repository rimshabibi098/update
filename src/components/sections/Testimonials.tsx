import { Star, Quote, User, MessageSquare } from "lucide-react";
import Container from "../layout/Container";

const testimonials = [
  {
    id: 1,
    name: "Zain Ahmed",
    role: "Coffee Enthusiast",
    content: "The Caramel Macchiato here is literally a masterpiece. The vibe is unmatched in the city.",
    rating: 5
  },
  {
    id: 2,
    name: "Sara Malik",
    role: "Digital Nomad",
    content: "Best place to work from. High-speed internet and the 'Exceptional Taste' blend keep me going.",
    rating: 5
  },
  {
    id: 3,
    name: "Hamza Ali",
    role: "Frequent Visitor",
    content: "Khan Baba isn't just a cafe; it's an emotion. Their roasting process is clearly superior.",
    rating: 4
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Decorative Background Icon */}
      <MessageSquare className="absolute -bottom-10 -right-10 w-64 h-64 text-white/5 -rotate-12 pointer-events-none" />

      <Container>
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <span className="text-yellow-500 font-bold tracking-[0.4em] uppercase text-[10px] italic">
            The Community
          </span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase">
            VOICES OF <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-600">OUR TRIBE.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div 
              key={item.id}
              className="group p-8 rounded-[3rem] bg-white/[0.03] border border-white/10 hover:border-yellow-500/30 transition-all duration-500 relative"
            >
              {/* Quote Icon */}
              <Quote className="text-yellow-500/20 mb-6 group-hover:text-yellow-500/40 transition-colors" size={40} />
              
              <div className="space-y-6">
                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-yellow-500 text-yellow-500" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-gray-400 leading-relaxed italic text-sm md:text-base">
                  "{item.content}"
                </p>

                {/* User Info */}
                <div className="pt-6 border-t border-white/5 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-yellow-500/20 to-transparent flex items-center justify-center border border-white/10 group-hover:border-yellow-500 transition-colors">
                    <User size={20} className="text-gray-500 group-hover:text-black" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">{item.name}</h4>
                    <p className="text-[10px] text-gray-600 uppercase tracking-widest font-bold">{item.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Reviews Button */}
        <div className="mt-16 text-center">
          <a 
            href="/reviews" 
            className="text-xs font-black tracking-[0.3em] text-gray-500 hover:text-yellow-500 transition-colors uppercase border-b border-transparent hover:border-yellow-500 pb-1"
          >
            Read All 500+ Reviews
          </a>
        </div>
      </Container>
    </section>
  );
}