import { useState, useEffect } from "react";
import { CheckCircle, Shield, Truck, ChevronDown, Wrench, MapPin, Clock, AlertTriangle } from "lucide-react";
import { Link, useRoute } from "wouter";
import { trackVisit } from "@/lib/tracking";
import heroImage from "@assets/generated_images/truck_insurance_hero_image.png";

interface FAQItem {
  question: string;
  answer: string;
}

export default function Caminhao() {
  const [, params] = useRoute("/:produtor/produtos/caminhao");
  
  useEffect(() => {
    if (params?.produtor) {
      trackVisit(params.produtor, `/${params.produtor}/produtos/caminhao`);
    }
  }, [params?.produtor]);

  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      question: "Qual a diferença entre seguro de caminhão e seguro de automóvel?",
      answer: "O seguro de caminhão é específico para veículos comerciais pesados, com coberturas adaptadas às atividades de transporte, valores de indenização maiores, e considera fatores como peso bruto, tipo de carga e raio de atuação."
    },
    {
      question: "Quais tipos de caminhões podem ser segurados?",
      answer: "Todos os tipos: caminhões leves (3/4), médios (toco), pesados (truck), carretas, bitrens, rodotrens, implementos rodoviários, além de caminhões especiais como betoneiras, guindastes e basculantes."
    },
    {
      question: "O seguro cobre a carga transportada?",
      answer: "O seguro de caminhão cobre apenas o veículo. Para proteção da carga, é necessário contratar separadamente o RCTR-C (Responsabilidade Civil do Transportador) ou seguro de carga específico."
    },
    {
      question: "Existe seguro para caminhão usado ou antigo?",
      answer: "Sim, é possível segurar caminhões usados. Algumas seguradoras aceitam veículos com até 20-25 anos, dependendo do estado de conservação e vistoria. Modelos mais antigos podem ter restrições de cobertura."
    },
    {
      question: "Como funciona a assistência 24 horas para caminhões?",
      answer: "A assistência inclui socorro mecânico, guincho especializado para veículos pesados, troca de pneus, envio de combustível, chaveiro, e em alguns casos hospedagem para o motorista em caso de pane distante."
    },
    {
      question: "O seguro cobre acidentes com carga?",
      answer: "O seguro de caminhão cobre danos ao veículo causados pelo acidente, não à carga. Para danos à carga própria ou de terceiros, são necessárias coberturas específicas como RCTR-C ou seguro de carga."
    },
    {
      question: "Posso contratar seguro para caminhão financiado?",
      answer: "Sim, inclusive é comum que financiadoras exijam o seguro. O beneficiário da apólice será a instituição financeira até a quitação do veículo, garantindo a proteção de ambas as partes."
    },
    {
      question: "O que é cobertura para implementos e carrocerias?",
      answer: "Esta cobertura adicional protege implementos fixos ao caminhão como baús, caçambas, guindastes, tanques e carrocerias especiais. É importante incluí-la se seu caminhão possui equipamentos além do chassi básico."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="relative pt-20 pb-16 bg-gradient-to-br from-red-700 via-red-800 to-red-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={heroImage} alt="Seguro Caminhão" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <Truck className="w-10 h-10 text-red-200" />
            <span className="text-red-200 font-medium">Proteção para Veículos Pesados</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">Seguro Caminhão</h1>
          <p className="text-xl text-red-100 max-w-2xl mb-8">Cobertura especializada para caminhões e veículos comerciais. Proteção completa para seu patrimônio e operação de transporte.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contato">
              <a data-testid="button-cotacao-caminhao" className="inline-block bg-white text-red-700 px-8 py-3 rounded-lg font-semibold hover:bg-red-50 transition-colors">
                Solicitar Cotação
              </a>
            </Link>
            <button data-testid="button-planos-caminhao" className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-500 transition-colors border border-red-500">
              Conhecer Coberturas
            </button>
          </div>
        </div>
      </section>

      <section className="py-12 bg-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "R$1M+", label: "Limite de Cobertura" },
              { value: "25 anos", label: "Veículos Aceitos" },
              { value: "24h", label: "Assistência Nacional" },
              { value: "100%", label: "Cobertura Brasil" }
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-3xl font-bold text-red-700">{stat.value}</p>
                <p className="text-gray-600 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Coberturas Completas</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">Proteção especializada para veículos comerciais pesados</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Shield className="w-6 h-6 text-red-600" />
                Coberturas Básicas
              </h3>
              <ul className="space-y-4">
                {[
                  { title: "Colisão e Capotagem", desc: "Danos por acidentes rodoviários" },
                  { title: "Roubo e Furto", desc: "Proteção completa contra roubo" },
                  { title: "Incêndio e Explosão", desc: "Cobertura contra fogo acidental" },
                  { title: "Fenômenos Naturais", desc: "Enchentes, raios e vendavais" }
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 bg-red-50 p-4 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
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
                <Wrench className="w-6 h-6 text-red-600" />
                Coberturas Adicionais
              </h3>
              <ul className="space-y-4">
                {[
                  { title: "Implementos e Carrocerias", desc: "Baús, tanques, guindastes e equipamentos" },
                  { title: "Responsabilidade Civil", desc: "Danos causados a terceiros" },
                  { title: "Assistência 24h Especializada", desc: "Guincho pesado e socorro mecânico" },
                  { title: "Acidentes Pessoais", desc: "Proteção para motoristas" }
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 bg-gray-50 p-4 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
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

      <section className="py-16 bg-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Tipos de Caminhões</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {["3/4 (Leves)", "Toco (Médios)", "Truck (Pesados)", "Carretas", "Bitrens", "Rodotrens", "Basculantes", "Betoneiras", "Tanques", "Frigoríficos", "Cegonhas", "Guinchos"].map((tipo, i) => (
              <div key={i} className="bg-white p-4 rounded-lg text-center shadow-sm hover:shadow-md transition-shadow">
                <p className="font-medium text-gray-800">{tipo}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Diferenciais</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: MapPin, title: "Cobertura Nacional", desc: "Proteção em todas as estradas do Brasil, incluindo rotas de maior risco com taxas competitivas." },
              { icon: Clock, title: "Assistência Especializada", desc: "Guincho pesado 24 horas, mecânico especializado em diesel, e hospedagem para motoristas." },
              { icon: AlertTriangle, title: "Proteção Antifurto", desc: "Descontos significativos para veículos rastreados. Parceria com as melhores tecnologias." }
            ].map((item, i) => (
              <div key={i} className="bg-red-50 p-8 rounded-xl text-center">
                <item.icon className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <h3 className="font-bold text-xl text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Como Funciona</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Dados do Caminhão", desc: "Informe modelo, ano e uso" },
              { step: "2", title: "Análise de Perfil", desc: "Avaliamos rotas e histórico" },
              { step: "3", title: "Proposta Sob Medida", desc: "Coberturas ideais para você" },
              { step: "4", title: "Proteção Imediata", desc: "Caminhão segurado na hora" }
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="bg-white p-8 rounded-lg shadow-sm text-center">
                  <div className="w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center font-bold mx-auto mb-4">{item.step}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
                {i < 3 && <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-6 h-1 bg-red-600"></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Perguntas Frequentes</h2>
          <p className="text-center text-gray-600 mb-12">Tire suas dúvidas sobre o Seguro Caminhão</p>
          <div className="space-y-3">
            {faqItems.map((item, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden hover:border-red-300 transition-colors">
                <button data-testid={`button-faq-caminhao-${index}`} onClick={() => setOpenFAQ(openFAQ === index ? null : index)} className="w-full px-6 py-4 flex items-center justify-between hover:bg-red-50 transition-colors">
                  <span className="font-semibold text-gray-900 text-left">{item.question}</span>
                  <ChevronDown size={20} className={`text-red-600 flex-shrink-0 transition-transform ${openFAQ === index ? 'rotate-180' : ''}`} />
                </button>
                {openFAQ === index && <div className="px-6 py-4 bg-red-50 border-t border-gray-200 text-gray-600">{item.answer}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-red-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Proteja Seu Caminhão</h2>
          <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">Seguro especializado para veículos comerciais. Cotação rápida e condições especiais para transportadores.</p>
          <Link href="/contato">
            <a data-testid="button-cta-caminhao" className="inline-block bg-white text-red-800 px-10 py-4 rounded-lg font-semibold hover:bg-red-50 transition-colors text-lg">
              Solicitar Cotação Gratuita
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
