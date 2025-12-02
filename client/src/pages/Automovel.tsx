import { useState, useEffect } from "react";
import { CheckCircle, AlertCircle, DollarSign, ChevronDown } from "lucide-react";
import { Link, useRoute } from "wouter";
import { trackVisit } from "@/lib/tracking";

interface FAQItem {
  question: string;
  answer: string;
}

export default function Automovel() {
  const [, params] = useRoute("/:produtor/produtos/:produto");
  
  // Rastrear visita quando em contexto de afiliado
  useEffect(() => {
    if (params?.produtor && params?.produto) {
      trackVisit(params.produtor, `/${params.produtor}/produtos/automovel`);
    }
  }, [params?.produtor, params?.produto]);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      question: "Quais informações preciso para cotar meu seguro automotivo?",
      answer: "Para uma cotação rápida, você precisará informar: idade do principal condutor, tempo de habilitação, CEP de pernoite do veículo, se possui garagem/estacionamento fechado, utilização do carro (profissional, lazer ou locomoção diária), dispositivos de segurança instalados (rastreador, bloqueador) e dados completos do veículo (marca, modelo, ano, placa)."
    },
    {
      question: "Posso fazer seguro de carro antigo? Qual é o limite de idade?",
      answer: "Sim, é possível fazer seguro de carro antigo. Algumas seguradoras aceitam veículos com até 10 anos ou mais. No entanto, a seguradora pode solicitar vistoria ou negar a cobertura dependendo do estado do veículo e análise de risco. Recomendamos entrar em contato para verificar a possibilidade específica do seu carro."
    },
    {
      question: "O que é franquia e como funciona?",
      answer: "Franquia é o valor que você paga de sua bolsa em caso de sinistro (acidente, roubo, etc). A seguradora paga apenas valores acima da franquia contratada. Por exemplo, se a franquia é de R$ 1.000 e o dano custa R$ 3.000, você paga R$ 1.000 e a seguradora cobre R$ 2.000. Quanto maior a franquia escolhida, menor o prêmio mensal."
    },
    {
      question: "Quais coberturas NÃO têm franquia?",
      answer: "Geralmente, as seguintes coberturas não envolvem franquia: Assistência 24 horas, Roubo ou Furto (na maioria dos casos), Perda Total (quando o veículo é destruído em mais de 75%), e Seguro para Terceiros (responsabilidade civil)."
    },
    {
      question: "Quanto tempo a seguradora tem para pagar a indenização?",
      answer: "De acordo com a lei, a seguradora tem até 30 dias após a entrega de todos os documentos necessários para efetuar o pagamento da indenização. Este prazo pode ser suspenso se a seguradora solicitar documentos adicionais. Sinistros mais complexos podem levar mais tempo."
    },
    {
      question: "Posso dirigir outras pessoas o carro segurado?",
      answer: "Sim, outras pessoas podem dirigir seu carro segurado, desde que sejam habilitadas. Porém, o contrato identifica o condutor principal. Se alguém usar o carro com frequência (pelo menos 1 vez por semana) e não foi declarado como condutor secundário, a seguradora pode negar a cobertura em caso de sinistro."
    },
    {
      question: "Se bater o carro alcoolizado, o seguro cobre?",
      answer: "Não. Dirigir sob efeito de álcool, drogas ou substâncias alucinógenas elimina qualquer direito à indenização. A seguradora pode investigar e negar completamente a cobertura do sinistro. Esta é uma exclusão contratual para segurança de todos."
    },
    {
      question: "Posso transferir o seguro para outro carro?",
      answer: "Sim! A transferência é rápida e simples. Você precisará fornecer a nota fiscal do carro novo e solicitar um endosso de substituição junto à seguradora. O processo geralmente leva poucos dias e a cobertura é mantida no novo veículo."
    },
    {
      question: "O que é perda total e perda parcial?",
      answer: "Perda Parcial: Quando o dano não ultrapassa 75% do valor de mercado do veículo. O carro pode ser consertado e você paga a franquia contratada. Perda Total (PT): Quando os danos excedem 75% do valor do veículo. Neste caso, não há cobrança de franquia e você recebe o valor total de indenização."
    },
    {
      question: "Como posso economizar na contratação do seguro?",
      answer: "Algumas formas de economizar: instalar rastreador/bloqueador (reduz prêmio em 10-20%), manter bom histórico de direção sem sinistros, escolher carro com menor índice de roubo, ter garagem ou estacionamento fechado, ajustar a franquia para um valor maior, e comparar cotações de múltiplas seguradoras."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">Seguro Automotivo Completo</h1>
          <p className="text-xl text-blue-100 max-w-2xl mb-8">Proteção total para seu veículo com coberturas abrangentes, assistência 24h e as melhores taxas do mercado.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contato">
              <a className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Solicitar Cotação
              </a>
            </Link>
            <button className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-400 transition-colors">
              Conhecer Planos
            </button>
          </div>
        </div>
      </section>

      {/* Quick Benefits */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: CheckCircle, title: "Roubo e Furto", desc: "Cobertura total contra roubo e furto qualificado com franquia reduzida" },
              { icon: AlertCircle, title: "Colisão e Acidente", desc: "Proteção abrangente em casos de acidentes com terceiros ou colisão" },
              { icon: DollarSign, title: "Responsabilidade Civil", desc: "Cobertura para danos causados a terceiros e seus bens" }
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

      {/* Coberturas Detalhadas */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Coberturas Disponíveis</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">Coberturas Básicas</h3>
              <ul className="space-y-4">
                {[
                  { title: "Roubo/Furto", desc: "Cobertura total em caso de roubo ou furto qualificado" },
                  { title: "Colisão", desc: "Danos causados por colisão com veículos, objetos ou estruturas" },
                  { title: "Incêndio", desc: "Cobertura total em caso de incêndio ou explosão" },
                  { title: "Responsabilidade Civil", desc: "Cobertura para danos corporais e materiais a terceiros" }
                ].map((cov, i) => (
                  <li key={i} className="flex gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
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
                  { title: "Assistência 24h", desc: "Guincho, chaveiro, locksmith e socorro mecânico emergencial" },
                  { title: "Carro Reserva", desc: "Veículo substituto enquanto seu carro está em reparo" },
                  { title: "Perda Total", desc: "Proteção especial quando o dano ultrapassa 75% do valor" },
                  { title: "Vidros/Espelhos", desc: "Cobertura específica para danificação de vidraças" }
                ].map((cov, i) => (
                  <li key={i} className="flex gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="font-semibold text-foreground">{cov.title}</p>
                      <p className="text-sm text-muted-foreground">{cov.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Como Funciona</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {["Solicite Cotação", "Análise Rápida", "Proposta Personalizada", "Contratação Simples"].map((step, i) => (
              <div key={i} className="relative">
                <div className="bg-white p-8 rounded-lg shadow-subtle text-center">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mx-auto mb-4">
                    {i+1}
                  </div>
                  <p className="font-semibold text-foreground">{step}</p>
                </div>
                {i < 3 && (
                  <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-6 h-1 bg-blue-600"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-4 text-center">Perguntas Frequentes</h2>
          <p className="text-center text-muted-foreground mb-12">Respostas para as dúvidas mais comuns sobre seguro automotivo</p>
          
          <div className="space-y-3">
            {faqItems.map((item, index) => (
              <div key={index} className="border border-border rounded-lg overflow-hidden hover:border-blue-300 transition-colors">
                <button
                  data-testid={`button-faq-automovel-${index}`}
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-blue-50 transition-colors"
                >
                  <span className="font-semibold text-foreground text-left">{item.question}</span>
                  <ChevronDown 
                    size={20} 
                    className={`text-primary flex-shrink-0 transition-transform ${openFAQ === index ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFAQ === index && (
                  <div className="px-6 py-4 bg-blue-50 border-t border-border text-muted-foreground animate-in fade-in slide-in-from-top-2 duration-200">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dicas para Economizar */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Dicas para Economizar</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { emoji: "📍", title: "Garagem Fechada", desc: "Reduz risco de roubo e danos climáticos" },
              { emoji: "🛡️", title: "Rastreador Instalado", desc: "Desconto de 10-20% na maioria das seguradoras" },
              { emoji: "🚗", title: "Carro Baixo Risco", desc: "Escolha modelos com menor índice de roubo" },
              { emoji: "✓", title: "Histórico Limpo", desc: "Sem sinistros = prêmio reduzido anualmente" },
              { emoji: "💰", title: "Franquia Maior", desc: "Aumentar franquia reduz o prêmio mensal" },
              { emoji: "📊", title: "Comparar Propostas", desc: "Sempre cotize em múltiplas seguradoras" }
            ].map((tip, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-subtle hover:shadow-lg transition-shadow">
                <p className="text-4xl mb-3">{tip.emoji}</p>
                <h3 className="font-bold text-foreground mb-2">{tip.title}</h3>
                <p className="text-sm text-muted-foreground">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Proteja Seu Veículo Agora</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">Cotação rápida, sem compromisso. Receba propostas de até 5 seguradoras em minutos.</p>
          <Link href="/contato">
            <a className="inline-block bg-white text-blue-600 px-10 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors text-lg">
              Solicitar Cotação Gratuita
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
