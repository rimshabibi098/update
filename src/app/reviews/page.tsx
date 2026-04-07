import { ThumbsUp, Star, MessageSquare, Quote, User } from "lucide-react";

export const metadata = {
  title: "Customer Reviews | Khan Baba Coffee",
  description: "Read what our community has to say about the Khan Baba experience.",
};

export default function ReviewsPage() {
  // Mock Data (Real app mein ye API ya Database se aayega)
  const reviews = [
    { id: 1, name: "Zain Ahmed", rating: 5, comment: "The Caramel Macchiato is literally out of this world. The aroma alone is worth the visit!", date: "2 days ago" },
    { id: 2, name: "Sara Malik", rating: 5, comment: "Best aesthetic cafe in town. The dark theme and the lighting make it the perfect spot for work.", date: "1 week ago" },
    { id: 3, name: "Hamza Ali", rating: 4, comment: "Great coffee, but the 'Exceptional Taste' blend is what keeps me coming back every morning.", date: "3 days ago" },
    { id: 4, name: "Ayesha Khan", rating: 5, comment: "I've tried many cafes globally, but Khan Baba's roasting process is truly unique and bold.", date: "5 days ago" },
    { id: 5, name: "Omar Sheikh", rating: 5, comment: "The staff is professional and the vibe is unmatched. A 10/10 experience every time.", date: "1 month ago" },
    { id: 6, name: "Maria Jan", rating: 4, comment: "Love the packaging and the attention to detail. The cart experience was super smooth!", date: "2 weeks ago" },
  ];

  return (
    <main className="min-h-screen bg-[#050505] text-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="text-center mb-20 space-y-4 animate-in fade-in zoom-in duration-700">
          <div className="flex justify-center gap-1 mb-4">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} size={20} className="fill-yellow-500 text-yellow-500" />
            ))}
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase">
            Voices of <span className="text-yellow-500 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-600">Our Tribe</span>
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg font-medium">
            Join the thousands of coffee lovers who have made Khan Baba their daily ritual.
          </p>
        </div>

        {/* Reviews Masonry-style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div 
              key={review.id} 
              className="relative p-8 rounded-[2.5rem] bg-white/5 border border-white/10 hover:border-yellow-500/40 transition-all duration-500 group overflow-hidden"
            >
              {/* Decorative Quote Icon */}
              <Quote className="absolute -top-4 -right-4 w-24 h-24 text-white/5 group-hover:text-yellow-500/10 transition-colors" />

              <div className="flex flex-col h-full space-y-6">
                {/* Rating */}
                <div className="flex gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-yellow-500 text-yellow-500" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-gray-300 leading-relaxed italic relative z-10">
                  "{review.comment}"
                </p>

                {/* User Info */}
                <div className="pt-6 border-t border-white/5 flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-yellow-500/20 to-orange-500/20 flex items-center justify-center border border-white/10 group-hover:border-yellow-500/50 transition-colors">
                    <User size={20} className="text-gray-400 group-hover:text-yellow-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{review.name}</h4>
                    <span className="text-xs text-gray-500 uppercase tracking-widest">{review.date}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA: Add Review */}
        <div className="mt-24 text-center p-12 rounded-[3rem] border border-dashed border-white/20 bg-white/[0.02]">
          <h2 className="text-2xl font-bold mb-2 text-gray-300">Have a story to share?</h2>
          <p className="text-gray-500 mb-8">We value every feedback that helps us perfect our brew.</p>
          <button className="inline-flex items-center gap-3 bg-white text-black font-extrabold py-4 px-10 rounded-full hover:bg-yellow-500 transition-all active:scale-95 shadow-xl">
            <MessageSquare size={20} />
            LEAVE A REVIEW
          </button>
        </div>

      </div>
    </main>
  );
}