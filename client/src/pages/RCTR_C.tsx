import { useState, useEffect } from "react";
import { CheckCircle, Shield, Truck, ChevronDown, Package, FileText, Clock, DollarSign } from "lucide-react";
import { Link, useRoute } from "wouter";
import { trackVisit } from "@/lib/tracking";
import heroImage from "@assets/generated_images/cargo_transport_liability_hero.png";

interface FAQItem {
  question: string;
  answer: string;
}

export default function RCTR_C() {
  const [, params] = useRoute("/:produtor/produtos/rctr-c");
  
  useEffect(() => {
    if (params?.produtor) {
      trackVisit(params.produtor, `/${params.produtor}/produtos/rctr-c`);
    }
  }, [params?.produtor]);

  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      question: "O que é o seguro RCTR-C?",
      answer: "O RCTR-C (Responsabilidade Civil do Transportador Rodoviário de Carga) é um seguro obrigatório que protege o transportador contra danos causados às mercadorias durante o transporte rodoviário. Cobre perdas, avarias e extravios das cargas transportadas."
    },
    {
      question: "O RCTR-C é obrigatório?",
      answer: "Sim, o RCTR-C é obrigatório para todos os transportadores rodoviários de carga no Brasil, conforme Decreto nº 61.867/67. A ausência do seguro pode resultar em multas e impedimento de operação."
    },
    {
      question: "Quais riscos são cobertos pelo RCTR-C?",
      answer: "As coberturas básicas incluem: colisão, capotagem, abalroamento, tombamento, incêndio e explosão do veículo transportador. Coberturas adicionais podem incluir roubo, furto qualificado, limpeza de pista e despesas extraordinárias."
    },
    {
      question: "Qual a diferença entre RCTR-C e RCF-DC?",
      answer: "O RCTR-C cobre danos à carga em acidentes rodoviários (colisão, tombamento, etc.), enquanto o RCF-DC (Responsabilidade Civil Facultativa por Desaparecimento de Carga) cobre roubo e furto qualificado. São seguros complementares."
    },
    {
      question: "Como é calculado o prêmio do RCTR-C?",
      answer: "O prêmio é calculado com base no valor das mercadorias transportadas, tipo de carga, rotas utilizadas, histórico de sinistralidade da transportadora e coberturas adicionais contratadas."
    },
    {
      question: "Como acionar o seguro em caso de sinistro?",
      answer: "Em caso de sinistro, comunique imediatamente à seguradora através do corretor. Registre Boletim de Ocorrência (se aplicável), preserve as evidências, documente os danos com fotos e aguarde a vistoria técnica."
    },
    {
      question: "O seguro cobre transporte de qualquer tipo de carga?",
      answer: "A maioria das cargas é coberta, mas algumas requerem condições especiais: produtos perigosos, cargas frigorificadas, valores elevados (eletrônicos, medicamentos), entre outros. Consulte as condições específicas para sua operação."
    },
    {
      question: "Posso contratar RCTR-C para frota ou por viagem?",
      answer: "Sim, existem duas modalidades: apólice mensal/anual (para frotas e operações regulares) ou apólice avulsa (por viagem específica). A escolha depende do volume e regularidade das operações de transporte."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="relative pt-20 pb-16 bg-gradient-to-br from-blue-800 via-blue-900 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={heroImage} alt="Transporte de Cargas" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <Truck className="w-10 h-10 text-blue-300" />
            <span className="text-blue-200 font-medium">Responsabilidade Civil do Transportador</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">Seguro RCTR-C</h1>
          <p className="text-xl text-blue-100 max-w-2xl mb-8">Proteção obrigatória para transportadores rodoviários de carga. Cubra sua operação contra danos às mercadorias transportadas.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contato">
              <a data-testid="button-cotacao-rctr-c" className="inline-block bg-white text-blue-800 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Solicitar Cotação
              </a>
            </Link>
            <button data-testid="button-planos-rctr-c" className="bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors border border-blue-600">
              Conhecer Coberturas
            </button>
          </div>
        </div>
      </section>

      <section className="py-12 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "100%", label: "Cobertura Legal" },
              { value: "R$5M+", label: "Limite por Embarque" },
              { value: "24h", label: "Atendimento Sinistro" },
              { value: "30 dias", label: "Pagamento Indenização" }
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-3xl font-bold text-blue-800">{stat.value}</p>
                <p className="text-gray-600 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Coberturas Disponíveis</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">Proteção completa para sua operação de transporte de cargas</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Shield className="w-6 h-6 text-blue-600" />
                Coberturas Básicas
              </h3>
              <ul className="space-y-4">
                {[
                  { title: "Colisão e Tombamento", desc: "Danos à carga por acidentes com o veículo" },
                  { title: "Capotagem", desc: "Perdas decorrentes de capotagem do caminhão" },
                  { title: "Incêndio e Explosão", desc: "Destruição da carga por fogo ou explosão" },
                  { title: "Abalroamento", desc: "Danos em colisão com outros veículos ou objetos" }
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 bg-blue-50 p-4 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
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
                <Package className="w-6 h-6 text-blue-600" />
                Coberturas Adicionais
              </h3>
              <ul className="space-y-4">
                {[
                  { title: "Roubo de Carga (RCF-DC)", desc: "Proteção contra roubo e furto qualificado" },
                  { title: "Limpeza de Pista", desc: "Despesas com remoção de destroços e carga" },
                  { title: "Despesas Extraordinárias", desc: "Custos adicionais em caso de sinistro" },
                  { title: "Transbordo", desc: "Cobertura durante transferência de carga" }
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 bg-gray-50 p-4 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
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

      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Tipos de Carga Cobertos</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {["Grãos", "Alimentos", "Bebidas", "Químicos", "Combustíveis", "Eletrônicos", "Máquinas", "Veículos", "Medicamentos", "Têxteis", "Materiais", "Frigorificados"].map((tipo, i) => (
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
              { icon: FileText, title: "Exigência Legal", desc: "Atenda à legislação e evite multas. O RCTR-C é obrigatório para operações de transporte rodoviário." },
              { icon: DollarSign, title: "Proteção Financeira", desc: "Proteja seu patrimônio contra indenizações por danos às mercadorias de terceiros." },
              { icon: Clock, title: "Atendimento Ágil", desc: "Suporte 24 horas e processo de sinistro simplificado para não parar sua operação." }
            ].map((item, i) => (
              <div key={i} className="bg-blue-50 p-8 rounded-xl text-center">
                <item.icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-bold text-xl text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Como Funciona</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Informe sua Operação", desc: "Dados da frota, rotas e tipos de carga" },
              { step: "2", title: "Análise de Risco", desc: "Avaliamos perfil e definimos coberturas" },
              { step: "3", title: "Proposta Personalizada", desc: "Receba cotação com melhores condições" },
              { step: "4", title: "Operação Protegida", desc: "Sua carga está segurada em todas as viagens" }
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="bg-white p-8 rounded-lg shadow-sm text-center">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mx-auto mb-4">{item.step}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
                {i < 3 && <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-6 h-1 bg-blue-600"></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Perguntas Frequentes</h2>
          <p className="text-center text-gray-600 mb-12">Tire suas dúvidas sobre o Seguro RCTR-C</p>
          <div className="space-y-3">
            {faqItems.map((item, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden hover:border-blue-300 transition-colors">
                <button data-testid={`button-faq-rctr-c-${index}`} onClick={() => setOpenFAQ(openFAQ === index ? null : index)} className="w-full px-6 py-4 flex items-center justify-between hover:bg-blue-50 transition-colors">
                  <span className="font-semibold text-gray-900 text-left">{item.question}</span>
                  <ChevronDown size={20} className={`text-blue-600 flex-shrink-0 transition-transform ${openFAQ === index ? 'rotate-180' : ''}`} />
                </button>
                {openFAQ === index && <div className="px-6 py-4 bg-blue-50 border-t border-gray-200 text-gray-600">{item.answer}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Regularize Sua Operação</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">Contrate o RCTR-C e opere dentro da lei. Cotação rápida e condições especiais para frotas.</p>
          <Link href="/contato">
            <a data-testid="button-cta-rctr-c" className="inline-block bg-white text-blue-800 px-10 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors text-lg">
              Solicitar Cotação Gratuita
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
