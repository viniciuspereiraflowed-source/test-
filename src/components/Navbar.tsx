import { useState, useEffect } from "react";
import { Sun, Menu, X, ArrowRight, PhoneCall } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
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
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      id="main-navigation-bar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0A0F1A]/90 backdrop-blur-md border-b border-white/10 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          id="nav-logo-btn"
          onClick={() => scrollToSection("hero-section")}
          className="flex items-center gap-2 group cursor-pointer text-left"
        >
          <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/30 group-hover:scale-105 transition-transform duration-300">
            <Sun className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <span className="font-heading font-extrabold text-lg text-white tracking-wider block leading-none">
              SOLARIS<span className="text-orange-500">TECH</span>
            </span>
            <span className="text-[10px] text-orange-400 font-mono tracking-widest uppercase">
              Energia Inteligente
            </span>
          </div>
        </button>

        {/* Desktop Links */}
        <div id="desktop-nav-menu" className="hidden md:flex items-center gap-8">
          <button
            id="nav-link-home"
            onClick={() => scrollToSection("hero-section")}
            className="text-sm font-medium text-stone-300 hover:text-orange-400 hover:translate-y-[-1px] transition-all cursor-pointer"
          >
            Início
          </button>
          <button
            id="nav-link-calculator"
            onClick={() => scrollToSection("solar-calculator-section")}
            className="text-sm font-medium text-stone-300 hover:text-orange-400 hover:translate-y-[-1px] transition-all cursor-pointer"
          >
            Simulador de Economia
          </button>
          <button
            id="nav-link-bento"
            onClick={() => scrollToSection("bento-benefits-section")}
            className="text-sm font-medium text-stone-300 hover:text-orange-400 hover:translate-y-[-1px] transition-all cursor-pointer"
          >
            Benefícios
          </button>
          <button
            id="nav-link-faq"
            onClick={() => scrollToSection("faq-section")}
            className="text-sm font-medium text-stone-300 hover:text-orange-400 hover:translate-y-[-1px] transition-all cursor-pointer"
          >
            Dúvidas Frequentes
          </button>
        </div>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            id="nav-whatsapp-cta"
            href="https://wa.me/5599999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-stone-300 hover:text-white text-sm font-medium transition-colors"
          >
            <PhoneCall className="w-4 h-4 text-orange-400" />
            <span>Falar com Consultor</span>
          </a>
          <button
            id="nav-simulation-cta-btn"
            onClick={() => scrollToSection("solar-calculator-section")}
            className="relative overflow-hidden px-5 py-2.5 rounded-full bg-orange-500 text-white text-sm font-semibold tracking-wide hover:bg-orange-600 active:scale-98 transition-all shadow-md shadow-orange-500/20 group cursor-pointer"
          >
            <span className="relative z-10 flex items-center gap-1.5">
              Simular Economia
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          id="mobile-menu-toggle-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden w-10 h-10 flex items-center justify-center text-white bg-slate-800/80 rounded-xl hover:bg-slate-700 transition-colors cursor-pointer"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden absolute top-full left-0 right-0 bg-[#0A0F1A]/95 backdrop-blur-lg border-b border-white/10 py-6 px-6 shadow-2xl flex flex-col gap-5 animate-in fade-in slide-in-from-top-4 duration-200"
        >
          <button
            id="mob-nav-link-home"
            onClick={() => scrollToSection("hero-section")}
            className="text-left py-2 text-base font-medium text-stone-300 hover:text-white border-b border-white/5"
          >
            Início
          </button>
          <button
            id="mob-nav-link-calculator"
            onClick={() => scrollToSection("solar-calculator-section")}
            className="text-left py-2 text-base font-medium text-[#c0c0c0] hover:text-white border-b border-white/5"
          >
            Simulador de Economia
          </button>
          <button
            id="mob-nav-link-bento"
            onClick={() => scrollToSection("bento-benefits-section")}
            className="text-left py-2 text-base font-medium text-[#c0c0c0] hover:text-white border-b border-white/5"
          >
            Benefícios
          </button>
          <button
            id="mob-nav-link-faq"
            onClick={() => scrollToSection("faq-section")}
            className="text-left py-2 text-base font-medium text-[#c0c0c0] hover:text-white border-b border-white/5"
          >
            Dúvidas Frequentes
          </button>
          <div className="flex flex-col gap-3 pt-2">
            <a
              id="mob-whatsapp-cta"
              href="https://wa.me/5599999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 rounded-xl border border-white/10 text-stone-300 text-sm font-semibold"
            >
              <PhoneCall className="w-4 h-4 text-orange-400" />
              <span>Falar WhatsApp</span>
            </a>
            <button
              id="mob-simulation-cta-btn"
              onClick={() => scrollToSection("solar-calculator-section")}
              className="py-3 rounded-full bg-orange-500 text-white text-sm font-bold tracking-wide shadow-lg text-center"
            >
              Simular Economia
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
