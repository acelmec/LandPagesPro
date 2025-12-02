import { useState, useEffect } from "react";
import { Building2, Users, Shield, ChevronDown } from "lucide-react";
import { Link, useRoute } from "wouter";
import { trackVisit } from "@/lib/tracking";

interface FAQItem {
  question: string;
  answer: string;
}

export default function Condominio() {
  const [, params] = useRoute("/:produtor/produtos/:produto");
  useEffect(() => {
    if (params?.produtor && params?.produto) {
      trackVisit(params.produtor, `/${params.produtor}/produtos/condominio`);
    }
  }, [params?.produtor, params?.produto]);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      question: "O que é seguro de condomínio?",
      answer: "Seguro de condomínio protege a estrutura comum do edifício (fachada, telhado, áreas comuns, elevadores, muros). Cobre danos por incêndio, explosão, roubo de equipamentos, vandalismo e danos estruturais. É contratado pelo condomínio (não por unidade), e o custo é dividido entre todos os moradores."
    },
    {
      question: "Qual é a diferença entre seguro do condomínio e do apartamento?",
      answer: "Seguro do condomínio: protege áreas comuns e estrutura do prédio. Seguro do apartamento (residencial): protege apenas sua unidade, móveis, pertences. Recomenda-se ter ambos para proteção completa: condomínio protege o prédio, residencial protege seu patrimônio."
    },
    {
      question: "O que está coberto no seguro de condomínio?",
      answer: "Geralmente cobre: fachada e estrutura, telhado, fundação, lajes, escadas, corredores, hall, garagem, piscina, quadra, elevadores, equipamentos (bombas, geradores), muros, portaria, áreas de lazer. Não cobre: unidades individuais (responsabilidade do síndico levantar coberturas adicionais)."
    },
    {
      question: "Quanto custa o seguro do condomínio?",
      answer: "Preço varia conforme: tamanho do prédio, valor de construção, idade, localização, tipos de cobertura. Geralmente 0,5-2% do valor do imóvel por ano. Exemplo: condomínio avaliado em R$ 10 milhões com cobertura de 1% custa R$ 100 mil/ano, dividido entre os proprietários."
    },
    {
      question: "Quem contrata o seguro de condomínio?",
      answer: "Responsabilidade do síndico ou administradora do condomínio. O síndico deve apresentar ao condomínio propostas, fazer votação na assembleia, e contratar a melhor opção. O custo é incluído na taxa condominial que cada morador paga."
    },
    {
      question: "Posso ter seguro residencial + condomínio?",
      answer: "Sim e recomenda-se muito. Exemplo prático: incêndio na unidade destrói seu apartamento (cobre seguro residencial) e também prejudica fachada e estrutura (cobre seguro condomínio). Ter ambos garante proteção completa. Muitos bancos exigem seguro residencial em financiamento, e condomínio protege o imóvel inteiro."
    },
    {
      question: "O sinistro no condomínio recai sobre todos os moradores?",
      answer: "Não diretamente. Quando há sinistro (ex: incêndio na garagem), a seguradora do condomínio cobre os danos. Se a indenização não for suficiente, pode haver taxa extraordinária votada em assembleia para cobrir diferença. Por isso seguro com cobertura adequada é importante para evitar taxas extras."
    },
    {
      question: "O seguro de condomínio cobre roubo de carros na garagem?",
      answer: "Depende da apólice. Geralmente cobre danos estruturais da garagem (portão, piso) mas NÃO o roubo do carro (responsabilidade do proprietário contratar seguro auto). Alguns planos têm cobertura de vigilância/segurança. Recomenda-se seguro auto separado para proteção do veículo."
    },
    {
      question: "Como funciona o processo de sinistro?",
      answer: "1) Ocorre dano/sinistro no condomínio; 2) Síndico/administradora avisa seguradora; 3) Perito vistoria os danos; 4) Seguradora aprova indenização; 5) Contrata-se empresa para conserto; 6) Seguradora paga reparos. Processo dura 15-30 dias geralmente."
    },
    {
      question: "Qual é a franquia do seguro de condomínio?",
      answer: "Franquia é o valor que o condomínio paga antes da seguradora cobrir. Varia de 1-5% do valor da perda (mínimo R$ 5-10 mil). Maior franquia = prêmio menor. Recomenda-se analisar qual franquia o condomínio consegue pagar em caso de sinistro, pois pode gerar taxa condominial extra."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">Seguro de Condomínio</h1>
          <p className="text-xl text-blue-100 max-w-2xl mb-8">Proteção completa para estrutura do condomínio. Cobertura de roubo, incêndio, danos estruturais e responsabilidade civil.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contato">
              <a className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Solicitar Cotação
              </a>
            </Link>
            <button className="bg-blue-400 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-300 transition-colors">
              Falar com Consultor
            </button>
          </div>
        </div>
      </section>

      {/* Quick Benefits */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Building2, title: "Proteção Estrutural", desc: "Fachada, telhado, fundação e áreas comuns protegidas" },
              { icon: Users, title: "Segurança Coletiva", desc: "Proteção para todos os moradores do condomínio" },
              { icon: Shield, title: "Cobertura Ampla", desc: "Incêndio, roubo, danos e responsabilidade civil" }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-xl border border-blue-200 shadow-subtle hover:shadow-lg transition-shadow">
                <item.icon className="w-10 h-10 text-blue-600 mb-4" />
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
              <div key={i} className="border border-gray-200 rounded-lg overflow-hidden hover:border-blue-400 transition-colors">
                <button
                  onClick={() => setOpenFAQ(openFAQ === i ? null : i)}
                  className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-blue-50 transition-colors"
                >
                  <span className="font-semibold text-foreground text-left">{item.question}</span>
                  <ChevronDown size={20} className={`text-blue-600 transition-transform ${openFAQ === i ? "rotate-180" : ""}`} />
                </button>
                {openFAQ === i && (
                  <div className="px-6 py-4 bg-blue-50 border-t border-gray-200 text-muted-foreground">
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
