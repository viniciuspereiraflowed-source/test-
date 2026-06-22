import { useState, ChangeEvent, FormEvent } from "react";
import { HelpCircle, ChevronDown, ChevronUp, Mail, Phone, MapPin, Send, CheckCircle, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { FAQItem } from "../types";

export default function Contact() {
  const [activeFaq, setActiveFaq] = useState<string | null>("faq-1");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    nome: "",
    whatsapp: "",
    email: "",
    fatura: "600",
    mensagem: ""
  });

  const faqs: FAQItem[] = [
    {
      id: "faq-1",
      question: "Como funciona a geração de energia solar no período noturno ou chuvoso?",
      answer: "No modelo On-Grid (conectado à rede da distribuidora), a energia que você gera em excesso durante o dia é injetada na rede local, gerando créditos automáticos. À noite ou em dias muito nublados, você consome energia da distribuidora e abate dos créditos acumulados. O saldo final pode ser compensado em até 60 meses!"
    },
    {
      id: "faq-2",
      question: "Qual o tempo real de vida útil dos painéis solares?",
      answer: "A garantia de desempenho do fabricante para os módulos de silício Tier 1 é de 25 anos, assegurando pelo menos 84.8% da potência original ao término deste período. A vida útil total estimada de um inversor central varia de 12 a 15 anos, sendo o investimento solar um dos ativos mais previsíveis financeiramente."
    },
    {
      id: "faq-3",
      question: "É necessário realizar obras complexas no imóvel?",
      answer: "Não. A instalação solar é rápida e limpa. Em telhados residenciais comuns, o processo de fixação das estruturas metálicas e passagem de cabos protetivos é executado entre 1 e 3 dias, sem necessitar de quebras de alvenaria ou interrupções elétricas prolongadas."
    },
    {
      id: "faq-4",
      question: "O que é o marco legal da energia solar (Lei 14.300) no Brasil?",
      answer: "A Lei 14.300 garante segurança jurídica completa para quem investe em energia solar. Ela determina as regras de transição para o pagamento do chamado Fio B das distribuidoras, mantendo o investimento altamente lucrativo, com retorno (payback) médio garantido em menos de 4 anos e proteção contra as inflações tarifárias."
    }
  ];

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.nome || !formData.whatsapp) return;
    setIsSubmitted(true);
  };

  return (
    <section
      id="quote-consultation-section"
      className="py-24 bg-[#0A0F1A] relative overflow-hidden text-white"
    >
      <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#0A0F1A]/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-xs font-mono uppercase tracking-widest text-orange-400 font-semibold mb-4">
            Atendimento e Suporte
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Dúvidas & Proposta Customizada
          </h2>
          <p className="text-stone-400 text-sm sm:text-base">
            Esclareça suas dúvidas técnicas ou solicite um projeto de engenharia customizado 100% gratuito para sua fatura.
          </p>
        </div>

        {/* Content Columns: Left FAQ, Right Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* FAQ Column (Score 7 on desktop) */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-heading font-bold text-xl text-white mb-6 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-orange-400" />
              Perguntas Frequentes sobre Energia Solar
            </h3>

            <div className="space-y-3">
              {faqs.map((faq) => {
                const isOpen = activeFaq === faq.id;
                return (
                  <div
                    key={faq.id}
                    id={`faq-item-${faq.id}`}
                    className="border border-white/10 bg-white/5 rounded-2xl overflow-hidden transition-all duration-305"
                  >
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-stone-200 hover:text-white transition-colors cursor-pointer"
                    >
                      <span className={isOpen ? "text-orange-400" : "text-[#eaeaea]"}>{faq.question}</span>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-orange-400 shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-stone-500 shrink-0" />
                      )}
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          <div className="px-6 pb-5 text-stone-300 text-xs sm:text-sm leading-relaxed border-t border-white/10 pt-3">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Quick Contact Info */}
            <div className="pt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl border border-white/10 bg-white/5 text-center sm:text-left">
                <Phone className="w-5 h-5 text-orange-400 mb-2 mx-auto sm:ml-0 animate-pulse" />
                <span className="text-stone-300 block text-xs font-bold font-heading">Ligue e tire dúvidas</span>
                <span className="text-stone-400 text-xs">0800 750 9000</span>
              </div>
              <div className="p-4 rounded-xl border border-white/10 bg-white/5 text-center sm:text-left">
                <Mail className="w-5 h-5 text-orange-400 mb-2 mx-auto sm:ml-0" />
                <span className="text-stone-300 block text-xs font-bold font-heading">Suporte e Projetos</span>
                <span className="text-stone-400 text-xs">apoio@solaris.eng.br</span>
              </div>
              <div className="p-4 rounded-xl border border-white/10 bg-white/5 text-center sm:text-left">
                <MapPin className="w-5 h-5 text-orange-400 mb-2 mx-auto sm:ml-0" />
                <span className="text-stone-300 block text-xs font-bold font-heading">Nossa Engenharia</span>
                <span className="text-stone-400 text-xs">S. Paulo, BR | Florianópolis</span>
              </div>
            </div>
          </div>

          {/* Form Column (Score 5 on desktop) */}
          <div className="lg:col-span-5">
            <div id="contact-form-box" className="p-8 rounded-3xl bg-gradient-to-b from-[#1E293B]/80 to-[#0A0F1A]/90 border border-white/10 relative overflow-hidden backdrop-blur-md sleek-banner-glow">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-2xl pointer-events-none" />
              
              {!isSubmitted ? (
                <form id="lead-generation-form-solar" onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-heading font-extrabold text-xl text-white mb-2">Simulação Premium Grátis</h3>
                    <p className="text-stone-400 text-xs leading-relaxed mb-6">
                      Preencha os campos abaixo e nosso departamento técnico preparará uma simulação 3D de Telhado e Viabilidade Financeira sob medida.
                    </p>
                  </div>

                  {/* Nome Completo */}
                  <div>
                    <label htmlFor="nome" className="block text-[11px] font-mono uppercase text-stone-400 mb-1.5 font-semibold">
                      Nome Completo
                    </label>
                    <input
                      id="nome"
                      name="nome"
                      type="text"
                      required
                      value={formData.nome}
                      onChange={handleInputChange}
                      placeholder="Ex: João da Silva"
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-stone-600 font-sans focus:outline-none focus:border-orange-500 text-sm"
                    />
                  </div>

                  {/* WhatsApp */}
                  <div>
                    <label htmlFor="whatsapp" className="block text-[11px] font-mono uppercase text-stone-400 mb-1.5 font-semibold">
                      WhatsApp com DDD
                    </label>
                    <input
                      id="whatsapp"
                      name="whatsapp"
                      type="text"
                      required
                      value={formData.whatsapp}
                      onChange={handleInputChange}
                      placeholder="Ex: (11) 98888-7777"
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-stone-600 font-sans focus:outline-none focus:border-orange-500 text-sm"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-[11px] font-mono uppercase text-stone-400 mb-1.5 font-semibold">
                      Seu Melhor Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Ex: joao@seuprovedor.com"
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-stone-600 font-sans focus:outline-none focus:border-orange-500 text-sm"
                    />
                  </div>

                  {/* Fatura Atual */}
                  <div>
                    <label htmlFor="fatura" className="block text-[11px] font-mono uppercase text-stone-400 mb-1.5 font-semibold">
                      Valor Médio da Sua Conta (R$)
                    </label>
                    <select
                      id="fatura"
                      name="fatura"
                      value={formData.fatura}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white font-sans focus:outline-none focus:border-orange-500 text-sm cursor-pointer"
                    >
                      <option value="300">Até R$ 400</option>
                      <option value="600">R$ 401 a R$ 800</option>
                      <option value="1200">R$ 801 a R$ 1.500</option>
                      <option value="2500">R$ 1.501 a R$ 3.000</option>
                      <option value="5000">Mais de R$ 3.001</option>
                    </select>
                  </div>

                  {/* Mensagem Opcional */}
                  <div>
                    <label htmlFor="mensagem" className="block text-[11px] font-mono uppercase text-stone-400 mb-1.5 font-semibold">
                      Observação (Opcional)
                    </label>
                    <textarea
                      id="mensagem"
                      name="mensagem"
                      value={formData.mensagem}
                      onChange={handleInputChange}
                      placeholder="Ex: Minha voltagem é Bifásica 220V e meu telhado é inclinado ao norte..."
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-stone-600 font-sans focus:outline-none focus:border-orange-500 text-sm"
                    />
                  </div>

                  <button
                    id="submit-form-button"
                    type="submit"
                    className="w-full py-4 rounded-xl bg-orange-500 text-white font-extrabold text-sm tracking-wide shadow-lg hover:bg-orange-600 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Receber Estudo 3D Gratuito</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <div id="contact-success-box" className="text-center py-8 space-y-6 animate-in fade-in zoom-in-95 duration-300">
                  <div className="w-16 h-16 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center mx-auto shadow-lg shadow-orange-500/10">
                    <CheckCircle className="w-8 h-8 font-bold" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-heading font-extrabold text-2xl text-white">Solicitação Enviada!</h3>
                    <p className="text-stone-300 text-xs sm:text-sm leading-relaxed px-2">
                      Parabéns, <span className="text-white font-bold">{formData.nome}</span>! Sua conta de aproximadamente <span className="text-orange-400 font-bold">R$ {Number(formData.fatura).toLocaleString("pt-BR")}</span> foi registrada em nossa central de engenharia.
                    </p>
                  </div>

                  <p className="text-xs text-stone-400 bg-black/50 p-4 rounded-xl border border-white/10 max-w-sm mx-auto">
                    🚀 Um engenheiro especialista analisará os índices de irradiação solar do seu CEP e enviará o seu estudo financeiro em até <strong>2 horas</strong> direto no WhatsApp fornecido.
                  </p>

                  <div className="pt-4">
                    <button
                      id="reset-form-success-btn"
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({ nome: "", whatsapp: "", email: "", fatura: "600", mensagem: "" });
                      }}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-orange-400 hover:text-white transition-colors cursor-pointer"
                    >
                      <span>Simular com Outro Perfil</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
