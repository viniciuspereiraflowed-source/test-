import { Sun, MessageCircle, ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Calculator from "./components/Calculator";
import Features from "./components/Features";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div
      id="solar-landing-page"
      className="bg-[#0A0F1A] font-sans text-stone-200 antialiased selection:bg-orange-500 selection:text-white min-h-screen scroll-smooth"
    >
      {/* Translucent Glass Header */}
      <Navbar />

      {/* Hero Section with Jumpshare background video */}
      <Hero
        onSimulateClick={() => scrollToSection("solar-calculator-section")}
        onContactClick={() => scrollToSection("quote-consultation-section")}
      />

      {/* Main Page Flow */}
      <main id="solar-site-content" className="relative">
        
        {/* Interactive Solar Simulation Widget */}
        <Calculator />

        {/* Bento Grid Benefits & Technologies */}
        <Features />

        {/* Informative Frequently Asked Questions and Consultation Form */}
        <Contact />
      </main>

      {/* Corporate Info Footer */}
      <Footer />

      {/* Floating Interactive Conversion Trigger: WhatsApp Direct Call */}
      <a
        id="floating-whatsapp-trigger"
        href="https://wa.me/5599999999999?text=Ol%C3%A1!%20Gostaria%20de%20receber%20um%20estudo%20de%20viabilidade%20solar%20para%20minha%20casa."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/30 hover:scale-[1.08] hover:bg-emerald-400 active:scale-95 transition-all group"
        title="Falar com Especialistas no WhatsApp"
      >
        {/* Pulsing ring animation */}
        <span className="absolute inset-0 rounded-full bg-emerald-500/20 group-hover:animate-ping z-0" />
        <MessageCircle className="w-7 h-7 text-stone-950 relative z-10 font-bold" />
      </a>

      {/* Scroll-to-Top utility button */}
      {showScrollTop && (
        <button
          id="scroll-to-top-utility"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 left-6 z-40 w-11 h-11 bg-slate-900 border border-white/10 hover:border-orange-500 text-stone-300 hover:text-white rounded-xl flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
          aria-label="Voltar ao início"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
