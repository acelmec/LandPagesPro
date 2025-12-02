import { useState, useEffect } from "react";
import { TrendingUp, Home, DollarSign, ChevronDown } from "lucide-react";
import { Link, useRoute } from "wouter";
import { trackVisit } from "@/lib/tracking";

interface FAQItem {
  question: string;
  answer: string;
}

export default function Consorcio() {
  const [, params] = useRoute("/:produtor/produtos/:produto");
  useEffect(() => {
    if (params?.produtor && params?.produto) {
      trackVisit(params.produtor, `/${params.produtor}/produtos/consorcio`);
    }
  }, [params?.produtor, params?.produto]);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      question: "O que é um consórcio e como funciona?",
      answer: "Consórcio é um grupo de pessoas que se unem para adquirir bens (carro, imóvel, equipamentos). Cada integrante contribui com uma parcela mensal (taxa + fundo de reserva). Mensalmente um sorteio escolhe quem receberá o crédito para comprar. Ao final, todos conseguem seu bem."
    },
    {
      question: "Qual é a diferença entre consórcio e financiamento?",
      answer: "Financiamento: você compra agora, paga depois, com juros. Consórcio: você paga antes de receber o bem. Vantagens do consórcio: sem juros, sem análise de crédito rigorosa, pode participar quem não tem renda formal. Desvantagem: pode demorar para sair contemplado (sorteio)."
    },
    {
      question: "Como funciona o sorteio do consórcio?",
      answer: "Mensalmente há um sorteio entre todos os participantes ativos (que não foram contemplados). O sorteado recebe crédito para comprar o bem imediatamente. Também há lances (participantes oferecem valor extra para antecipar) e contemplações por utilidade pública (aposentados, gestantes)."
    },
    {
      question: "Quanto custa uma taxa mensal de consórcio?",
      answer: "Geralmente 3-8% do valor do bem. Exemplo: consórcio de R$ 50 mil com taxa de 6% = R$ 3 mil/mês. O valor fica fixo durante todo o período. Além da taxa, há fundo de reserva (para cobrir inadimplências) e seguro (opcional)."
    },
    {
      question: "Posso sair do consórcio antes de ser contemplado?",
      answer: "Sim, mas perde o direito à contemplação e pode ter devolução reduzida (geralmente 50-70% do que pagou). Quanto mais recente, menor a devolução. Recomenda-se apenas sair por necessidade, pois perderá investimento."
    },
    {
      question: "O que fazer se não conseguir pagar uma parcela?",
      answer: "Comunique imediatamente à administradora. Falta de pagamento suspende participação em sorteios e pode gerar juros/multa. Se atrasar 3+ meses, pode ser excluído do grupo. Existem planos de renegociação com a administradora."
    },
    {
      question: "Devo contratar seguro no consórcio?",
      answer: "Recomenda-se sim. Seguro protege a sua cota em caso de morte/invalidez do consorciado. Se morrer sem seguro, sua família paga o restante ou perde a cota. Com seguro, a família recebe o bem ou dinheiro de volta."
    },
    {
      question: "Consórcio é um bom investimento para comprar imóvel?",
      answer: "Pode ser, se você conseguir ser contemplado nos primeiros ciclos. Vantagens: sem juros, sem análise de crédito apertada, disciplina de poupança. Desvantagens: risco de não ser sorteado por muito tempo, imóvel pode desvalorizarcusto/benefício melhor que financiamento com juros alto."
    },
    {
      question: "Qual é o tempo médio para ser contemplado?",
      answer: "Depende do número de participantes e sua disposição de dar lances. Com sorteio puro: 1-6 anos (em média 3-4 anos). Com lances agressivos: pode ser contemplado em meses. Calculadora de probabilidade deve ser consultada antes de entrar."
    },
    {
      question: "Consórcio é seguro? Pode quebrar?",
      answer: "Sim é seguro. Consórcios são regulados pela ABNT e possuem fundo de reserve. Caso administradora quebre, há proteção legal do fundo. Escolha administradora estabelecida (Banco do Brasil, Bradesco, Caixa, etc) para maior segurança."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="pt-20 pb-16 bg-gradient-to-br from-green-600 via-green-700 to-green-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">Consórcios de Segurança</h1>
          <p className="text-xl text-green-100 max-w-2xl mb-8">Realize seus sonhos sem juros. Consórcio para carro, imóvel e outros bens com segurança e flexibilidade.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contato">
              <a className="inline-block bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors">
                Saber Mais
              </a>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: TrendingUp, title: "Sem Juros", desc: "Crescimento do capital sem incidência de juros" },
              { icon: Home, title: "Múltiplos Bens", desc: "Consórcios para carro, imóvel, moto e equipamentos" },
              { icon: DollarSign, title: "Segurança", desc: "Regulado e protegido com fundo de reserva" }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-xl border border-green-200 shadow-subtle">
                <item.icon className="w-10 h-10 text-green-600 mb-4" />
                <h3 className="font-bold text-lg text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Tipos de Consórcio</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Consórcio Auto", desc: "Para compra de carros, motos e utilitários", parcelas: "24-60 meses" },
              { title: "Consórcio Imóvel", desc: "Para compra de casas e apartamentos", parcelas: "100-160 meses" },
              { title: "Consórcio Máquinas", desc: "Para equipamentos e maquinários industriais", parcelas: "36-84 meses" }
            ].map((tipo, i) => (
              <div key={i} className="bg-green-50 p-8 rounded-xl border border-green-200">
                <h3 className="text-xl font-bold text-foreground mb-3">{tipo.title}</h3>
                <p className="text-muted-foreground mb-4">{tipo.desc}</p>
                <p className="text-sm text-foreground font-semibold">Parcelamento: {tipo.parcelas}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-green-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Perguntas Frequentes</h2>
          <div className="space-y-3">
            {faqItems.map((item, index) => (
              <div key={index} className="border border-green-200 rounded-lg overflow-hidden bg-white hover:border-green-300 transition-colors">
                <button
                  data-testid={`button-faq-consorcio-${index}`}
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-green-50 transition-colors"
                >
                  <span className="font-semibold text-foreground text-left">{item.question}</span>
                  <ChevronDown 
                    size={20} 
                    className={`text-green-600 flex-shrink-0 transition-transform ${openFAQ === index ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFAQ === index && (
                  <div className="px-6 py-4 bg-green-50 border-t border-green-200 text-muted-foreground">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-green-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Comece Seu Plano Agora</h2>
          <p className="text-xl text-green-100 mb-8">Consultoria completa e sem compromisso para encontrar o melhor consórcio.</p>
          <Link href="/contato">
            <a className="inline-block bg-white text-green-600 px-10 py-4 rounded-lg font-semibold hover:bg-green-50 transition-colors text-lg">
              Falar com Especialista
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
