import Footer from "@/components/landing/Footer";
import HeroSection from "@/components/landing/HeroSection";
import HomeSections from "@/components/landing/HomeSections";
import Navbar from "@/components/landing/Navbar";

export default function HomePage() {
  return (
    <main className="relative">
      <Navbar />
      <HeroSection />
      <HomeSections />
      <Footer />
    </main>
  );
}
