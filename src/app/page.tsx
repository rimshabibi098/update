import RGBBackground from "@/components/ui/RGBBackground";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";

// Sections
import Hero from "@/components/sections/Hero";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import Taste from "@/components/sections/Taste";
import Experience from "@/components/sections/Experience";
import Testimonials from "@/components/sections/Testimonials";
import Association from "@/components/sections/Association";
import Location from "@/components/sections/Location";

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-black">
      {/* 1. Global Background Effect */}
      <RGBBackground variant="warm">
        
        {/* 2. Navigation */}
        <Navbar />

        {/* 3. Hero Section (First Impression) */}
        <Hero />

        {/* 4. Social Proof / Partnerships (Trust Building) */}
        <Association />

        {/* 5. Menu Highlights (Conversion) */}
        <FeaturedProducts />

        {/* 6. The Sensory Experience (Emotional Hook) */}
        <Taste />

        {/* 7. Atmosphere & Vibe (Brand Story) */}
        <Experience />

        {/* 8. Customer Voices (Validation) */}
        <Testimonials />

        {/* 9. Visit Us (Final CTA) */}
        <Location />

        {/* 10. Footer */}
        <Footer />

      </RGBBackground>
    </main>
  );
}