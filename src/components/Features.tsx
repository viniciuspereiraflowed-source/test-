import { Cpu, Home, Smartphone, Star, Battery, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function Features() {
  return (
    <section
      id="bento-benefits-section"
      className="py-24 bg-[#0A0F1A] text-white relative overflow-hidden border-b border-white/10"
    >
      <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#0A0F1A] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-xs font-mono uppercase tracking-widest text-orange-400 font-semibold mb-4">
            Tecnologia de Ponta
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Diferenciais de um Sistema de Alto Padrão
          </h2>
          <p className="text-stone-400 text-base sm:text-lg">
            Adotamos exclusivamente componentes homologados internacionalmente para assegurar a maior eficiência do setor fotovoltaico.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          
          {/* Card 1: Tier 1 Modules (Spans 4 cols on md, height premium) */}
          <div
            id="benefit-card-tier-1"
            className="md:col-span-4 bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col justify-between hover:bg-white/10 hover:border-orange-500/30 transition-all duration-300 relative group overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-orange-500/10 transition-colors" />
            
            <div className="flex items-start justify-between mb-8">
              <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                <Cpu className="w-6 h-6 text-orange-500" />
              </div>
              <span className="text-[10px] font-mono uppercase bg-orange-500/10 text-orange-300 px-3 py-1 rounded-full tracking-wider font-semibold">
                Silício Monocristalino
              </span>
            </div>

            <div>
              <h3 className="font-heading font-extrabold text-2xl text-white mb-3">
                Módulos Fotovoltaicos Tier 1
              </h3>
              <p className="text-stone-300 text-sm leading-relaxed max-w-2xl">
                Trabalhamos exclusivamente com painéis de silício metade-célula (Half-Cut M10/M12) de eficiência mínima de 22.4%. Esse refinamento físico fornece alto rendimento energético mesmo em dias nublados e resistência a chuvas severas de granizo.
              </p>
            </div>
          </div>

          {/* Card 2: Valorização de Ativos (Spans 2 cols) */}
          <div
            id="benefit-card-valuation"
            className="md:col-span-2 bg-gradient-to-b from-white/5 to-transparent border border-white/10 rounded-3xl p-8 flex flex-col justify-between hover:border-orange-500/30 transition-all duration-300 relative group overflow-hidden"
          >
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-orange-400/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="mb-6">
              <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-6">
                <Home className="w-6 h-6 text-orange-400" />
              </div>
              <h3 className="font-heading font-extrabold text-xl text-white mb-2">
                Valorização Imediata
              </h3>
              <p className="text-stone-300 text-sm leading-relaxed">
                Imóveis com sistemas solares instalados têm valorização imediata de até 10% no mercado imobiliário e liquidez de venda até 3x maior.
              </p>
            </div>

            <span className="text-[11px] font-mono text-orange-400 font-bold block mt-4">
              ✨ Patrimônio que cresce
            </span>
          </div>

          {/* Card 3: Aplicativo de Monitoramento (Spans 2 cols) */}
          <div
            id="benefit-card-iot-app"
            className="md:col-span-2 bg-gradient-to-b from-white/5 to-transparent border border-white/10 rounded-3xl p-8 flex flex-col justify-between hover:border-orange-500/30 transition-all duration-300 relative group overflow-hidden"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="mb-6">
              <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-6">
                <Smartphone className="w-6 h-6 text-orange-400" />
              </div>
              <h3 className="font-heading font-extrabold text-xl text-white mb-2">
                Gestão IoT Avançada
              </h3>
              <p className="text-stone-300 text-sm leading-relaxed">
                Monitore em tempo real o rendimento de cada painel do seu sistema no smartphone ou smartwatch. Saiba exatamente o quanto gerou de dinheiro e evite qualquer desperdício.
              </p>
            </div>

            <span className="text-[11px] font-mono text-orange-400 font-bold block mt-4">
              📱 Central IoT Integrada
            </span>
          </div>

          {/* Card 4: Grid Tie & Hybrid Backup (Spans 4 cols on md) */}
          <div
            id="benefit-card-battery-backup"
            className="md:col-span-4 bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col justify-between hover:bg-white/10 hover:border-orange-500/30 transition-all duration-300 relative group overflow-hidden"
          >
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-orange-400/5 rounded-full blur-3xl pointer-events-none group-hover:bg-orange-400/10 transition-colors" />
            
            <div className="flex items-start justify-between mb-8">
              <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                <Battery className="w-6 h-6 text-orange-500" />
              </div>
              <span className="text-[10px] font-mono uppercase bg-orange-500/10 text-orange-300 px-3 py-1 rounded-full tracking-wider font-semibold">
                Sistemas Híbridos / On-Grid
              </span>
            </div>

            <div>
              <h3 className="font-heading font-extrabold text-2xl text-white mb-3">
                Independência de Falhas da Rede
              </h3>
              <p className="text-stone-300 text-sm leading-relaxed max-w-2xl">
                Opcionalmente integre acumuladores de lítio inteligentes. Esqueça apagões residenciais por tempestades ou manutenção técnica na rede: sua casa opera de forma 100% autônoma mantendo geladeira, internet e iluminação funcionando de forma limpa.
              </p>
            </div>
          </div>

        </div>

        {/* Dynamic Decorative Banner */}
        <div className="mt-12 p-8 rounded-3xl bg-gradient-to-r from-orange-950/20 via-[#0F172A] to-blue-950/20 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 sleek-banner-glow">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center shrink-0 animate-pulse">
              <Star className="w-5 h-5 text-orange-400 fill-orange-400" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-white text-base">Inversores Solificados de Alta Geração</h4>
              <p className="text-xs text-stone-400">Eficiência de conversão alemã com até 99.1% de aproveitamento da corrente contínua.</p>
            </div>
          </div>
          <span className="text-[11px] font-mono bg-white/5 border border-white/10 text-stone-300 px-3 py-1.5 rounded-xl font-semibold uppercase tracking-wider block">
            Homologado ANEEL & Inmetro
          </span>
        </div>

      </div>
    </section>
  );
}
