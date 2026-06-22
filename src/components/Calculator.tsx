import { useState, useMemo } from "react";
import { DollarSign, ShieldAlert, Zap, Trees, Layers, ArrowRight, TrendingDown } from "lucide-react";
import { motion } from "motion/react";
import { EnergyMetrics } from "../types";

export default function Calculator() {
  const [tariffType, setTariffType] = useState<"residential" | "commercial">("residential");
  const [monthlyBill, setMonthlyBill] = useState<number>(650);

  // Compute stats in real-time based on actual industry averages in Brazil
  const metrics = useMemo<EnergyMetrics>(() => {
    // Availability charge (Taxa mínima da distribuidora)
    const minCharge = tariffType === "residential" ? 50 : 120;
    const estimatedNewBill = Math.max(minCharge, Math.round(monthlyBill * 0.06));
    const monthlySavings = Math.max(0, monthlyBill - estimatedNewBill);
    const annualSavings = monthlySavings * 12;

    // Approximate panel rating (450W to 550W modules)
    // Average panel produces around 55 kWh per month in Brazil
    // Average tariff is ~R$ 0,95 per kWh
    const estimatedKwh = monthlyBill / 0.95;
    const panelsNeeded = Math.ceil(estimatedKwh / 55);

    // Each solar panel is approximately 2.2 square meters
    const areaRequired = Number((panelsNeeded * 2.2).toFixed(1));

    // Payback scales with size (larger systems pack lower dollar per kWp)
    const basePayback = tariffType === "residential" ? 4.2 : 3.5;
    const scaleFactor = monthlyBill > 2500 ? 0.8 : monthlyBill > 1000 ? 0.9 : 1.0;
    const paybackYears = Number((basePayback * scaleFactor).toFixed(1));

    // Annual CO2 avoided (approx 0.12 kg per kWh)
    const co2Reduced = Math.round(estimatedKwh * 12 * 0.12);

    // 1 tree absorbs about 15kg of CO2 per year
    const treesSaved = Math.ceil(co2Reduced / 15);

    return {
      monthlyBill,
      panelsNeeded,
      areaRequired,
      annualSavings,
      paybackYears,
      treesSaved,
      co2Reduced
    };
  }, [monthlyBill, tariffType]);

  // Quick preset selector click
  const selectPreset = (value: number) => {
    setMonthlyBill(value);
  };

  return (
    <section
      id="solar-calculator-section"
      className="py-24 bg-[#0A0F1A] text-white relative overflow-hidden border-b border-white/10"
    >
      {/* Visual Accents */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-gradient-to-l from-orange-500/5 to-transparent rounded-full blur-3xl z-0" />
      <div className="absolute bottom-0 left-12 w-96 h-96 bg-gradient-to-r from-blue-500/5 to-transparent rounded-full blur-3xl z-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-xs font-mono uppercase tracking-widest text-orange-400 font-semibold mb-4">
            Simulador Digital Inteligente
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Projete sua Economia
          </h2>
          <p className="text-stone-400 text-base sm:text-lg">
            Descubra em segundos o tamanho ideal do seu sistema solar, a área de telhado necessária e o retorno financeiro garantido.
          </p>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Interactive Controls Column */}
          <div className="lg:col-span-7 bg-white/5 border border-white/10 p-6 sm:p-8 rounded-2xl backdrop-blur-md flex flex-col justify-between">
            <div>
              {/* Type Selector (Residencial vs Comercial) */}
              <div className="mb-8">
                <span className="block text-xs font-mono uppercase tracking-wider text-stone-400 mb-3">
                  1. Perfil da Instalação
                </span>
                <div className="grid grid-cols-2 p-1 bg-black/30 rounded-xl border border-white/10">
                  <button
                    id="calc-type-residential-btn"
                    onClick={() => {
                      setTariffType("residential");
                      if (monthlyBill > 3000) setMonthlyBill(850);
                    }}
                    className={`py-3 text-center text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                      tariffType === "residential"
                        ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20"
                        : "text-stone-300 hover:text-white"
                    }`}
                  >
                    Residencial (Grupo B)
                  </button>
                  <button
                    id="calc-type-commercial-btn"
                    onClick={() => {
                      setTariffType("commercial");
                      if (monthlyBill < 500) setMonthlyBill(1500);
                    }}
                    className={`py-3 text-center text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                      tariffType === "commercial"
                        ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20"
                        : "text-stone-300 hover:text-white"
                    }`}
                  >
                    Comercial / Empresa
                  </button>
                </div>
              </div>

              {/* Range Slider for Energy Bill */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono uppercase tracking-wider text-stone-400">
                    2. Sua Fatura de Energia Atual
                  </span>
                  <span
                    id="calc-monthly-bill-display"
                    className="text-2xl sm:text-3xl font-heading font-extrabold text-white tracking-tight"
                  >
                    R$ {monthlyBill.toLocaleString("pt-BR")}
                    <span className="text-stone-500 text-sm font-normal"> /mês</span>
                  </span>
                </div>

                <div className="relative group">
                  <input
                    id="calc-bill-slider-input"
                    type="range"
                    min={tariffType === "residential" ? 150 : 500}
                    max={tariffType === "residential" ? 3000 : 15000}
                    step={tariffType === "residential" ? 50 : 250}
                    value={monthlyBill}
                    onChange={(e) => setMonthlyBill(Number(e.target.value))}
                    className="w-full h-2 rounded-lg bg-black/40 appearance-none cursor-pointer accent-orange-500 focus:outline-none"
                  />
                  {/* Min / Max labels */}
                  <div className="flex justify-between text-xs text-stone-500 font-mono mt-2">
                    <span>
                      R$ {tariffType === "residential" ? "150" : "500"}
                    </span>
                    <span>
                      R$ {tariffType === "residential" ? "3.000+" : "15.000+"}
                    </span>
                  </div>
                </div>

                {/* Preset shortcuts */}
                <div className="mt-5 flex flex-wrap gap-2 items-center">
                  <span className="text-xs text-stone-500 font-mono mr-1">Atalhos rápidos:</span>
                  {(tariffType === "residential" ? [300, 600, 1200, 2000] : [1500, 3000, 6000, 12000]).map((preset) => (
                    <button
                      key={preset}
                      id={`preset-${preset}-btn`}
                      onClick={() => selectPreset(preset)}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                        monthlyBill === preset
                          ? "bg-white/10 border-orange-500 text-orange-400"
                          : "border-white/5 bg-stone-900 text-stone-400 hover:text-white hover:border-white/10"
                      }`}
                    >
                      R$ {preset.toLocaleString("pt-BR")}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Simulated Comparative Visualization */}
            <div className="border-t border-white/10 pt-8 mt-5">
              <span className="block text-xs font-mono uppercase tracking-wider text-stone-400 mb-6">
                3. Comparativo Financeiro Mensal
              </span>

              <div className="space-y-5">
                {/* sem solar */}
                <div>
                  <div className="flex justify-between items-center text-xs font-semibold text-stone-400 mb-1.5">
                    <span>Sem Painéis Solares (Desperdício)</span>
                    <span className="text-stone-300">R$ {monthlyBill.toLocaleString("pt-BR")}</span>
                  </div>
                  <div className="h-6 w-full bg-black/30 rounded-lg overflow-hidden flex items-center border border-white/5">
                    <div className="h-full bg-stone-800 flex items-center px-3" style={{ width: "100%" }}>
                      <span className="text-[10px] sm:text-xs font-bold text-stone-400">100% pago à distribuidora</span>
                    </div>
                  </div>
                </div>

                {/* com solar */}
                <div>
                  <div className="flex justify-between items-center text-xs font-semibold text-orange-400 mb-1.5">
                    <span className="flex items-center gap-1.5 font-bold">
                      <Zap className="w-3.5 h-3.5 fill-orange-500 text-orange-500 animate-pulse" />
                      Com Energia SolarisTech (Até 95% de Economia)
                    </span>
                    <span className="font-extrabold">
                      R$ {(monthlyBill - (metrics.monthlyBill - (tariffType === "residential" ? 50 : 120) > 0 ? (monthlyBill - (tariffType === "residential" ? 50 : 120) * 0.94) : 50)).toLocaleString("pt-BR", { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                  <div className="h-6 w-full bg-black/30 rounded-lg overflow-hidden flex items-center border border-white/5 relative">
                    <motion.div
                      layout
                      className="h-full bg-gradient-to-r from-orange-500 to-yellow-400 flex items-center px-3 relative"
                      style={{ width: "6%" }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    />
                    <span className="absolute left-[8%] text-[10px] sm:text-xs font-bold text-orange-300">
                      Taxa Mínima de Conexão Garantida
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Computed Results Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Real economy callout with beautiful amber glow styles */}
            <div id="calc-summary-card" className="bg-gradient-to-br from-[#1E293B] via-[#0F172A] to-[#0A0F1A] border border-white/10 p-6 sm:p-8 rounded-2xl flex flex-col justify-between relative overflow-hidden backdrop-blur-md sleek-banner-glow">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl pointer-events-none" />
              
              <div>
                <span className="text-[10px] font-mono tracking-widest text-orange-400 uppercase font-bold block mb-1">
                  ECONOMIA ANUAL ESTIMADA
                </span>
                <span
                  id="calc-annual-savings-display"
                  className="text-4xl sm:text-5xl font-heading font-extrabold text-[#F97316] tracking-tight block mb-2"
                >
                  R$ {metrics.annualSavings.toLocaleString("pt-BR")}
                </span>
                <p className="text-xs text-stone-300 leading-relaxed mb-6">
                  Capital que deixa de ser transferido passivamente à concessionária de energia e passa a rentabilizar o seu patrimônio.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                <div>
                  <span className="text-[10px] font-mono text-stone-400 block mb-1 uppercase">Payback Estimado</span>
                  <span className="text-xl font-bold font-heading text-orange-400">
                    ~{metrics.paybackYears} {metrics.paybackYears === 1 ? "Ano" : "Anos"}
                  </span>
                  <span className="block text-[10px] text-stone-500">Retorno do Capital</span>
                </div>
                <div>
                  <span className="text-[10px] font-mono text-stone-400 block mb-1 uppercase">Economia em 10 Anos</span>
                  <span className="text-xl font-bold font-heading text-orange-400">
                    R$ {(metrics.annualSavings * 10).toLocaleString("pt-BR")}
                  </span>
                  <span className="block text-[10px] text-stone-500">Patrimônio Gerado</span>
                </div>
              </div>
            </div>

            {/* Technical Sizing Specs */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md">
              <span className="text-[10px] font-mono text-stone-400 tracking-widest uppercase block mb-4">
                DIMENSIONAMENTO PRELIMINAR
              </span>

              <div className="grid grid-cols-2 gap-4">
                {/* panels needed */}
                <div className="bg-black/30 p-4 rounded-xl border border-white/5">
                  <div className="flex items-center gap-2 mb-2 text-stone-400">
                    <Layers className="w-4 h-4 text-orange-500" />
                    <span className="text-xs font-semibold">Painéis</span>
                  </div>
                  <span className="text-2xl font-bold text-white block">
                    ~{metrics.panelsNeeded} <span className="text-sm font-normal text-stone-400">unids</span>
                  </span>
                  <span className="text-[10px] text-stone-500 block">Módulos de Alta Performance</span>
                </div>

                {/* roof area */}
                <div className="bg-black/30 p-4 rounded-xl border border-white/5">
                  <div className="flex items-center gap-2 mb-2 text-stone-400">
                    <TrendingDown className="w-4 h-4 text-orange-500" />
                    <span className="text-xs font-semibold">Área Útil</span>
                  </div>
                  <span className="text-2xl font-bold text-white block">
                    ~{metrics.areaRequired} <span className="text-sm font-normal text-stone-400">m²</span>
                  </span>
                  <span className="text-[10px] text-stone-500 block">Área de telhado requerida</span>
                </div>
              </div>

              {/* ecological value */}
              <div className="mt-4 bg-orange-950/20 border border-orange-500/10 p-4 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-orange-500/10 flex items-center justify-center shrink-0">
                    <Trees className="w-5 h-5 text-orange-400" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-stone-400 font-mono">Pegada Ecológica Positiva</span>
                    <span className="text-sm font-bold text-orange-300">
                      ~{metrics.treesSaved} árvores <span className="font-normal text-xs text-stone-400">salvas/ano</span>
                    </span>
                  </div>
                </div>
                <span className="text-[10px] font-mono bg-orange-500/10 text-orange-400 px-2 py-0.5 rounded">
                  -{metrics.co2Reduced}kg CO₂/ano
                </span>
              </div>
            </div>

            {/* Custom Proposal Call-to-action */}
            <button
              id="calc-proposal-cta-btn"
              onClick={() => {
                const element = document.getElementById("quote-consultation-section");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="py-4 bg-orange-500 text-white font-bold rounded-xl text-center shadow-lg hover:bg-orange-600 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer group"
            >
              <span>Solicitar Estudo Técnico Detalhado</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Disclaimer annotation */}
        <div className="text-center mt-12">
          <p className="text-xs text-stone-500 max-w-2xl mx-auto leading-relaxed">
            *Os dados apresentados são simulações técnicas baseadas nos índices de irradiação solar média nacional e tarifas padrão da ANEEL. Um estudo personalizado considera orientação de telhado, sombreamento e padrões exatos de consumo.
          </p>
        </div>
      </div>
    </section>
  );
}
