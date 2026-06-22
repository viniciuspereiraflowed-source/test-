import { ArrowRight, Play, Server, Zap, Shield, Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  onSimulateClick: () => void;
  onContactClick: () => void;
}

export default function Hero({ onSimulateClick, onContactClick }: HeroProps) {
  return (
    <section
      id="hero-section"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0A0F1A] pt-20"
    >
      {/* Background Video Wrapper using the requested Jumpshare Video */}
      <div className="absolute inset-0 z-0 overflow-hidden select-none pointer-events-none">
        {/* Dark Vignette Overlay on top of the video to guarantee maximum legibility */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#0A0F1A] via-[#0A0F1A]/85 to-transparent z-10" />
        <div className="absolute inset-0 bg-black/50 z-10" />
        {/* Bottom fading offset to bleed perfectly into the next container */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0A0F1A] to-transparent z-10" />

        {/* The Jumpshare Video via Embed Iframe */}
        <div className="absolute top-1/2 left-1/2 w-[180%] h-[180%] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <iframe
            id="jumpshare-bg-video-frame"
            src="https://jumpshare.com/embed/vgSmwcxKKtTINZmCRgOc?autoplay=1&muted=1&loop=1"
            title="Solar Energy Video Background"
            className="w-full h-full border-0 opacity-70 filter brightness-75 saturate-125 select-none pointer-events-none object-cover"
            allow="autoplay; encrypted-media"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Decorative Floating Solar Flares & Glow nodes from "Sleek Interface" */}
      <div className="absolute top-[-100px] right-[-100px] w-[600px] h-[600px] bg-orange-500/15 rounded-full blur-[120px] z-10 pointer-events-none" />
      <div className="absolute bottom-[-150px] left-[-150px] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] z-10 pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 py-16 text-left w-full">
        <div className="max-w-3xl">
          {/* Tagline Badge stylized as "Next Gen PV-Cells Now Available" */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            id="hero-tagline-badge"
            className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/10 border border-white/10 backdrop-blur-md mb-6"
          >
            <span className="w-2.5 h-2.5 bg-orange-500 rounded-full animate-pulse"></span>
            <span className="text-[11px] md:text-xs font-mono uppercase tracking-widest text-orange-400 font-bold">
              GERAÇÃO INTELIGENTE DE ENERGIA SOLAR
            </span>
          </motion.div>

          {/* Core Captivating Headline with layout/colors from "Sleek Interface" template */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            id="hero-main-title"
            className="font-heading text-4xl sm:text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6"
          >
            O futuro é solar. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-200">
              Sua conta reduzida em até 95%.
            </span>
          </motion.h1>

          {/* Description Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            id="hero-description-paragraph"
            className="text-base sm:text-xl text-white/70 mb-10 leading-relaxed max-w-2xl font-normal"
          >
            Gere sua própria energia com tecnologia fotovoltaica inteligente de alta performance. Livre-se para sempre dos reajustes de tarifa residenciais e comerciais através de um investimento seguro, durável e ecologicamente irretocável.
          </motion.p>

          {/* Elevated Interactive Action CTAs with exactly the styling design instructions */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            id="hero-action-buttons-group"
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-16"
          >
            <button
              id="hero-cta-simulate"
              onClick={onSimulateClick}
              className="px-10 py-5 rounded-xl bg-orange-500 text-white font-bold text-lg tracking-wide shadow-2xl shadow-orange-500/40 hover:bg-orange-600 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer group"
            >
              <span>Simular Economia</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
            </button>

            <button
              id="hero-cta-consulting"
              onClick={onContactClick}
              className="px-10 py-5 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 text-white hover:bg-white/20 active:scale-98 transition-all text-lg font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Estudo de Viabilidade</span>
            </button>
          </motion.div>
        </div>

        {/* Premium Bottom Metrics Grid with sleek layouts */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          id="hero-trust-metrics-grid"
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl border-t border-white/10 pt-10"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-xl text-white">95% de Redução</h3>
              <p className="text-sm text-stone-400">Na tarifa mensal desde o primeiro mês</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-xl text-white">25 Anos de Garantia</h3>
              <p className="text-sm text-stone-400">Módulos solares certificados pelo Inmetro</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0">
              <Server className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-xl text-white">Monitoramento IoT</h3>
              <p className="text-sm text-stone-400">Acompanhe sua produção real pelo celular</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Wave Divider at Section End */}
      <div className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          className="w-full h-auto text-[#0A0F1A] align-bottom overflow-hidden"
          preserveAspectRatio="none"
          style={{ height: "40px" }}
        >
          <path
            fill="currentColor"
            fillOpacity="1"
            d="M0,192L80,186.7C160,181,320,171,480,181.3C640,192,800,224,960,229.3C1120,235,1280,213,1360,202.7L1440,192L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
          ></path>
        </svg>
      </div>
    </section>
  );
}
