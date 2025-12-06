import { useState, useEffect } from "react";
import { CheckCircle, Shield, AlertTriangle, ChevronDown, Sprout, CloudRain, Bug, Sun, ThermometerSun, Droplets } from "lucide-react";
import { Link, useRoute } from "wouter";
import { trackVisit } from "@/lib/tracking";
import heroImage from "@assets/generated_images/agricultural_crop_insurance_hero.png";

interface FAQItem {
  question: string;
  answer: string;
}

export default function Lavoura() {
  const [, params] = useRoute("/:produtor/produtos/lavoura");
  
  useEffect(() => {
    if (params?.produtor) {
      trackVisit(params.produtor, `/${params.produtor}/produtos/lavoura`);
    }
  }, [params?.produtor]);

  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      question: "Quais culturas podem ser seguradas?",
      answer: "O seguro agrícola cobre uma ampla variedade de culturas, incluindo: soja, milho, trigo, arroz, feijão, algodão, café, cana-de-açúcar, frutas (laranja, maçã, uva), hortaliças, além de pastagens e florestas plantadas. Consulte-nos para verificar a disponibilidade na sua região."
    },
    {
      question: "Quais riscos climáticos são cobertos?",
      answer: "As principais coberturas incluem: seca/estiagem prolongada, chuva excessiva, granizo, geada, ventos fortes, inundação, variação excessiva de temperatura, raio, tromba d'água e incêndio. Algumas apólices também cobrem pragas e doenças não controláveis."
    },
    {
      question: "Como é calculada a indenização?",
      answer: "A indenização é baseada na diferença entre a produtividade esperada (garantida na apólice) e a produtividade efetiva obtida após o sinistro. O valor é multiplicado pelo preço do produto definido na contratação. A vistoria técnica é essencial para comprovar a perda."
    },
    {
      question: "Existe subsídio do governo para o seguro rural?",
      answer: "Sim! O Programa de Subvenção ao Prêmio do Seguro Rural (PSR) oferece subsídios de 20% a 40% do prêmio, dependendo da cultura e região. Isso torna o seguro muito mais acessível. Nós auxiliamos em todo o processo de solicitação do subsídio."
    },
    {
      question: "Qual o prazo para contratar o seguro?",
      answer: "O seguro deve ser contratado antes do plantio ou até uma fase específica do desenvolvimento da cultura (geralmente antes do florescimento). Após esses prazos, a contratação não é permitida para evitar seleção adversa de riscos."
    },
    {
      question: "Como comunicar um sinistro?",
      answer: "Ao identificar perdas na lavoura, comunique imediatamente à seguradora através do corretor ou canal de atendimento. Não realize colheita na área afetada sem autorização. Um perito agrícola será enviado para avaliar os danos e emitir laudo técnico."
    },
    {
      question: "O seguro cobre perdas por pragas e doenças?",
      answer: "Algumas apólices incluem cobertura para pragas e doenças não controláveis, desde que comprovado que foram adotadas todas as medidas preventivas recomendadas. É importante verificar as condições específicas do contrato."
    },
    {
      question: "Posso segurar apenas parte da minha área plantada?",
      answer: "Sim, você pode escolher segurar toda a área ou apenas parte dela. No entanto, recomendamos segurar a totalidade para garantir proteção completa do seu investimento. Algumas seguradoras oferecem descontos para áreas maiores."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 bg-gradient-to-br from-green-700 via-green-800 to-green-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={heroImage} alt="Lavoura" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <Sprout className="w-10 h-10 text-green-300" />
            <span className="text-green-200 font-medium">Seguro Agrícola</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">Seguro Lavoura</h1>
          <p className="text-xl text-green-100 max-w-2xl mb-8">Proteção completa para sua produção agrícola contra riscos climáticos, pragas e doenças. Garanta a tranquilidade da sua safra.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contato">
              <a data-testid="button-cotacao-lavoura" className="inline-block bg-white text-green-700 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors">
                Solicitar Cotação
              </a>
            </Link>
            <button data-testid="button-planos-lavoura" className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-500 transition-colors border border-green-500">
              Conhecer Coberturas
            </button>
          </div>
        </div>
      </section>

      {/* Estatísticas */}
      <section className="py-12 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "40%", label: "Subsídio do Governo" },
              { value: "30+", label: "Culturas Cobertas" },
              { value: "24h", label: "Vistoria Emergencial" },
              { value: "100%", label: "Perda Total Coberta" }
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-3xl font-bold text-green-700">{stat.value}</p>
                <p className="text-gray-600 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Riscos Cobertos */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Riscos Cobertos</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">Proteção abrangente contra os principais eventos que podem afetar sua produção</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: CloudRain, title: "Chuva Excessiva", desc: "Cobertura para perdas causadas por precipitação acima do normal, enchentes e alagamentos" },
              { icon: Sun, title: "Seca e Estiagem", desc: "Proteção contra falta de chuvas e baixa umidade do solo que comprometem a produção" },
              { icon: ThermometerSun, title: "Geada", desc: "Indenização por danos causados por baixas temperaturas e formação de gelo" },
              { icon: AlertTriangle, title: "Granizo", desc: "Cobertura completa para danos físicos às plantas causados por tempestades de granizo" },
              { icon: Bug, title: "Pragas e Doenças", desc: "Proteção contra infestações e doenças não controláveis mesmo com manejo adequado" },
              { icon: Droplets, title: "Variação Climática", desc: "Cobertura para eventos extremos de temperatura e umidade fora do padrão" }
            ].map((item, i) => (
              <div key={i} className="bg-green-50 p-8 rounded-xl hover:shadow-lg transition-shadow">
                <item.icon className="w-10 h-10 text-green-600 mb-4" />
                <h3 className="font-bold text-lg text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culturas Seguráveis */}
      <section className="py-16 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Culturas Seguráveis</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              "Soja", "Milho", "Trigo", "Arroz", "Feijão", "Algodão",
              "Café", "Cana-de-açúcar", "Laranja", "Maçã", "Uva", "Tomate",
              "Batata", "Cebola", "Alho", "Mandioca", "Amendoim", "Girassol"
            ].map((cultura, i) => (
              <div key={i} className="bg-white p-4 rounded-lg text-center shadow-sm hover:shadow-md transition-shadow">
                <p className="font-medium text-gray-800">{cultura}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vantagens do Seguro */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Por que Contratar?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              {[
                { title: "Subsídio Governamental", desc: "Aproveite até 40% de desconto no prêmio através do PSR - Programa de Subvenção ao Seguro Rural" },
                { title: "Garantia de Renda", desc: "Proteja seu fluxo de caixa mesmo em anos de perdas significativas na produção" },
                { title: "Acesso a Crédito", desc: "O seguro rural facilita a obtenção de financiamentos agrícolas junto aos bancos" }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900">{item.title}</h3>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-6">
              {[
                { title: "Vistoria Especializada", desc: "Peritos agrônomos qualificados para avaliação precisa dos danos em sua lavoura" },
                { title: "Pagamento Rápido", desc: "Após aprovação do sinistro, a indenização é paga em até 30 dias" },
                { title: "Cobertura Flexível", desc: "Escolha o nível de cobertura e franquia que melhor se adapta ao seu orçamento" }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <Shield className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900">{item.title}</h3>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section className="py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Como Funciona</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Solicite Cotação", desc: "Informe os dados da sua lavoura e área plantada" },
              { step: "2", title: "Análise Técnica", desc: "Avaliamos riscos e definimos a melhor cobertura" },
              { step: "3", title: "Proposta", desc: "Receba sua proposta personalizada com subsídio" },
              { step: "4", title: "Proteção Ativa", desc: "Sua safra está protegida durante todo o ciclo" }
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="bg-white p-8 rounded-lg shadow-sm text-center">
                  <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
                {i < 3 && (
                  <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-6 h-1 bg-green-600"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Perguntas Frequentes</h2>
          <p className="text-center text-gray-600 mb-12">Tire suas dúvidas sobre o Seguro Lavoura</p>
          
          <div className="space-y-3">
            {faqItems.map((item, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden hover:border-green-300 transition-colors">
                <button
                  data-testid={`button-faq-lavoura-${index}`}
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-green-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 text-left">{item.question}</span>
                  <ChevronDown 
                    size={20} 
                    className={`text-green-600 flex-shrink-0 transition-transform ${openFAQ === index ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFAQ === index && (
                  <div className="px-6 py-4 bg-green-50 border-t border-gray-200 text-gray-600">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Proteja Sua Safra Agora</h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">Aproveite o subsídio do governo e garanta a tranquilidade da sua produção. Cotação rápida e sem compromisso.</p>
          <Link href="/contato">
            <a data-testid="button-cta-lavoura" className="inline-block bg-white text-green-700 px-10 py-4 rounded-lg font-semibold hover:bg-green-50 transition-colors text-lg">
              Solicitar Cotação Gratuita
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
