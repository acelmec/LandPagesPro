import { useState, useEffect } from "react";
import { CheckCircle, Shield, Scale, ChevronDown, FileText, Users, Gavel, AlertTriangle } from "lucide-react";
import { Link, useRoute } from "wouter";
import { trackVisit } from "@/lib/tracking";
import heroImage from "@assets/generated_images/moral_damages_liability_hero.png";

interface FAQItem {
  question: string;
  answer: string;
}

export default function RC_DM() {
  const [, params] = useRoute("/:produtor/produtos/rc-dm");
  
  useEffect(() => {
    if (params?.produtor) {
      trackVisit(params.produtor, `/${params.produtor}/produtos/rc-dm`);
    }
  }, [params?.produtor]);

  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      question: "O que é o seguro RC-DM?",
      answer: "O RC-DM (Responsabilidade Civil por Danos Morais) é um seguro que protege transportadores e empresas contra reclamações de danos morais decorrentes de suas atividades. Cobre indenizações por constrangimento, humilhação e sofrimento causados a terceiros."
    },
    {
      question: "Quais situações são cobertas pelo RC-DM?",
      answer: "O seguro cobre situações como: atrasos significativos em entregas que causem prejuízo moral, extravio de bagagens ou pertences pessoais, tratamento inadequado a passageiros, entre outras situações que gerem reclamações por danos morais."
    },
    {
      question: "Qual a diferença entre dano material e dano moral?",
      answer: "Dano material é a perda financeira direta (valor de um bem danificado). Dano moral é a compensação pelo sofrimento, constrangimento ou transtorno emocional causado. O RC-DM cobre especificamente as indenizações por danos morais."
    },
    {
      question: "O seguro inclui defesa jurídica?",
      answer: "Sim, a maioria das apólices RC-DM inclui custos de defesa judicial, honorários advocatícios e despesas processuais, além da indenização propriamente dita caso a empresa seja condenada."
    },
    {
      question: "Qual o limite de cobertura do RC-DM?",
      answer: "Os limites variam conforme a apólice contratada, podendo ir de R$100 mil a R$5 milhões ou mais. O limite adequado depende do porte da empresa e do risco potencial de reclamações."
    },
    {
      question: "Como funciona em caso de reclamação?",
      answer: "Ao receber uma notificação ou ação judicial, comunique imediatamente à seguradora. Ela designará advogados especializados para conduzir a defesa e, se necessário, arcará com a indenização até o limite contratado."
    },
    {
      question: "Empresas de transporte de passageiros precisam do RC-DM?",
      answer: "Sim, empresas de ônibus, transporte executivo, táxi e aplicativos de transporte são particularmente expostas a reclamações de danos morais e se beneficiam significativamente desta cobertura."
    },
    {
      question: "O RC-DM pode ser contratado junto com o RCTR-C?",
      answer: "Sim, é comum contratar o RC-DM como cobertura adicional em apólices de responsabilidade civil do transportador, criando uma proteção mais completa para a operação."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="relative pt-20 pb-16 bg-gradient-to-br from-slate-800 via-slate-900 to-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={heroImage} alt="Responsabilidade Civil" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <Scale className="w-10 h-10 text-amber-300" />
            <span className="text-gray-300 font-medium">Proteção Jurídica Empresarial</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">Seguro RC-DM</h1>
          <p className="text-xl text-gray-300 max-w-2xl mb-8">Responsabilidade Civil por Danos Morais. Proteção completa contra reclamações e processos judiciais por danos morais.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contato">
              <a data-testid="button-cotacao-rc-dm" className="inline-block bg-amber-500 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-amber-400 transition-colors">
                Solicitar Cotação
              </a>
            </Link>
            <button data-testid="button-planos-rc-dm" className="bg-slate-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-slate-600 transition-colors border border-slate-600">
              Conhecer Coberturas
            </button>
          </div>
        </div>
      </section>

      <section className="py-12 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "R$5M+", label: "Limite de Cobertura" },
              { value: "100%", label: "Defesa Jurídica" },
              { value: "24h", label: "Suporte Emergencial" },
              { value: "Brasil", label: "Cobertura Nacional" }
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-3xl font-bold text-slate-800">{stat.value}</p>
                <p className="text-gray-600 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">O que Está Coberto</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">Proteção abrangente contra reclamações por danos morais</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Shield className="w-6 h-6 text-amber-600" />
                Coberturas Principais
              </h3>
              <ul className="space-y-4">
                {[
                  { title: "Indenizações Judiciais", desc: "Valores determinados em sentenças condenatórias" },
                  { title: "Acordos Extrajudiciais", desc: "Negociações aprovadas pela seguradora" },
                  { title: "Custas Processuais", desc: "Despesas com processos e recursos" },
                  { title: "Honorários Advocatícios", desc: "Pagamento de advogados especializados" }
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 bg-amber-50 p-4 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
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
                <Gavel className="w-6 h-6 text-amber-600" />
                Situações Cobertas
              </h3>
              <ul className="space-y-4">
                {[
                  { title: "Atrasos em Entregas", desc: "Prejuízos morais por não cumprimento de prazos" },
                  { title: "Extravio de Bens", desc: "Perda de itens com valor sentimental" },
                  { title: "Tratamento Inadequado", desc: "Reclamações por atendimento descortês" },
                  { title: "Falhas Operacionais", desc: "Situações vexatórias causadas por erros" }
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 bg-gray-50 p-4 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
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

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Empresas que Precisam</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {["Transportadoras", "Ônibus", "Táxis", "Apps de Transporte", "Delivery", "Logística", "E-commerce", "Correios", "Turismo", "Hotéis", "Varejo", "Serviços"].map((tipo, i) => (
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
              { icon: AlertTriangle, title: "Riscos Crescentes", desc: "O número de processos por danos morais cresce a cada ano. Proteja sua empresa antes que seja tarde." },
              { icon: Users, title: "Tranquilidade", desc: "Opere com segurança sabendo que sua empresa está protegida contra reclamações inesperadas." },
              { icon: FileText, title: "Defesa Especializada", desc: "Conte com advogados experientes em defesa de danos morais, pagos pela seguradora." }
            ].map((item, i) => (
              <div key={i} className="bg-amber-50 p-8 rounded-xl text-center">
                <item.icon className="w-12 h-12 text-amber-600 mx-auto mb-4" />
                <h3 className="font-bold text-xl text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Como Funciona</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Análise do Negócio", desc: "Avaliamos os riscos da sua operação" },
              { step: "2", title: "Proposta Adequada", desc: "Limite e coberturas sob medida" },
              { step: "3", title: "Proteção Ativa", desc: "Sua empresa está protegida" },
              { step: "4", title: "Suporte em Sinistros", desc: "Defesa completa quando precisar" }
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="bg-white p-8 rounded-lg shadow-sm text-center">
                  <div className="w-12 h-12 bg-amber-500 text-white rounded-full flex items-center justify-center font-bold mx-auto mb-4">{item.step}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
                {i < 3 && <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-6 h-1 bg-amber-500"></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Perguntas Frequentes</h2>
          <p className="text-center text-gray-600 mb-12">Tire suas dúvidas sobre o Seguro RC-DM</p>
          <div className="space-y-3">
            {faqItems.map((item, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden hover:border-amber-300 transition-colors">
                <button data-testid={`button-faq-rc-dm-${index}`} onClick={() => setOpenFAQ(openFAQ === index ? null : index)} className="w-full px-6 py-4 flex items-center justify-between hover:bg-amber-50 transition-colors">
                  <span className="font-semibold text-gray-900 text-left">{item.question}</span>
                  <ChevronDown size={20} className={`text-amber-600 flex-shrink-0 transition-transform ${openFAQ === index ? 'rotate-180' : ''}`} />
                </button>
                {openFAQ === index && <div className="px-6 py-4 bg-amber-50 border-t border-gray-200 text-gray-600">{item.answer}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Proteja Sua Empresa</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">Evite surpresas com processos judiciais. Contrate agora o RC-DM e tenha tranquilidade para operar.</p>
          <Link href="/contato">
            <a data-testid="button-cta-rc-dm" className="inline-block bg-amber-500 text-gray-900 px-10 py-4 rounded-lg font-semibold hover:bg-amber-400 transition-colors text-lg">
              Solicitar Cotação Gratuita
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
