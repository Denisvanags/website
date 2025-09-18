import Navigation from "./components/Navigation";
import PortfolioSection from "./components/PortfolioSection";
import ServicesSection from "./components/ServicesSection";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import HeroSection from "./components/HeroSection"; // 👈 new

export default function App() {
  return (
    <div className="min-h-screen relative bg-black">
      {/* Navigation */}
      <Navigation />

      {/* Main Sections */}
      <main>
        <HeroSection />  {/* 👈 your new hero */}
        <PortfolioSection />
        <ServicesSection />
        <AboutSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-white/10 py-8 relative z-10">
        <div className="max-w-7xl mx-auto px-6 text-center text-white/60">
          <p>&copy; 2025 D&O Collective. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
