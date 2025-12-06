import { useState, useEffect } from "react";
import { CheckCircle, Shield, Car, ChevronDown, FileText, Clock, DollarSign, Truck } from "lucide-react";
import { Link, useRoute } from "wouter";
import { trackVisit } from "@/lib/tracking";
import heroImage from "@assets/generated_images/vehicle_transport_liability_hero.png";

interface FAQItem {
  question: string;
  answer: string;
}

export default function RCV() {
  const [, params] = useRoute("/:produtor/produtos/rcv");
  
  useEffect(() => {
    if (params?.produtor) {
      trackVisit(params.produtor, `/${params.produtor}/produtos/rcv`);
    }
  }, [params?.produtor]);

  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      question: "O que é o seguro RCV?",
      answer: "O RCV (Responsabilidade Civil do Transportador de Veículos) é um seguro que protege transportadoras especializadas em transporte de veículos (cegonhas) contra danos causados aos veículos transportados durante o trajeto."
    },
    {
      question: "Quais veículos podem ser transportados com cobertura RCV?",
      answer: "O seguro cobre transporte de automóveis, motocicletas, caminhonetes, vans, SUVs e veículos comerciais leves. Veículos especiais ou de alto valor podem requerer condições específicas."
    },
    {
      question: "Quais são as coberturas do RCV?",
      answer: "As coberturas incluem: danos por colisão, tombamento, incêndio, roubo durante o transporte, danos por fenômenos naturais (granizo, vendaval), e avarias durante carga/descarga."
    },
    {
      question: "Qual a diferença entre RCV e RCTR-C?",
      answer: "O RCV é específico para transporte de veículos (carros em cegonhas), enquanto o RCTR-C é para transporte de cargas em geral. O RCV oferece coberturas específicas para as peculiaridades do transporte automotivo."
    },
    {
      question: "O seguro RCV é obrigatório?",
      answer: "Embora não seja obrigatório por lei como o RCTR-C, o RCV é essencial para proteção do transportador e geralmente exigido pelas montadoras e concessionárias que contratam o serviço de transporte."
    },
    {
      question: "Como funciona a indenização em caso de sinistro?",
      answer: "A indenização é baseada no valor de mercado do veículo transportado na data do sinistro. O processo inclui vistoria técnica, análise da documentação e pagamento em até 30 dias após aprovação."
    },
    {
      question: "O seguro cobre danos durante carga e descarga?",
      answer: "Sim, a maioria das apólices RCV inclui cobertura para operações de carga e descarga, que são momentos críticos onde podem ocorrer avarias nos veículos transportados."
    },
    {
      question: "Posso contratar RCV para uma única viagem?",
      answer: "Sim, é possível contratar tanto apólices anuais (para operações regulares) quanto apólices avulsas para viagens específicas. Consulte a melhor opção para sua operação."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="relative pt-20 pb-16 bg-gradient-to-br from-indigo-800 via-indigo-900 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={heroImage} alt="Transporte de Veículos" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <Car className="w-10 h-10 text-indigo-300" />
            <span className="text-indigo-200 font-medium">Transporte de Veículos</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">Seguro RCV</h1>
          <p className="text-xl text-indigo-100 max-w-2xl mb-8">Responsabilidade Civil do Transportador de Veículos. Proteção especializada para cegonhas e transportadoras de automóveis.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contato">
              <a data-testid="button-cotacao-rcv" className="inline-block bg-white text-indigo-800 px-8 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition-colors">
                Solicitar Cotação
              </a>
            </Link>
            <button data-testid="button-planos-rcv" className="bg-indigo-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-600 transition-colors border border-indigo-600">
              Conhecer Coberturas
            </button>
          </div>
        </div>
      </section>

      <section className="py-12 bg-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "R$2M+", label: "Limite por Viagem" },
              { value: "12", label: "Veículos por Cegonha" },
              { value: "24h", label: "Suporte Emergencial" },
              { value: "100%", label: "Cobertura Nacional" }
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-3xl font-bold text-indigo-800">{stat.value}</p>
                <p className="text-gray-600 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Coberturas Especializadas</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">Proteção completa para operações de transporte de veículos</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Shield className="w-6 h-6 text-indigo-600" />
                Coberturas Básicas
              </h3>
              <ul className="space-y-4">
                {[
                  { title: "Colisão e Tombamento", desc: "Danos aos veículos por acidentes rodoviários" },
                  { title: "Incêndio e Explosão", desc: "Cobertura total contra fogo na cegonha" },
                  { title: "Fenômenos Naturais", desc: "Granizo, vendaval e inundações" },
                  { title: "Roubo em Trânsito", desc: "Furto ou roubo durante o transporte" }
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 bg-indigo-50 p-4 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-gray-900">{item.title}</p>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Truck className="w-6 h-6 text-indigo-600" />
                Coberturas Adicionais
              </h3>
              <ul className="space-y-4">
                {[
                  { title: "Carga e Descarga", desc: "Avarias durante operações de embarque" },
                  { title: "Despesas Extraordinárias", desc: "Custos adicionais em sinistros" },
                  { title: "Responsabilidade Civil", desc: "Danos a terceiros durante operação" },
                  { title: "Assistência 24h", desc: "Guincho e socorro mecânico para cegonha" }
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 bg-gray-50 p-4 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-gray-900">{item.title}</p>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Veículos Cobertos</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {["Automóveis", "Motocicletas", "Caminhonetes", "SUVs", "Vans", "Utilitários", "Pickups", "Hatches", "Sedans", "Esportivos", "Elétricos", "Híbridos"].map((tipo, i) => (
              <div key={i} className="bg-white p-4 rounded-lg text-center shadow-sm hover:shadow-md transition-shadow">
                <p className="font-medium text-gray-800">{tipo}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Por que Contratar?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: FileText, title: "Exigência Comercial", desc: "Montadoras e concessionárias exigem o seguro para contratar serviços de transporte de veículos novos." },
              { icon: DollarSign, title: "Proteção do Patrimônio", desc: "Cada cegonha transporta até R$2 milhões em veículos. Proteja-se contra perdas significativas." },
              { icon: Clock, title: "Processo Simplificado", desc: "Sinistros resolvidos rapidamente com documentação simplificada e pagamento ágil." }
            ].map((item, i) => (
              <div key={i} className="bg-indigo-50 p-8 rounded-xl text-center">
                <item.icon className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
                <h3 className="font-bold text-xl text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Como Funciona</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Dados da Operação", desc: "Informe frota, rotas e volume mensal" },
              { step: "2", title: "Análise Especializada", desc: "Avaliamos riscos do transporte" },
              { step: "3", title: "Proposta Sob Medida", desc: "Coberturas adequadas à operação" },
              { step: "4", title: "Transporte Seguro", desc: "Veículos protegidos em cada viagem" }
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="bg-white p-8 rounded-lg shadow-sm text-center">
                  <div className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold mx-auto mb-4">{item.step}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
                {i < 3 && <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-6 h-1 bg-indigo-600"></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Perguntas Frequentes</h2>
          <p className="text-center text-gray-600 mb-12">Tire suas dúvidas sobre o Seguro RCV</p>
          <div className="space-y-3">
            {faqItems.map((item, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden hover:border-indigo-300 transition-colors">
                <button data-testid={`button-faq-rcv-${index}`} onClick={() => setOpenFAQ(openFAQ === index ? null : index)} className="w-full px-6 py-4 flex items-center justify-between hover:bg-indigo-50 transition-colors">
                  <span className="font-semibold text-gray-900 text-left">{item.question}</span>
                  <ChevronDown size={20} className={`text-indigo-600 flex-shrink-0 transition-transform ${openFAQ === index ? 'rotate-180' : ''}`} />
                </button>
                {openFAQ === index && <div className="px-6 py-4 bg-indigo-50 border-t border-gray-200 text-gray-600">{item.answer}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-indigo-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Proteja Sua Operação</h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">Seguro especializado para transporte de veículos. Cotação rápida e condições competitivas.</p>
          <Link href="/contato">
            <a data-testid="button-cta-rcv" className="inline-block bg-white text-indigo-800 px-10 py-4 rounded-lg font-semibold hover:bg-indigo-50 transition-colors text-lg">
              Solicitar Cotação Gratuita
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
