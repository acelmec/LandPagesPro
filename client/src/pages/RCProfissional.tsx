import { useState, useEffect } from "react";
import { Briefcase, AlertTriangle, DollarSign, ChevronDown } from "lucide-react";
import { Link, useRoute } from "wouter";
import { trackVisit } from "@/lib/tracking";

interface FAQItem {
  question: string;
  answer: string;
}

export default function RCProfissional() {
  const [, params] = useRoute("/:produtor/produtos/:produto");
  useEffect(() => {
    if (params?.produtor && params?.produto) {
      trackVisit(params.produtor, `/${params.produtor}/produtos/rc-profissional`);
    }
  }, [params?.produtor, params?.produto]);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      question: "O que é Responsabilidade Civil Profissional?",
      answer: "É um seguro que cobre indenizações por danos corporais ou materiais causados a terceiros no exercício da profissão. Por exemplo: um engenheiro causa falha estrutural, um advogado erra procedimento, um médico comete erro diagnóstico. O seguro paga as despesas judiciais, indenizações e defesa legal."
    },
    {
      question: "Quem precisa contratar RC Profissional?",
      answer: "Profissionais liberais (médicos, advogados, engenheiros, contadores), consultores, prestadores de serviço especializados, e pequenas/médias empresas de serviços. Alguns são exigidos por órgãos reguladores (conselhos profissionais)."
    },
    {
      question: "Qual é a diferença entre RC Profissional e RC Geral?",
      answer: "RC Geral cobre danos acidentais do dia-a-dia (cliente cai na sua loja). RC Profissional cobre erros, negligência ou falha no exercício da profissão. RC Profissional é mais abrangente e específica para atividades especializadas."
    },
    {
      question: "O seguro cobre despesas judiciais?",
      answer: "Sim! Cobertura inclui despesas processuais, honorários advocatícios, perícias judiciais e mediação. A seguradora geralmente oferece assistência jurídica e consultoria desde a notificação do sinistro."
    },
    {
      question: "Qual é o limite de cobertura recomendado?",
      answer: "Depende da profissão e faturamento. Recomendações: Profissionais autônomos: R$ 100-500 mil; PMEs: R$ 500 mil a R$ 2 milhões; Grandes empresas: R$ 5 milhões+. Consulte órgão regulador ou associação profissional para recomendações específicas."
    },
    {
      question: "O seguro cobre erros passados ou apenas futuros?",
      answer: "Geralmente cobre apenas erros durante a vigência da apólice. Erros anteriores à data de início não são cobertos (retroatividade zero). Existem apólices com cláusula de retroatividade, mas com custo adicional."
    },
    {
      question: "Há franquia em RC Profissional?",
      answer: "Sim, a maioria tem franquia (R$ 500 a R$ 5 mil, dependendo do profissional). Quanto maior a franquia, menor o prêmio. A franquia é deduzida de cada sinistro."
    },
    {
      question: "O que não é coberto por RC Profissional?",
      answer: "Não cobre: danos intencionais, multas ou penalidades administrativas, lucros cessantes (perda de lucro), danos contratuais que excedem valores de idenização normal, atos criminosos do profissional."
    },
    {
      question: "Como faço para fazer uma reclamação?",
      answer: "Entre em contato com a seguradora assim que souber do sinistro. Mesmo que incerto sobre cobertura, notifique dentro do prazo (geralmente 30 dias). A seguradora enviará perito ou advogado. Mantenha documentação de toda comunicação."
    },
    {
      question: "Preciso renovar o seguro anualmente?",
      answer: "Sim, a cobertura é anual. Você pode renovar com a mesma seguradora ou trocar de segurador. Sinistros não resolvidos podem afetar renovação, então notifique tudo à sua seguradora."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="pt-20 pb-16 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">RC Profissional</h1>
          <p className="text-xl text-purple-100 max-w-2xl mb-8">Proteção contra riscos inerentes ao exercício profissional. Cobertura de indenizações, despesas judiciais e defesa legal.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contato">
              <a className="inline-block bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors">
                Cotar Meu Seguro
              </a>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Briefcase, title: "Cobertura Profissional", desc: "Proteção contra erros, negligência ou falha no exercício da profissão" },
              { icon: AlertTriangle, title: "Defesa Legal", desc: "Cobre despesas processuais, honorários advocatícios e perícias judiciais" },
              { icon: DollarSign, title: "Indenizações", desc: "Pagamento de indenizações a terceiros por danos causados" }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-xl border border-purple-200 shadow-subtle">
                <item.icon className="w-10 h-10 text-purple-600 mb-4" />
                <h3 className="font-bold text-lg text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Coberturas Disponíveis</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">Cobertura Básica</h3>
              <ul className="space-y-3">
                {["Erro ou Negligência Profissional", "Indenizações a Terceiros", "Despesas Processuais", "Honorários Advocatícios", "Perícias Judiciais"].map((cov, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-purple-600 font-bold">✓</span>
                    <span className="text-foreground">{cov}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">Coberturas Adicionais</h3>
              <ul className="space-y-3">
                {["Assistência Jurídica 24h", "Consultoria Profissional", "Mediação e Conciliação", "Cobertura de Filiais", "Proteção Retroativa"].map((cov, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-purple-600 font-bold">✓</span>
                    <span className="text-foreground">{cov}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Perguntas Frequentes</h2>
          <div className="space-y-3">
            {faqItems.map((item, index) => (
              <div key={index} className="border border-purple-200 rounded-lg overflow-hidden bg-white hover:border-purple-300 transition-colors">
                <button
                  data-testid={`button-faq-rc-${index}`}
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-purple-50 transition-colors"
                >
                  <span className="font-semibold text-foreground text-left">{item.question}</span>
                  <ChevronDown 
                    size={20} 
                    className={`text-purple-600 flex-shrink-0 transition-transform ${openFAQ === index ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFAQ === index && (
                  <div className="px-6 py-4 bg-purple-50 border-t border-purple-200 text-muted-foreground">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Proteja Sua Profissão</h2>
          <p className="text-xl text-purple-100 mb-8">Seguro específico para sua área com coberturas personalizadas.</p>
          <Link href="/contato">
            <a className="inline-block bg-white text-purple-600 px-10 py-4 rounded-lg font-semibold hover:bg-purple-50 transition-colors text-lg">
              Solicitar Cotação
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
