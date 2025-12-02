import { useState, useEffect } from "react";
import { Shield, Zap, Droplets, ChevronDown } from "lucide-react";
import { Link, useRoute } from "wouter";
import { trackVisit } from "@/lib/tracking";

interface FAQItem {
  question: string;
  answer: string;
}

export default function Residencial() {
  const [, params] = useRoute("/:produtor/produtos/:produto");
  
  // Rastrear visita quando em contexto de afiliado
  useEffect(() => {
    if (params?.produtor && params?.produto) {
      trackVisit(params.produtor, `/${params.produtor}/produtos/residencial`);
    }
  }, [params?.produtor, params?.produto]);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      question: "O que é seguro residencial e o que ele cobre?",
      answer: "Seguro residencial é um contrato de proteção financeira para imóveis (casas e apartamentos). Funciona como um escudo contra riscos como incêndios, roubos, danos elétricos, alagamentos e outros imprevistos. É considerado multirisco pois reúne várias coberturas em uma única apólice. Protege tanto a estrutura do imóvel quanto seus bens internos."
    },
    {
      question: "Quais são as coberturas obrigatórias?",
      answer: "A cobertura obrigatória por lei (SUSEP) é Incêndio, Raio, Explosão e Fumaça. Ela protege contra danos causados por fogo, curto-circuitos e vazamentos de gás que resultem em incêndio. As demais coberturas (roubo, danos elétricos, vendavais, etc) são opcionais e podem ser contratadas conforme sua necessidade."
    },
    {
      question: "O que é responsabilidade civil familiar?",
      answer: "É uma cobertura adicional que protege o segurado legalmente quando alguém sofre lesão ou dano patrimonial causado pelo segurado, cônjuge, dependentes ou até animais de estimação. Por exemplo, se uma visita cair na sua escada e se machucar, ou se seu cachorro morder alguém, a responsabilidade civil cobre as despesas médicas e judiciais."
    },
    {
      question: "Quanto custa um seguro residencial?",
      answer: "O valor varia bastante conforme localização do imóvel, tipo de residência (casa/apartamento), número de coberturas escolhidas e valor dos bens segurados. Planos básicos começam a partir de R$ 16,99/mês. Planos mais completos variam conforme personalizações. Muitas seguradoras oferecem parcelamento em até 10x."
    },
    {
      question: "O seguro cobre alagamentos e enchentes?",
      answer: "Depende do contrato. Alguns planos incluem automaticamente cobertura para alagamento e enchentes, enquanto outros oferecem como cobertura adicional. É importante verificar as condições gerais da apólice. Casas em áreas de risco (próximas a rios, em regiões propensas a enchentes) podem ter exclusões ou prêmios maiores."
    },
    {
      question: "O que o seguro residencial NÃO cobre?",
      answer: "Geralmente NÃO cobrem: dinheiro/cheques/títulos guardados em casa, danos a trabalhos artísticos, plantas/jardins (exceto com cobertura específica), problemas de informática (sem cobertura extra), atos criminosos do segurado, vícios de construção, casa desocupada por mais de 30 dias seguidos, e bens de terceiros (exceto imóvel alugado com documentação)."
    },
    {
      question: "Como funciona a vistoria do imóvel?",
      answer: "Geralmente, seguradoras solicitam vistoria do imóvel quando o valor segurado é alto ou há riscos específicos. Um perito avalia a estrutura, segurança, proximidade com riscos (rios, indústrias), tipo de construção e condições gerais. Essa vistoria é gratuita e sem compromisso. Imóveis padrão podem não necessitar vistoria."
    },
    {
      question: "Posso aumentar o valor segurado depois?",
      answer: "Sim! Você pode solicitar um endosso (alteração) na apólice para aumentar o limite de cobertura. Isso resulta em um novo cálculo de prêmio. Se diminuir o valor, seu prêmio também reduz. Recomenda-se revisar o valor anualmente, especialmente se houver obras, aquisição de novos bens ou situação econômica alterada."
    },
    {
      question: "O seguro é obrigatório por lei?",
      answer: "Seguro residencial NÃO é obrigatório por lei. No entanto, se o imóvel tem financiamento/hipoteca, o banco pode exigir como garantia. Mesmo sem obrigatoriedade legal, é altamente recomendado para proteger seu patrimônio e ter tranquilidade financeira em caso de sinistro."
    },
    {
      question: "Vale a pena contratar seguro residencial?",
      answer: "Sim, especialmente se: você possui imóvel próprio, quer proteger bens valiosos, mora em região com riscos climáticos (vendavais, enchentes), tem animais de estimação (cobertura RC), ou possui residência de veraneio/campo. Uma reparação após sinistro pode custar muito mais do que anos de prêmios de seguro."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">Seguro Residencial Completo</h1>
          <p className="text-xl text-emerald-100 max-w-2xl mb-8">Sua casa protegida contra imprevistos. Segurança e tranquilidade para sua família com assistência 24h.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contato">
              <a className="inline-block bg-white text-emerald-600 px-8 py-3 rounded-lg font-semibold hover:bg-emerald-50 transition-colors">
                Solicitar Cotação
              </a>
            </Link>
            <button className="bg-emerald-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-400 transition-colors">
              Ver Planos
            </button>
          </div>
        </div>
      </section>

      {/* Quick Benefits */}
      <section className="py-16 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: "Estrutura Protegida", desc: "Cobertura para incêndio, raio, explosão e danos à estrutura" },
              { icon: Zap, title: "Roubo e Furto", desc: "Proteção contra roubo de bens, invasão e furto qualificado" },
              { icon: Droplets, title: "Água e Alagamentos", desc: "Cobertura para vazamentos, alagamentos e enchentes" }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-xl border border-emerald-200 shadow-subtle hover:shadow-lg transition-shadow">
                <item.icon className="w-10 h-10 text-emerald-600 mb-4" />
                <h3 className="font-bold text-lg text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coberturas Detalhadas */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Coberturas Disponíveis</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">Coberturas Obrigatórias</h3>
              <ul className="space-y-4">
                {[
                  { title: "Incêndio, Raio e Explosão", desc: "Danos causados por fogo, descargas elétricas e vazamento de gás" },
                  { title: "Fumaça", desc: "Danos causados por fumaça em incêndios" }
                ].map((cov, i) => (
                  <li key={i} className="flex gap-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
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
                  { title: "Roubo e Furto Qualificado", desc: "Proteção contra roubo com arrombamento ou furto com violência" },
                  { title: "Danos Elétricos", desc: "Fiação danificada e aparelhos eletrônicos por curto-circuito" },
                  { title: "Vendaval e Granizo", desc: "Danos causados por tempestades, vendavais e queda de granizo" },
                  { title: "Alagamento/Enchente", desc: "Proteção contra inundações e acúmulo de água em chuvas" },
                  { title: "Quebra de Vidros", desc: "Cobertura para vidros, espelhos e aparelhos sanitários" },
                  { title: "Responsabilidade Civil", desc: "Proteção contra danos causados a terceiros no imóvel" }
                ].map((cov, i) => (
                  <li key={i} className="flex gap-3 pb-4 border-b border-border last:border-b-0">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-1 flex-shrink-0"></div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">{cov.title}</p>
                      <p className="text-xs text-muted-foreground">{cov.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Assistências 24h */}
          <div className="bg-emerald-50 p-8 rounded-xl border border-emerald-200">
            <h3 className="text-2xl font-bold text-foreground mb-6">Assistências 24 Horas</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {["Chaveiro", "Eletricista", "Encanador", "Vidraceiro", "Desentupimento", "Cobertura Provisória"].map((serv, i) => (
                <div key={i} className="bg-white p-4 rounded-lg text-center border border-emerald-100">
                  <p className="text-sm font-semibold text-foreground">{serv}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Por que Contratar */}
      <section className="py-20 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Por Que Contratar Seguro Residencial?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { emoji: "💰", title: "Custo-Benefício Alto", desc: "Prêmios acessíveis (0,2-0,6% do valor do imóvel/ano)" },
              { emoji: "🛡️", title: "Proteção Completa", desc: "Múltiplas coberturas em uma única apólice" },
              { emoji: "😊", title: "Tranquilidade", desc: "Evita gastos inesperados e prejuízos financeiros" },
              { emoji: "⚙️", title: "Personalização", desc: "Contrate apenas as coberturas necessárias" },
              { emoji: "📞", title: "Assistência 24h", desc: "Acesso imediato a profissionais em emergências" },
              { emoji: "🏠", title: "Patrimônio Protegido", desc: "Segurança para o ativo mais valioso da família" }
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-subtle hover:shadow-lg transition-shadow">
                <p className="text-4xl mb-3">{item.emoji}</p>
                <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-4 text-center">Perguntas Frequentes</h2>
          <p className="text-center text-muted-foreground mb-12">Respostas para dúvidas comuns sobre seguro residencial</p>
          
          <div className="space-y-3">
            {faqItems.map((item, index) => (
              <div key={index} className="border border-border rounded-lg overflow-hidden hover:border-emerald-300 transition-colors">
                <button
                  data-testid={`button-faq-residencial-${index}`}
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-emerald-50 transition-colors"
                >
                  <span className="font-semibold text-foreground text-left">{item.question}</span>
                  <ChevronDown 
                    size={20} 
                    className={`text-emerald-600 flex-shrink-0 transition-transform ${openFAQ === index ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFAQ === index && (
                  <div className="px-6 py-4 bg-emerald-50 border-t border-border text-muted-foreground animate-in fade-in slide-in-from-top-2 duration-200">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-emerald-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Proteja Seu Lar Agora</h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">Cotação rápida e personalizada. Encontre o plano perfeito para sua casa.</p>
          <Link href="/contato">
            <a className="inline-block bg-white text-emerald-600 px-10 py-4 rounded-lg font-semibold hover:bg-emerald-50 transition-colors text-lg">
              Solicitar Cotação Gratuita
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
