import { useState, useEffect } from "react";
import { CheckCircle, Shield, Truck, ChevronDown, Settings, BarChart, Users, DollarSign } from "lucide-react";
import { Link, useRoute } from "wouter";
import { trackVisit } from "@/lib/tracking";
import heroImage from "@assets/generated_images/fleet_insurance_hero_image.png";

interface FAQItem {
  question: string;
  answer: string;
}

export default function Frota() {
  const [, params] = useRoute("/:produtor/produtos/frota");
  
  useEffect(() => {
    if (params?.produtor) {
      trackVisit(params.produtor, `/${params.produtor}/produtos/frota`);
    }
  }, [params?.produtor]);

  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      question: "Quantos veículos preciso para contratar seguro de frota?",
      answer: "A maioria das seguradoras considera frota a partir de 5 veículos. Algumas aceitam a partir de 3 veículos. Quanto maior a frota, melhores são as condições de negociação e descontos disponíveis."
    },
    {
      question: "Quais são as vantagens do seguro de frota?",
      answer: "As principais vantagens incluem: gestão centralizada de todos os veículos, descontos progressivos por volume, condições especiais de franquia, renovação simplificada, relatórios gerenciais, e possibilidade de incluir/excluir veículos durante a vigência."
    },
    {
      question: "Posso misturar diferentes tipos de veículos na mesma frota?",
      answer: "Sim, você pode incluir automóveis, caminhonetes, vans, caminhões, motos e outros veículos na mesma apólice de frota. Cada categoria terá sua própria taxa, mas a gestão é unificada."
    },
    {
      question: "Como funciona a inclusão de novos veículos?",
      answer: "Novos veículos podem ser incluídos a qualquer momento através de endosso. A inclusão é rápida e o veículo fica protegido imediatamente. O prêmio é calculado pro-rata pelo período restante da apólice."
    },
    {
      question: "O que acontece se eu vender um veículo da frota?",
      answer: "Ao vender um veículo, basta solicitar a baixa na apólice. Você receberá o crédito proporcional ao período não utilizado, que pode ser usado para novos veículos ou abatido na renovação."
    },
    {
      question: "O seguro de frota inclui rastreamento?",
      answer: "Algumas apólices incluem rastreamento ou oferecem descontos para frotas rastreadas. O rastreamento pode ser contratado separadamente ou como parte de uma solução integrada de gestão de frota."
    },
    {
      question: "Como é feita a renovação do seguro de frota?",
      answer: "A renovação pode ser anual ou plurianual. Oferecemos renovação antecipada com condições especiais. Todo o processo é simplificado, mantendo o histórico da frota e benefícios acumulados."
    },
    {
      question: "Existe desconto por bom histórico de sinistros?",
      answer: "Sim, frotas com baixo índice de sinistralidade recebem bonificações significativas. Um bom gerenciamento de frota e política de prevenção de acidentes podem reduzir o prêmio em até 40%."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="relative pt-20 pb-16 bg-gradient-to-br from-teal-700 via-teal-800 to-teal-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={heroImage} alt="Frota de Veículos" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <Truck className="w-10 h-10 text-teal-300" />
            <span className="text-teal-200 font-medium">Gestão de Frotas</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">Seguro Frota</h1>
          <p className="text-xl text-teal-100 max-w-2xl mb-8">Proteção completa e gestão centralizada para todos os veículos da sua empresa. Descontos progressivos e condições especiais.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contato">
              <a data-testid="button-cotacao-frota" className="inline-block bg-white text-teal-700 px-8 py-3 rounded-lg font-semibold hover:bg-teal-50 transition-colors">
                Solicitar Cotação
              </a>
            </Link>
            <button data-testid="button-planos-frota" className="bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-500 transition-colors border border-teal-500">
              Conhecer Benefícios
            </button>
          </div>
        </div>
      </section>

      <section className="py-12 bg-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "Até 40%", label: "Desconto por Volume" },
              { value: "5+", label: "Veículos Mínimo" },
              { value: "100%", label: "Gestão Unificada" },
              { value: "24/7", label: "Assistência Nacional" }
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-3xl font-bold text-teal-700">{stat.value}</p>
                <p className="text-gray-600 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Coberturas Incluídas</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">Proteção completa para toda sua frota em uma única apólice</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Shield className="w-6 h-6 text-teal-600" />
                Coberturas Básicas
              </h3>
              <ul className="space-y-4">
                {[
                  { title: "Colisão e Roubo", desc: "Proteção completa para cada veículo da frota" },
                  { title: "Incêndio e Explosão", desc: "Cobertura contra danos por fogo" },
                  { title: "Responsabilidade Civil", desc: "Danos causados a terceiros" },
                  { title: "Vidros e Acessórios", desc: "Proteção para vidros, faróis e retrovisores" }
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 bg-teal-50 p-4 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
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
                <Settings className="w-6 h-6 text-teal-600" />
                Benefícios Exclusivos
              </h3>
              <ul className="space-y-4">
                {[
                  { title: "Assistência 24h", desc: "Guincho, socorro mecânico e chaveiro" },
                  { title: "Carro Reserva", desc: "Veículo substituto durante reparos" },
                  { title: "Gestão Online", desc: "Portal para gerenciar toda a frota" },
                  { title: "Relatórios Gerenciais", desc: "Análises e indicadores de desempenho" }
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 bg-gray-50 p-4 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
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

      <section className="py-16 bg-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Tipos de Veículos</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {["Automóveis", "Caminhonetes", "Vans", "Caminhões", "Motos", "Utilitários", "Pickups", "SUVs", "Ônibus", "Micro-ônibus", "Tratores", "Máquinas"].map((tipo, i) => (
              <div key={i} className="bg-white p-4 rounded-lg text-center shadow-sm hover:shadow-md transition-shadow">
                <p className="font-medium text-gray-800">{tipo}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Vantagens do Seguro Frota</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: DollarSign, title: "Economia Significativa", desc: "Descontos de até 40% em relação a apólices individuais. Quanto maior a frota, maior o desconto." },
              { icon: BarChart, title: "Gestão Simplificada", desc: "Todas as apólices em um único contrato. Portal online para gerenciar inclusões, exclusões e sinistros." },
              { icon: Users, title: "Atendimento Dedicado", desc: "Gestor de conta exclusivo para sua empresa. Suporte prioritário em sinistros e dúvidas." }
            ].map((item, i) => (
              <div key={i} className="bg-teal-50 p-8 rounded-xl text-center">
                <item.icon className="w-12 h-12 text-teal-600 mx-auto mb-4" />
                <h3 className="font-bold text-xl text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Como Funciona</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Levantamento", desc: "Informe os veículos e uso da frota" },
              { step: "2", title: "Análise de Perfil", desc: "Avaliamos riscos e histórico" },
              { step: "3", title: "Proposta Sob Medida", desc: "Coberturas e franquias ideais" },
              { step: "4", title: "Gestão Contínua", desc: "Suporte durante toda a vigência" }
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="bg-white p-8 rounded-lg shadow-sm text-center">
                  <div className="w-12 h-12 bg-teal-600 text-white rounded-full flex items-center justify-center font-bold mx-auto mb-4">{item.step}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
                {i < 3 && <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-6 h-1 bg-teal-600"></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Perguntas Frequentes</h2>
          <p className="text-center text-gray-600 mb-12">Tire suas dúvidas sobre o Seguro Frota</p>
          <div className="space-y-3">
            {faqItems.map((item, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden hover:border-teal-300 transition-colors">
                <button data-testid={`button-faq-frota-${index}`} onClick={() => setOpenFAQ(openFAQ === index ? null : index)} className="w-full px-6 py-4 flex items-center justify-between hover:bg-teal-50 transition-colors">
                  <span className="font-semibold text-gray-900 text-left">{item.question}</span>
                  <ChevronDown size={20} className={`text-teal-600 flex-shrink-0 transition-transform ${openFAQ === index ? 'rotate-180' : ''}`} />
                </button>
                {openFAQ === index && <div className="px-6 py-4 bg-teal-50 border-t border-gray-200 text-gray-600">{item.answer}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-teal-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Proteja Sua Frota</h2>
          <p className="text-xl text-teal-100 mb-8 max-w-2xl mx-auto">Gestão centralizada, economia garantida. Solicite uma cotação e descubra quanto pode economizar.</p>
          <Link href="/contato">
            <a data-testid="button-cta-frota" className="inline-block bg-white text-teal-700 px-10 py-4 rounded-lg font-semibold hover:bg-teal-50 transition-colors text-lg">
              Solicitar Cotação Gratuita
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
