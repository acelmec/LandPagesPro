import { useState, useEffect } from "react";
import { CheckCircle, Shield, Home, ChevronDown, Key, FileText, Scale, DollarSign } from "lucide-react";
import { Link, useRoute } from "wouter";
import { trackVisit } from "@/lib/tracking";
import heroImage from "@assets/generated_images/rental_insurance_hero_image.png";

interface FAQItem {
  question: string;
  answer: string;
}

export default function Aluguel() {
  const [, params] = useRoute("/:produtor/produtos/aluguel");
  
  useEffect(() => {
    if (params?.produtor) {
      trackVisit(params.produtor, `/${params.produtor}/produtos/aluguel`);
    }
  }, [params?.produtor]);

  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      question: "O que é o seguro fiança locatícia?",
      answer: "O seguro fiança locatícia substitui a necessidade de fiador ou caução em contratos de aluguel. A seguradora garante ao proprietário o pagamento do aluguel e encargos em caso de inadimplência do inquilino."
    },
    {
      question: "Quais são as vantagens para o proprietário?",
      answer: "O proprietário tem garantia de recebimento dos aluguéis, cobertura para danos ao imóvel, proteção contra encargos não pagos (IPTU, condomínio), e ação de despejo custeada pela seguradora em caso de inadimplência."
    },
    {
      question: "E as vantagens para o inquilino?",
      answer: "O inquilino não precisa de fiador, evita a caução (3 meses de aluguel adiantados), tem aprovação rápida do crédito, e pode parcelar o prêmio do seguro em até 12 vezes."
    },
    {
      question: "Quanto custa o seguro fiança?",
      answer: "O custo geralmente varia entre 1 a 2 vezes o valor do aluguel mensal para cobertura anual. O valor exato depende da análise de crédito do inquilino e das coberturas contratadas."
    },
    {
      question: "Quem paga o seguro fiança?",
      answer: "Normalmente o inquilino paga o seguro, mas isso pode ser negociado entre as partes. O pagamento pode ser feito à vista ou parcelado no cartão de crédito."
    },
    {
      question: "O que acontece se o inquilino não pagar o aluguel?",
      answer: "A seguradora notifica o inquilino e assume o pagamento dos aluguéis ao proprietário após carência de 45-60 dias. Simultaneamente, inicia-se o processo de cobrança e, se necessário, ação de despejo."
    },
    {
      question: "O seguro cobre danos ao imóvel?",
      answer: "Sim, a maioria das apólices inclui cobertura para danos causados pelo inquilino ao imóvel, além de pintura e reparos necessários na devolução do imóvel, dentro de um limite estabelecido."
    },
    {
      question: "Como é feita a análise do inquilino?",
      answer: "A seguradora analisa o histórico de crédito, renda mensal (geralmente 3x o valor do aluguel) e situação cadastral do inquilino. A aprovação costuma sair em até 24 horas."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="relative pt-20 pb-16 bg-gradient-to-br from-orange-600 via-orange-700 to-orange-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={heroImage} alt="Seguro Aluguel" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <Key className="w-10 h-10 text-orange-200" />
            <span className="text-orange-200 font-medium">Seguro Fiança Locatícia</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">Seguro Aluguel</h1>
          <p className="text-xl text-orange-100 max-w-2xl mb-8">Substitua o fiador e a caução por uma garantia segura. Proteção completa para proprietários e facilidade para inquilinos.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contato">
              <a data-testid="button-cotacao-aluguel" className="inline-block bg-white text-orange-700 px-8 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors">
                Solicitar Cotação
              </a>
            </Link>
            <button data-testid="button-planos-aluguel" className="bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-400 transition-colors border border-orange-400">
              Conhecer Coberturas
            </button>
          </div>
        </div>
      </section>

      <section className="py-12 bg-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "Sem Fiador", label: "Dispensa Garantias" },
              { value: "24h", label: "Aprovação Rápida" },
              { value: "12x", label: "Parcelamento" },
              { value: "30 meses", label: "Aluguel Garantido" }
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-3xl font-bold text-orange-700">{stat.value}</p>
                <p className="text-gray-600 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Coberturas Incluídas</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">Proteção completa para o contrato de locação</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Shield className="w-6 h-6 text-orange-600" />
                Para o Proprietário
              </h3>
              <ul className="space-y-4">
                {[
                  { title: "Aluguel Garantido", desc: "Receba o aluguel mesmo se o inquilino não pagar" },
                  { title: "IPTU e Condomínio", desc: "Encargos não pagos são cobertos pelo seguro" },
                  { title: "Danos ao Imóvel", desc: "Reparos causados pelo inquilino ao final do contrato" },
                  { title: "Custos de Despejo", desc: "Ação judicial custeada pela seguradora" }
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 bg-orange-50 p-4 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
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
                <Home className="w-6 h-6 text-orange-600" />
                Para o Inquilino
              </h3>
              <ul className="space-y-4">
                {[
                  { title: "Sem Fiador", desc: "Não precisa encontrar alguém para garantir" },
                  { title: "Sem Caução", desc: "Evite desembolsar 3 meses de aluguel" },
                  { title: "Aprovação Rápida", desc: "Análise de crédito em até 24 horas" },
                  { title: "Parcelamento", desc: "Pague em até 12x no cartão de crédito" }
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 bg-gray-50 p-4 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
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

      <section className="py-16 bg-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Tipos de Imóveis</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {["Apartamentos", "Casas", "Sobrados", "Kitnet", "Salas Comerciais", "Lojas", "Galpões", "Escritórios", "Coworkings", "Consultórios", "Clínicas", "Studios"].map((tipo, i) => (
              <div key={i} className="bg-white p-4 rounded-lg text-center shadow-sm hover:shadow-md transition-shadow">
                <p className="font-medium text-gray-800">{tipo}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Por que Escolher?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: DollarSign, title: "Economia Real", desc: "Inquilino evita caução e proprietário tem garantia. Todos economizam e ficam protegidos." },
              { icon: FileText, title: "Processo Simples", desc: "Documentação mínima, análise online e aprovação em até 24 horas úteis." },
              { icon: Scale, title: "Segurança Jurídica", desc: "Contrato blindado com garantia de seguradora. Proteção para ambas as partes." }
            ].map((item, i) => (
              <div key={i} className="bg-orange-50 p-8 rounded-xl text-center">
                <item.icon className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                <h3 className="font-bold text-xl text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Como Funciona</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Solicite a Cotação", desc: "Informe dados do imóvel e inquilino" },
              { step: "2", title: "Análise de Crédito", desc: "Avaliação rápida em até 24h" },
              { step: "3", title: "Contratação", desc: "Assine digitalmente e pague" },
              { step: "4", title: "Locação Segura", desc: "Contrato de aluguel garantido" }
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="bg-white p-8 rounded-lg shadow-sm text-center">
                  <div className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold mx-auto mb-4">{item.step}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
                {i < 3 && <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-6 h-1 bg-orange-600"></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Perguntas Frequentes</h2>
          <p className="text-center text-gray-600 mb-12">Tire suas dúvidas sobre o Seguro Aluguel</p>
          <div className="space-y-3">
            {faqItems.map((item, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden hover:border-orange-300 transition-colors">
                <button data-testid={`button-faq-aluguel-${index}`} onClick={() => setOpenFAQ(openFAQ === index ? null : index)} className="w-full px-6 py-4 flex items-center justify-between hover:bg-orange-50 transition-colors">
                  <span className="font-semibold text-gray-900 text-left">{item.question}</span>
                  <ChevronDown size={20} className={`text-orange-600 flex-shrink-0 transition-transform ${openFAQ === index ? 'rotate-180' : ''}`} />
                </button>
                {openFAQ === index && <div className="px-6 py-4 bg-orange-50 border-t border-gray-200 text-gray-600">{item.answer}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-orange-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Alugue com Segurança</h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">Proprietário ou inquilino, o seguro fiança é a melhor solução para um contrato de aluguel tranquilo.</p>
          <Link href="/contato">
            <a data-testid="button-cta-aluguel" className="inline-block bg-white text-orange-700 px-10 py-4 rounded-lg font-semibold hover:bg-orange-50 transition-colors text-lg">
              Solicitar Cotação Gratuita
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
