import { useState, useEffect } from "react";
import { Heart, TrendingUp, Users, ChevronDown } from "lucide-react";
import { Link, useRoute } from "wouter";
import { trackVisit } from "@/lib/tracking";

interface FAQItem {
  question: string;
  answer: string;
}

export default function Vida() {
  const [, params] = useRoute("/:produtor/produtos/:produto");
  useEffect(() => {
    if (params?.produtor && params?.produto) {
      trackVisit(params.produtor, `/${params.produtor}/produtos/vida`);
    }
  }, [params?.produtor, params?.produto]);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      question: "Quais são os principais tipos de seguro de vida?",
      answer: "Existem três tipos principais: 1) Seguro de Vida Temporário - cobertura por período específico (1-30 anos), mais econômico, paga se morte ocorrer no período; 2) Seguro de Vida Permanente - cobertura por toda a vida, acumula valor resgatável, prêmios mais altos; 3) Seguro de Vida Crédito - exigido por bancos em financiamentos, paga saldo devedor. Cada um atende diferentes necessidades."
    },
    {
      question: "Como funciona a cobertura de morte e invalidez?",
      answer: "Cobertura de Morte: Se o segurado falecer, durante o período coberto, a seguradora paga o capital segurado aos beneficiários indicados. Cobertura de Invalidez: Se o segurado ficar impossibilitado de trabalhar (IAD - invalidez absoluta e definitiva ≥80%, ou ITP - invalidez total permanente ≥60%), recebe a indenização, em alguns planos liberada antes da morte."
    },
    {
      question: "O que é Doenças Graves e como funciona?",
      answer: "É uma cobertura adicional que paga parte ou todo o capital segurado ao diagnóstico confirmado de doenças graves como: câncer, AVC, infarto, insuficiência renal, cirrose, etc. A lista varia por seguradora. Quando a doença é diagnosticada, você recebe o valor (geralmente 25-50% do capital) para tratamento, independente de morte futura."
    },
    {
      question: "Quanto custa um seguro de vida?",
      answer: "Os preços variam bastante: planos básicos começam a partir de R$ 5-15/mês para jovens. Fatores que influenciam: idade (quanto mais jovem, mais barato), saúde (condições pré-existentes aumentam), capital segurado (quanto maior a cobertura, maior o prêmio), coberturas adicionais (cada uma aumenta o valor) e profissão (ocupações de risco custam mais)."
    },
    {
      question: "Qual é o capital segurado ideal para minha família?",
      answer: "Para calcular: some despesas anuais da família × anos que deseja proteger, adicione dívidas pendentes (hipoteca, empréstimos), e considere inflação. Exemplo: Se gastam R$ 60 mil/ano e quer 20 anos de proteção + R$ 50 mil de dívidas = R$ 1.250 mil. Consulte um corretor para personalizar conforme sua situação."
    },
    {
      question: "Posso aumentar a cobertura depois de contratar?",
      answer: "Sim! Você pode solicitar um endosso para aumentar o capital segurado. No entanto, a seguradora pode solicitar nova avaliação de saúde. É recomendável contratar cobertura suficiente inicialmente, pois aumentos futuros podem ter taxas maiores dependendo de mudanças na saúde."
    },
    {
      question: "O que é VGBL e qual a diferença para seguro de vida comum?",
      answer: "VGBL (Vida Gerador de Benefício Livre) é um produto híbrido entre seguro e investimento. Funciona como poupança com proteção de morte. A diferença: seguro de vida comum foca em proteção familiar em caso de morte; VGBL foca em acúmulo de valor com cobertura secundária. VGBL tem benefícios fiscais em tributação diferida."
    },
    {
      question: "Quais situações NÃO são cobertas pelo seguro?",
      answer: "Geralmente NÃO cobrem: suicídio nos primeiros 24 meses, esportes radicais (sem cobertura adicional), doenças pré-existentes não declaradas, atos criminosos do próprio segurado, guerra/motins/terrorismo, e causas de morte por omissão do segurado (negligência grosseira)."
    },
    {
      question: "Fumantes têm seguro mais caro?",
      answer: "Sim! Fumantes pagam premiums significativamente mais altos - geralmente 1,5 a 3 vezes o valor de não-fumantes. A seguradora classifica fumantes como risco elevado. Se parar de fumar, após 12 meses sem fumo, pode solicitar reclassificação e redução de prêmio."
    },
    {
      question: "Posso contratar seguro para meus filhos?",
      answer: "Sim! Muitas seguradoras oferecem cobertura adicional para filhos dependentes. Essa cobertura geralmente cobre filhos menores e, em alguns planos, até 30 anos se estudando. O valor é geralmente 50% do capital principal (máximo R$ 50 mil em muitos planos). Serve para cobrir educação e despesas até ficarem independentes."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-red-500 via-red-600 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">Seguro de Vida Completo</h1>
          <p className="text-xl text-red-100 max-w-2xl mb-8">Garanta o futuro financeiro de sua família com proteção integral. Cobertura de morte, invalidez e doenças graves.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contato">
              <a className="inline-block bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-red-50 transition-colors">
                Conhecer Planos
              </a>
            </Link>
            <button className="bg-red-400 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-300 transition-colors">
              Solicitar Cotação
            </button>
          </div>
        </div>
      </section>

      {/* Quick Benefits */}
      <section className="py-16 bg-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Heart, title: "Proteção Familiar", desc: "Indenização garantida para sua família em qualquer situação" },
              { icon: TrendingUp, title: "Rentabilidade", desc: "Planos com retorno financeiro e acúmulo de valor" },
              { icon: Users, title: "Flexibilidade", desc: "Adapte o plano às suas necessidades específicas" }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-xl border border-red-200 shadow-subtle hover:shadow-lg transition-shadow">
                <item.icon className="w-10 h-10 text-red-600 mb-4" />
                <h3 className="font-bold text-lg text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tipos de Seguro */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Modalidades de Seguro</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-red-50 p-8 rounded-xl border border-red-200">
              <h3 className="text-2xl font-bold text-foreground mb-4">Vida Temporária</h3>
              <ul className="space-y-3 mb-6">
                <li className="flex gap-2">
                  <span className="text-red-600 font-bold">✓</span>
                  <span className="text-foreground">Cobertura por período fixo (1-30 anos)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600 font-bold">✓</span>
                  <span className="text-foreground">Opção mais econômica e simples</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600 font-bold">✓</span>
                  <span className="text-foreground">Ideal para proteger dependentes</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600 font-bold">✓</span>
                  <span className="text-foreground">Prêmios fixos durante vigência</span>
                </li>
              </ul>
              <p className="text-sm text-muted-foreground">Perfeita para quem tem dívidas temporárias ou filhos em idade escolar.</p>
            </div>

            <div className="bg-red-50 p-8 rounded-xl border border-red-200">
              <h3 className="text-2xl font-bold text-foreground mb-4">Vida Permanente</h3>
              <ul className="space-y-3 mb-6">
                <li className="flex gap-2">
                  <span className="text-red-600 font-bold">✓</span>
                  <span className="text-foreground">Cobertura por toda a vida</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600 font-bold">✓</span>
                  <span className="text-foreground">Acumula valor resgatável</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600 font-bold">✓</span>
                  <span className="text-foreground">Componente de investimento</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600 font-bold">✓</span>
                  <span className="text-foreground">Benefícios fiscais (VGBL)</span>
                </li>
              </ul>
              <p className="text-sm text-muted-foreground">Ideal para planejamento de longo prazo e aposentadoria.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Coberturas */}
      <section className="py-20 bg-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Coberturas Disponíveis</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">Coberturas Básicas</h3>
              <ul className="space-y-4">
                {[
                  { title: "Morte Natural", desc: "Capital indenizado aos beneficiários em caso de falecimento" },
                  { title: "Morte Acidental", desc: "Dobro do capital em morte por acidente (em alguns planos)" },
                  { title: "Invalidez Total", desc: "Incapacidade de trabalhar por acidente ou doença" }
                ].map((cov, i) => (
                  <li key={i} className="flex gap-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="font-semibold text-foreground">{cov.title}</p>
                      <p className="text-sm text-muted-foreground">{cov.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">Coberturas Adicionais</h3>
              <ul className="space-y-4">
                {[
                  { title: "Doenças Graves", desc: "Câncer, AVC, infarto, e outras doenças críticas" },
                  { title: "Assistência Funeral", desc: "Cobertura de despesas com funeral e sepultamento" },
                  { title: "Filhos Menores", desc: "Capital adicional para educação (até 50% do principal)" }
                ].map((cov, i) => (
                  <li key={i} className="flex gap-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="font-semibold text-foreground">{cov.title}</p>
                      <p className="text-sm text-muted-foreground">{cov.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Planejamento */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Quanto Capital Você Precisa?</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {[
              { label: "Despesas Anuais", example: "R$ 60 mil" },
              { label: "× Anos", example: "20 anos" },
              { label: "+ Dívidas", example: "R$ 50 mil" },
              { label: "= Capital Ideal", example: "R$ 1.250 mil" }
            ].map((item, i) => (
              <div key={i} className="bg-red-50 p-6 rounded-lg border border-red-200 text-center">
                <p className="text-sm text-muted-foreground mb-2">{item.label}</p>
                <p className="text-2xl font-bold text-red-600">{item.example}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-muted-foreground">Consulte nossos especialistas para um cálculo personalizado.</p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-red-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-4 text-center">Perguntas Frequentes</h2>
          <p className="text-center text-muted-foreground mb-12">Respostas para as principais dúvidas sobre seguro de vida</p>
          
          <div className="space-y-3">
            {faqItems.map((item, index) => (
              <div key={index} className="border border-red-200 rounded-lg overflow-hidden hover:border-red-300 transition-colors bg-white">
                <button
                  data-testid={`button-faq-vida-${index}`}
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-red-50 transition-colors"
                >
                  <span className="font-semibold text-foreground text-left">{item.question}</span>
                  <ChevronDown 
                    size={20} 
                    className={`text-red-600 flex-shrink-0 transition-transform ${openFAQ === index ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFAQ === index && (
                  <div className="px-6 py-4 bg-red-50 border-t border-red-200 text-muted-foreground animate-in fade-in slide-in-from-top-2 duration-200">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-red-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Cuide do Futuro de Sua Família</h2>
          <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">Planos flexíveis com as melhores taxas do mercado. Cobertura personalizada para cada necessidade.</p>
          <Link href="/contato">
            <a className="inline-block bg-white text-red-600 px-10 py-4 rounded-lg font-semibold hover:bg-red-50 transition-colors text-lg">
              Solicitar Cotação Gratuita
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
