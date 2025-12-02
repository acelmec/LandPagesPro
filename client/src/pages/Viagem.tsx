import { useState, useEffect } from "react";
import { Plane, Globe, Heart, ChevronDown } from "lucide-react";
import { Link, useRoute } from "wouter";
import { trackVisit } from "@/lib/tracking";

interface FAQItem {
  question: string;
  answer: string;
}

export default function Viagem() {
  const [, params] = useRoute("/:produtor/produtos/:produto");
  useEffect(() => {
    if (params?.produtor && params?.produto) {
      trackVisit(params.produtor, `/${params.produtor}/produtos/viagem`);
    }
  }, [params?.produtor, params?.produto]);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      question: "O que o seguro viagem cobre?",
      answer: "Cobertura completa: despesas médicas e hospitalares no exterior (até R$ 500 mil), medicamentos, repatriação sanitária, traslado de corpo, bagagem extraviada, cancelamento de viagem, atraso de voo, hospedagem de emergência, aluguel de carro, assistência jurídica, e cobertura para atividades esportivas."
    },
    {
      question: "Qual é o valor do seguro viagem?",
      answer: "Planos começam a partir de R$ 25-50/dia para viagens curtas. Preço depende de: duração (dias), destino (Brasil/América/Mundo), idade do viajante, tipo de cobertura (básica/premium), atividades (esportes radicais aumentam), e número de pessoas. Grupos recebem desconto."
    },
    {
      question: "Preciso contratar seguro dentro do Brasil?",
      answer: "Viagens dentro do Brasil não requerem seguro viagem, mas recomendamos para proteção de bagagem, cancelamento e despesas médicas emergenciais. Seguro viagem doméstico custa bem menos (R$ 15-30/dia) e oferece proteção importante se algo imprevisto acontecer."
    },
    {
      question: "Qual o limite de cobertura médica?",
      answer: "Limites variam: planos básicos R$ 100-200 mil, planos intermediários R$ 250-500 mil, planos premium R$ 500 mil a R$ 1 milhão. Recomendamos mínimo R$ 250 mil para viagens internacionais. Algumas seguradoras cobrem 100% de custos médicos sem limite em hospitais da rede referenciada."
    },
    {
      question: "Se cancelar a viagem, o seguro reembolsa?",
      answer: "Sim! Se contratar Cobertura de Cancelamento Viagem. Reembolsa até 100% da viagem se houver motivo coberto: doença, morte de familiar, problemas com documentação, greve, desastres naturais. É necessário documentação comprobatória. Maioria das apólices cobre cancelamento por até 5 dias antes da viagem."
    },
    {
      question: "O seguro cobre atividades de risco (mergulho, alpinismo)?",
      answer: "Não automaticamente. Seguro padrão exclui atividades radicais. Mas oferecemos cobertura adicional específica para: mergulho, alpinismo, paraquedismo, esqui, escalada. Esta cobertura adicional custa 30-50% mais na apólice, mas protege você durante atividades de aventura."
    },
    {
      question: "Se eu ficar doente no exterior, quem paga?",
      answer: "O seguro viagem paga! Você recebe atendimento médico através da rede de hospitais parceiros (reembolso automático), ou paga e nos reembolsa depois com comprovantes. Hospitais internacionais são caros: uma simples consulta custa $100-200 USD, internação pode chegar $5 mil/dia. Por isso seguro é imprescindível."
    },
    {
      question: "E se perder a bagagem no voo?",
      answer: "Seguro viagem reembolsa despesas de bagagem extraviada. Geralmente cobre: roupas, artigos de higiene, documentos até R$ 5-10 mil (limite por item R$ 500-1000). Você compra roupas/itens essenciais, guarda comprovantes, e nos reembolsa. Para bagagem de alto valor, contrate cobertura adicional."
    },
    {
      question: "Como faço para acionar o seguro viagem?",
      answer: "Ligue para o telefone 24h da seguradora (número está na apólice). Tenha à mão: número da apólice, dados da situação, localização. Para emergência médica, solicite internação pela rede da seguradora se possível (evita reembolso posterior). Guarde todos os documentos e comprovantes para sinistros."
    },
    {
      question: "Qual é a idade máxima para contratar seguro viagem?",
      answer: "Maioria das seguradoras cobre até 80-90 anos, alguns até 100+. Viajantes acima de 60 anos pagam prêmio adicional (10-30% acréscimo). É recomendável declarar todas as condições de saúde existentes para não ter cobertura negada. Alguns planos específicos para idosos têm melhor preço."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-cyan-500 via-cyan-600 to-cyan-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">Seguro Viagem Completo</h1>
          <p className="text-xl text-cyan-100 max-w-2xl mb-8">Viaje tranquilo com proteção em qualquer lugar do mundo. Cobertura médica, bagagem e cancelamento garantidos.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contato">
              <a className="inline-block bg-white text-cyan-600 px-8 py-3 rounded-lg font-semibold hover:bg-cyan-50 transition-colors">
                Contratar Agora
              </a>
            </Link>
            <button className="bg-cyan-400 text-white px-8 py-3 rounded-lg font-semibold hover:bg-cyan-300 transition-colors">
              Solicitar Cotação
            </button>
          </div>
        </div>
      </section>

      {/* Quick Benefits */}
      <section className="py-16 bg-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Plane, title: "Cobertura Global", desc: "Proteção em mais de 200 países do mundo" },
              { icon: Globe, title: "Assistência 24h", desc: "Suporte em português 24 horas por dia, 7 dias por semana" },
              { icon: Heart, title: "Saúde Protegida", desc: "Cobertura médica de até R$ 1 milhão no exterior" }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-xl border border-cyan-200 shadow-subtle hover:shadow-lg transition-shadow">
                <item.icon className="w-10 h-10 text-cyan-600 mb-4" />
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
              <div key={i} className="border border-gray-200 rounded-lg overflow-hidden hover:border-cyan-400 transition-colors">
                <button
                  onClick={() => setOpenFAQ(openFAQ === i ? null : i)}
                  className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-cyan-50 transition-colors"
                >
                  <span className="font-semibold text-foreground text-left">{item.question}</span>
                  <ChevronDown size={20} className={`text-cyan-600 transition-transform ${openFAQ === i ? "rotate-180" : ""}`} />
                </button>
                {openFAQ === i && (
                  <div className="px-6 py-4 bg-cyan-50 border-t border-gray-200 text-muted-foreground">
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
