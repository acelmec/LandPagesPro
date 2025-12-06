import { useState, useEffect } from "react";
import { CheckCircle, Shield, ChevronDown, Heart, Wrench, MapPin, Zap } from "lucide-react";
import { Link, useRoute } from "wouter";
import { trackVisit } from "@/lib/tracking";
import heroImage from "@assets/generated_images/motorcycle_insurance_hero_image.png";

interface FAQItem {
  question: string;
  answer: string;
}

export default function Moto() {
  const [, params] = useRoute("/:produtor/produtos/moto");
  
  useEffect(() => {
    if (params?.produtor) {
      trackVisit(params.produtor, `/${params.produtor}/produtos/moto`);
    }
  }, [params?.produtor]);

  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      question: "Quanto custa o seguro de moto?",
      answer: "O valor varia conforme modelo, ano, perfil do condutor, região e coberturas escolhidas. Motos de baixa cilindrada (até 300cc) costumam ter prêmios mais acessíveis. Solicite uma cotação personalizada para seu caso."
    },
    {
      question: "Existe seguro para moto usada ou antiga?",
      answer: "Sim, é possível segurar motos usadas. A maioria das seguradoras aceita motos com até 10-15 anos. Motos mais antigas podem exigir vistoria prévia e ter algumas restrições de cobertura."
    },
    {
      question: "O seguro cobre acidentes com o piloto?",
      answer: "Sim, a cobertura de Acidentes Pessoais para Ocupantes (APP) pode ser incluída na apólice. Ela cobre despesas médicas, invalidez e morte do piloto e passageiro em caso de acidente."
    },
    {
      question: "Como funciona a cobertura contra roubo de moto?",
      answer: "Em caso de roubo ou furto, a seguradora indeniza o valor da tabela FIPE do veículo. A moto deve estar rastreada ou ter dispositivo antifurto para algumas seguradoras. Algumas oferecem cobertura integral sem franquia."
    },
    {
      question: "A assistência 24h está incluída?",
      answer: "Sim, a maioria das apólices inclui assistência 24 horas com guincho, socorro mecânico, troca de pneu, envio de combustível, chaveiro e em alguns casos hospedagem e táxi em caso de pane distante."
    },
    {
      question: "Posso usar a moto para trabalho (delivery)?",
      answer: "Sim, mas é necessário informar o uso comercial na contratação. Motos de delivery têm taxas específicas e coberturas adaptadas. Não declarar o uso correto pode anular a cobertura em sinistro."
    },
    {
      question: "O seguro cobre acessórios e equipamentos?",
      answer: "Acessórios instalados (escapamento, baús, protetores) podem ser incluídos mediante declaração e pagamento adicional. Equipamentos do piloto (capacete, jaqueta) geralmente não são cobertos pela apólice do veículo."
    },
    {
      question: "Existe desconto por ter curso de pilotagem?",
      answer: "Algumas seguradoras oferecem descontos para pilotos com cursos de pilotagem defensiva ou certificações. Também há descontos para instalação de rastreadores e bom histórico sem sinistros."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="relative pt-20 pb-16 bg-gradient-to-br from-purple-700 via-purple-800 to-purple-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={heroImage} alt="Seguro Moto" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <Zap className="w-10 h-10 text-purple-200" />
            <span className="text-purple-200 font-medium">Proteção para Duas Rodas</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">Seguro Moto</h1>
          <p className="text-xl text-purple-100 max-w-2xl mb-8">Proteção especializada para motocicletas de todas as cilindradas. Coberturas completas e assistência 24 horas em todo o Brasil.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contato">
              <a data-testid="button-cotacao-moto" className="inline-block bg-white text-purple-700 px-8 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors">
                Solicitar Cotação
              </a>
            </Link>
            <button data-testid="button-planos-moto" className="bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-500 transition-colors border border-purple-500">
              Conhecer Coberturas
            </button>
          </div>
        </div>
      </section>

      <section className="py-12 bg-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "15 anos", label: "Motos Aceitas" },
              { value: "100%", label: "Cobertura Roubo" },
              { value: "24h", label: "Assistência Nacional" },
              { value: "Até 40%", label: "Desconto Rastreador" }
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-3xl font-bold text-purple-700">{stat.value}</p>
                <p className="text-gray-600 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Coberturas Disponíveis</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">Proteção completa para você e sua moto</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Shield className="w-6 h-6 text-purple-600" />
                Coberturas Básicas
              </h3>
              <ul className="space-y-4">
                {[
                  { title: "Roubo e Furto", desc: "Indenização integral pela tabela FIPE" },
                  { title: "Colisão e Capotagem", desc: "Reparos ou indenização por acidentes" },
                  { title: "Incêndio e Explosão", desc: "Cobertura contra danos por fogo" },
                  { title: "Fenômenos Naturais", desc: "Enchentes, raios e vendavais" }
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 bg-purple-50 p-4 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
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
                <Heart className="w-6 h-6 text-purple-600" />
                Coberturas para o Piloto
              </h3>
              <ul className="space-y-4">
                {[
                  { title: "Acidentes Pessoais", desc: "Indenização por invalidez ou morte" },
                  { title: "Despesas Médicas", desc: "Cobertura de gastos hospitalares" },
                  { title: "Responsabilidade Civil", desc: "Danos causados a terceiros" },
                  { title: "Assistência 24h", desc: "Guincho, mecânico e chaveiro" }
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 bg-gray-50 p-4 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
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

      <section className="py-16 bg-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Tipos de Motos</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {["Street", "Naked", "Sport", "Custom", "Trail/Off-road", "Scooters", "Big Trail", "Touring", "Café Racer", "Cruiser", "Supersport", "Adventure"].map((tipo, i) => (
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
              { icon: MapPin, title: "Cobertura Nacional", desc: "Proteção em todas as estradas do país. Viaje com tranquilidade de Norte a Sul." },
              { icon: Wrench, title: "Assistência Especializada", desc: "Profissionais que entendem de motos. Guincho adequado e socorro rápido." },
              { icon: Zap, title: "Proteção Antifurto", desc: "Descontos para motos rastreadas. Parceria com as melhores tecnologias de segurança." }
            ].map((item, i) => (
              <div key={i} className="bg-purple-50 p-8 rounded-xl text-center">
                <item.icon className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="font-bold text-xl text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Como Funciona</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Dados da Moto", desc: "Informe modelo, ano e uso" },
              { step: "2", title: "Perfil do Piloto", desc: "Idade, experiência e região" },
              { step: "3", title: "Escolha Coberturas", desc: "Personalize sua proteção" },
              { step: "4", title: "Proteção Imediata", desc: "Moto segurada na hora" }
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="bg-white p-8 rounded-lg shadow-sm text-center">
                  <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold mx-auto mb-4">{item.step}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
                {i < 3 && <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-6 h-1 bg-purple-600"></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Perguntas Frequentes</h2>
          <p className="text-center text-gray-600 mb-12">Tire suas dúvidas sobre o Seguro Moto</p>
          <div className="space-y-3">
            {faqItems.map((item, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden hover:border-purple-300 transition-colors">
                <button data-testid={`button-faq-moto-${index}`} onClick={() => setOpenFAQ(openFAQ === index ? null : index)} className="w-full px-6 py-4 flex items-center justify-between hover:bg-purple-50 transition-colors">
                  <span className="font-semibold text-gray-900 text-left">{item.question}</span>
                  <ChevronDown size={20} className={`text-purple-600 flex-shrink-0 transition-transform ${openFAQ === index ? 'rotate-180' : ''}`} />
                </button>
                {openFAQ === index && <div className="px-6 py-4 bg-purple-50 border-t border-gray-200 text-gray-600">{item.answer}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-purple-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Proteja Sua Moto</h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">Seguro especializado para motocicletas. Cotação rápida e coberturas completas.</p>
          <Link href="/contato">
            <a data-testid="button-cta-moto" className="inline-block bg-white text-purple-800 px-10 py-4 rounded-lg font-semibold hover:bg-purple-50 transition-colors text-lg">
              Solicitar Cotação Gratuita
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
