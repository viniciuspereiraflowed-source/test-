import { Sun, ShieldCheck, HelpCircle, Phone, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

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
    <footer id="solar-site-footer" className="bg-[#0A0F1A] border-t border-white/10 pt-16 pb-8 text-stone-400 text-sm">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10 items-start mb-12">
        {/* Leftmost Col: Logo & Pitch (Spans 4) */}
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => scrollToSection("hero-section")}>
            <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/30">
              <Sun className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-heading font-extrabold text-white tracking-wider block leading-none text-base">
                SOLARIS<span className="text-orange-500">TECH</span>
              </span>
              <span className="text-[10px] text-orange-400 font-mono tracking-widest uppercase">
                Energia Inteligente
              </span>
            </div>
          </div>
          <p className="text-xs text-stone-450 leading-relaxed max-w-sm pt-2">
            Engenharia qualificada de ponta a ponta. Garantimos o desenvolvimento integral do seu sistema solar, desde a aprovação junto à distribuidora local até o suporte preventivo pós-ativação.
          </p>
        </div>

        {/* Center-Left Col: Navigation Links (Spans 3) */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="font-heading font-bold text-white text-xs uppercase tracking-wider">Acesso Rápido</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button
                onClick={() => scrollToSection("hero-section")}
                className="hover:text-orange-400 transition-colors text-left cursor-pointer"
              >
                Início / Vídeo Apresentação
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection("solar-calculator-section")}
                className="hover:text-orange-400 transition-colors text-left cursor-pointer"
              >
                Calculadora de Economia
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection("bento-benefits-section")}
                className="hover:text-orange-400 transition-colors text-left cursor-pointer"
              >
                Tecnologia & Benefícios
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection("quote-consultation-section")}
                className="hover:text-orange-400 transition-colors text-left cursor-pointer"
              >
                Dúvidas & Propostas
              </button>
            </li>
          </ul>
        </div>

        {/* Center-Right Col: Tech Certifications (Spans 2) */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="font-heading font-bold text-white text-xs uppercase tracking-wider">Homologação</h4>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-orange-400" />
              <span className="text-xs text-stone-300">Inmetro Classe A</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-orange-400" />
              <span className="text-xs text-stone-300">Normativa ANEEL</span>
            </div>
            <div className="flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-orange-400" />
              <span className="text-xs text-stone-300">ISO 9001:2015</span>
            </div>
          </div>
        </div>

        {/* Right Col: Corporate Contacts (Spans 3) */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="font-heading font-bold text-white text-xs uppercase tracking-wider">Sede Corporativa</h4>
          <p className="text-xs text-stone-500 leading-relaxed">
            Av. Paulista, 1000 — Bela Vista<br />
            São Paulo - SP, CEP 01311-100<br />
            CNPJ: 45.109.904/0001-82
          </p>
          <div className="space-y-1.5 pt-2 text-xs">
            <a href="tel:08007509000" className="flex items-center gap-2 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5 text-stone-500" />
              <span>0800 750 9000</span>
            </a>
            <a href="mailto:contato@solaris.eng.br" className="flex items-center gap-2 hover:text-white transition-colors">
              <Mail className="w-3.5 h-3.5 text-stone-500" />
              <span>contato@solaris.eng.br</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-600 gap-4">
        <span>© {currentYear} Solaris S.A. Todos os direitos reservados.</span>
        <div className="flex gap-4">
          <a href="#quote-consultation-section" className="hover:text-stone-400 transition-colors">Políticas de Privacidade</a>
          <a href="#quote-consultation-section" className="hover:text-stone-400 transition-colors">Termos de Uso</a>
        </div>
      </div>
    </footer>
  );
}
