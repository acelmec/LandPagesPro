import { useState, useEffect } from "react";
import { Zap, Shield, TrendingUp, ChevronDown } from "lucide-react";
import { Link, useRoute } from "wouter";
import { trackVisit } from "@/lib/tracking";

interface FAQItem {
  question: string;
  answer: string;
}

export default function MotosEletricas() {
  const [, params] = useRoute("/:produtor/produtos/:produto");
  useEffect(() => {
    if (params?.produtor && params?.produto) {
      trackVisit(params.produtor, `/${params.produtor}/produtos/motos_eletricas`);
    }
  }, [params?.produtor, params?.produto]);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      question: "O que cobre o seguro de moto elétrica?",
      answer: "Cobertura abrangente: roubo e furto da moto completa, bateria, danos à estrutura, responsabilidade civil (danos a terceiros), assistência técnica 24h, guincho, cobertura de bateria com degradação, e proteção contra vandalismo."
    },
    {
      question: "Qual é a diferença de preço vs. moto de gasolina?",
      answer: "Motos elétricas têm prêmios geralmente 10-20% menores que gasolina, devido ao menor risco de sinistro e menores custos de reparo. No entanto, cobertura de bateria (item mais caro) pode adicionar custo. O preço depende da marca, modelo e poder da moto."
    },
    {
      question: "A bateria é coberta separadamente?",
      answer: "Sim! Oferecemos cobertura específica para bateria incluindo: substituição total se degradação >50%, cobertura de falhas após vencimento de garantia do fabricante, proteção contra curto-circuito e danos por água. A bateria é o item mais valioso e precisa proteção especial."
    },
    {
      question: "Quanto custa o seguro de moto elétrica?",
      answer: "Planos começam a partir de R$ 80-120/mês dependendo de: modelo e marca da moto, potência, localização, histórico do condutor, tipo de garagem, e coberturas adicionais. Motos mais novas e de marcas reconhecidas têm prêmios menores."
    },
    {
      question: "Preciso fazer sinistro se houver roubo?",
      answer: "Sim! Em caso de roubo, registre Boletim de Ocorrência em até 24h e comunique a seguradora. Presentaremos documentação do registro, comprovante de propriedade e notas fiscais. Após análise, recebe indenização. Recomendamos usar rastreadores GPS para reduzir prêmio."
    },
    {
      question: "Existe desconto para motos com rastreador?",
      answer: "Sim! Motos com GPS rastreador recebem desconto de 15-25% no prêmio, pois reduz risco de roubo total. Muitas seguradoras exigem rastreador em motos de alto valor. Também oferecemos desconto por bom histórico de condução (sem sinistros)."
    },
    {
      question: "O seguro cobre danos por batida ou queda?",
      answer: "Sim, com cobertura de Casco. Esta cobre danos não intencionais: batidas, quedas, colisões com outros veículos ou obstáculos, danos parciais ou total à estrutura, vidro, espelhos. Cada sinistro pode ter uma franquia que você escolhe (reduzindo assim o prêmio)."
    },
    {
      question: "Posso usar moto de aluguel com esse seguro?",
      answer: "Não. Este seguro é para moto própria registrada no documento (CRLV). Para motos alugadas ou emprestadas, a cobertura é responsabilidade do proprietário. Se você aluga motos frequentemente, consulte sobre Seguro de Responsabilidade Aluguel."
    },
    {
      question: "O seguro cobre acidentes com terceiros?",
      answer: "Sim! Responsabilidade Civil Cobre indenizações a terceiros por: danos ao veículo de terceiro, danos à propriedade, despesas médicas/hospitalares. Limite geralmente R$ 100 mil. A seguradora defende juridicamente e paga indenizações se responsável pelo acidente."
    },
    {
      question: "Qual é o melhor horário para usar a moto sem risco?",
      answer: "Motos elétricas têm menor consumo à noite (bateria rende mais com temperatura baixa). Para seguro, não há restrição por horário se tiver cobertura. No entanto, recomendamos usar sempre com capacete, óculos de proteção e refletivos. Evite horários de trânsito intenso."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-yellow-500 via-yellow-600 to-yellow-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">Seguro para Motos Elétricas</h1>
          <p className="text-xl text-yellow-100 max-w-2xl mb-8">Proteção completa para sua moto elétrica. Cobertura de roubo, bateria, danos e responsabilidade civil.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contato">
              <a className="inline-block bg-white text-yellow-600 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-50 transition-colors">
                Conhecer Planos
              </a>
            </Link>
            <button className="bg-yellow-400 text-white px-8 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition-colors">
              Solicitar Cotação
            </button>
          </div>
        </div>
      </section>

      {/* Quick Benefits */}
      <section className="py-16 bg-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "Bateria Protegida", desc: "Cobertura específica para bateria com substituição garantida" },
              { icon: Shield, title: "Roubo & Furto", desc: "Proteção total contra roubo da moto completa ou parcial" },
              { icon: TrendingUp, title: "Desconto Tech", desc: "10-25% de desconto com rastreador GPS integrado" }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-xl border border-yellow-200 shadow-subtle hover:shadow-lg transition-shadow">
                <item.icon className="w-10 h-10 text-yellow-600 mb-4" />
                <h3 className="font-bold text-lg text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Perguntas Frequentes</h2>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <div key={i} className="border border-gray-200 rounded-lg overflow-hidden hover:border-yellow-400 transition-colors">
                <button
                  onClick={() => setOpenFAQ(openFAQ === i ? null : i)}
                  className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-yellow-50 transition-colors"
                >
                  <span className="font-semibold text-foreground text-left">{item.question}</span>
                  <ChevronDown size={20} className={`text-yellow-600 transition-transform ${openFAQ === i ? "rotate-180" : ""}`} />
                </button>
                {openFAQ === i && (
                  <div className="px-6 py-4 bg-yellow-50 border-t border-gray-200 text-muted-foreground">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
