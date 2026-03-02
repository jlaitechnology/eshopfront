import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import PromotionSection from "@/components/PromotionSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans dark:bg-stone-950">
      <Header />
      <HeroBanner />
      <PromotionSection />
      <FeaturedProducts />
      <Footer />
    </div>
  );
}
