import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { TopProductsSection } from "@/components/TopProductsSection";
import { AboutSliderSection } from "@/components/AboutSliderSection";
import { ServicesSection } from "@/components/ServicesSection";
import { StoreHoursSection } from "@/components/StoreHoursSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <Header />
      <main className="flex-1 bg-black">
        <HeroSection />
        <TopProductsSection />
        <AboutSliderSection />
        <ServicesSection />
        <StoreHoursSection />
        <ReviewsSection />
      </main>
      <Footer />
    </div>
  );
}
