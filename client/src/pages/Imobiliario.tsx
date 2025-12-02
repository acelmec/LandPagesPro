import { useState, useEffect } from "react";
import { Building2, FileText, Shield, ChevronDown } from "lucide-react";
import { Link, useRoute } from "wouter";
import { trackVisit } from "@/lib/tracking";

interface FAQItem {
  question: string;
  answer: string;
}

export default function Imobiliario() {
  const [, params] = useRoute("/:produtor/produtos/:produto");
  useEffect(() => {
    if (params?.produtor && params?.produto) {
      trackVisit(params.produtor, `/${params.produtor}/produtos/imobiliario`);
    }
  }, [params?.produtor, params?.produto]);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      question: "O seguro imobiliário cobre apenas a estrutura ou também os bens?",
      answer: "Depende da modalidade contratada. O Seguro Predial cobre apenas a estrutura do imóvel. O Seguro Multirriscos cobre estrutura + bens/contenção do imóvel + responsabilidade civil. Para propriedades de alto valor, recomenda-se contratar ambas as coberturas."
    },
    {
      question: "Qual é o valor mínimo para contratar seguro imobiliário?",
      answer: "Não existe limite mínimo obrigatório, mas seguradoras geralmente aceitam propriedades a partir de R$ 100 mil. Para imóveis de maior valor (acima de R$ 500 mil), é recomendável análise e vistoria especializada."
    },
    {
      question: "Como funciona a avaliação de propriedades de alto valor?",
      answer: "Para imóveis premium, a seguradora realiza vistoria detalhada com perito especializado. Avalia: localização, estrutura, sistemas de segurança, acabamentos, proximidade com riscos. O resultado determina a classe de risco e o prêmio final."
    },
    {
      question: "O que é Valor de Reposição em Novo?",
      answer: "É o valor que a seguradora usará para reconstruir o imóvel em caso de sinistro total. Sempre preferível ao valor de mercado, pois o mercado pode estar depreciado. Importante revisar este valor anualmente."
    },
    {
      question: "Imóvel alugado precisa de autorização do proprietário?",
      answer: "Sim. Se você aluga o imóvel, o proprietário deve autorizar e ser incluído como beneficiário. Muitos contratos de aluguel exigem que o inquilino mantenha seguro. Isso protege ambas as partes."
    },
    {
      question: "O seguro imobiliário cobre reformas não autorizadas?",
      answer: "Não. Se você fizer reformas/ampliações sem avisar a seguradora, essas áreas podem não estar cobertas. Sempre comunique mudanças estruturais e atualize o valor segurado."
    },
    {
      question: "Há cobertura para contenção de água (piscina, cisterna)?",
      answer: "Sim, é cobertura adicional. Protege contra vazamentos e rompimentos de estruturas de contenção. Para propriedades com piscina/lago, recomenda-se contratar esta cobertura."
    },
    {
      question: "Quanto tempo a seguradora leva para pagar indenização?",
      answer: "Lei obriga até 30 dias após entrega de documentação completa. Para sinistros complexos (grandes estruturas), pode levar mais. Recomenda-se acompanhar com a seguradora."
    },
    {
      question: "O que é Subscrição de Risco em Seguros Imobiliários?",
      answer: "É o processo de análise pela seguradora do imóvel e seu risco. Avalia: localização (roubo, enchente), estrutura (idade, material), ocupação, sistemas de proteção. Define se aprova e em que classe de risco."
    },
    {
      question: "Imóvel desocupado tem cobertura reduzida?",
      answer: "Sim. Imóvel desocupado por mais de 30-60 dias (varia por apólice) pode ter exclusões ou prêmios maiores. Comunique sempre à seguradora se o imóvel ficará vazio por período prolongado."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="pt-20 pb-16 bg-gradient-to-br from-cyan-500 via-cyan-600 to-cyan-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">Seguro Imobiliário Premium</h1>
          <p className="text-xl text-cyan-100 max-w-2xl mb-8">Proteção completa para propriedades de alto valor. Cobertura abrangente para imóveis residenciais e comerciais.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contato">
              <a className="inline-block bg-white text-cyan-600 px-8 py-3 rounded-lg font-semibold hover:bg-cyan-50 transition-colors">
                Solicitar Avaliação
              </a>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Building2, title: "Estrutura Premium", desc: "Cobertura completa de estrutura em imóveis de alto padrão" },
              { icon: FileText, title: "Bens e Contenção", desc: "Proteção para bens internos e estruturas de contenção" },
              { icon: Shield, title: "Responsabilidade", desc: "Cobertura de RC patrimonial e pessoal" }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-xl border border-cyan-200 shadow-subtle">
                <item.icon className="w-10 h-10 text-cyan-600 mb-4" />
                <h3 className="font-bold text-lg text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Tipos de Cobertura</h2>
          <div className="space-y-6">
            <div className="bg-cyan-50 p-8 rounded-xl border border-cyan-200">
              <h3 className="text-2xl font-bold text-foreground mb-3">Seguro Predial</h3>
              <p className="text-muted-foreground mb-4">Cobre exclusivamente a estrutura do imóvel contra incêndio, explosão, raio, vendaval e outros riscos especificados.</p>
            </div>
            <div className="bg-cyan-50 p-8 rounded-xl border border-cyan-200">
              <h3 className="text-2xl font-bold text-foreground mb-3">Seguro Multirriscos</h3>
              <p className="text-muted-foreground mb-4">Cobertura abrangente incluindo estrutura, bens internos, contenção (piscina), responsabilidade civil e coberturas extras.</p>
            </div>
            <div className="bg-cyan-50 p-8 rounded-xl border border-cyan-200">
              <h3 className="text-2xl font-bold text-foreground mb-3">Valores em Repouso</h3>
              <p className="text-muted-foreground mb-4">Proteção de bens de valor (arte, joias, coleções) em imóvels residenciais com limite específico e avaliação prévia.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-cyan-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Perguntas Frequentes</h2>
          <div className="space-y-3">
            {faqItems.map((item, index) => (
              <div key={index} className="border border-cyan-200 rounded-lg overflow-hidden bg-white hover:border-cyan-300 transition-colors">
                <button
                  data-testid={`button-faq-imobiliario-${index}`}
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-cyan-50 transition-colors"
                >
                  <span className="font-semibold text-foreground text-left">{item.question}</span>
                  <ChevronDown 
                    size={20} 
                    className={`text-cyan-600 flex-shrink-0 transition-transform ${openFAQ === index ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFAQ === index && (
                  <div className="px-6 py-4 bg-cyan-50 border-t border-cyan-200 text-muted-foreground">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-cyan-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Proteja Seu Patrimônio</h2>
          <p className="text-xl text-cyan-100 mb-8 max-w-2xl mx-auto">Avaliação completa e proposta personalizada para sua propriedade de alto valor.</p>
          <Link href="/contato">
            <a className="inline-block bg-white text-cyan-600 px-10 py-4 rounded-lg font-semibold hover:bg-cyan-50 transition-colors text-lg">
              Solicitar Avaliação
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
