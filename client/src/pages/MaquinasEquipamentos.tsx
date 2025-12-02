import { useState, useEffect } from "react";
import { Wrench, Hammer, DollarSign, ChevronDown } from "lucide-react";
import { Link, useRoute } from "wouter";
import { trackVisit } from "@/lib/tracking";

interface FAQItem {
  question: string;
  answer: string;
}

export default function MaquinasEquipamentos() {
  const [, params] = useRoute("/:produtor/produtos/:produto");
  useEffect(() => {
    if (params?.produtor && params?.produto) {
      trackVisit(params.produtor, `/${params.produtor}/produtos/maquinas_equipamentos`);
    }
  }, [params?.produtor, params?.produto]);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      question: "O que cobre o seguro de máquinas e equipamentos?",
      answer: "Cobertura abrangente para máquinas agrícolas, construção civil, equipamentos industriais: roubo e furto completo, danos por colisão e capotamento, incêndio, explosão, fenômenos da natureza (granizo, temporal, alagamento), danos parciais, quebra de componentes, e parada operacional (lucros cessantes)."
    },
    {
      question: "Qual é a diferença entre seguro agrícola e seguro de equipamentos?",
      answer: "Seguro agrícola: protege culturas, animais e safra. Seguro de equipamentos: protege máquinas (tratores, colheitadeiras, plantadeiras). Seguro de máquinas construção: protege escavadeiras, pás carregadeiras, guinchos. Alguns clientes contratam ambos para proteção completa da operação."
    },
    {
      question: "Quais máquinas agrícolas são cobertas?",
      answer: "Tratores, colheitadeiras, plantadeiras, secadores, armazenadores, pulverizadores, grades, arados, implementos diversos. Também cobrem equipamentos de irrigação, geradores, compressores de ar. Cada máquina deve estar listada na apólice com identificação, marca, modelo, ano e valor."
    },
    {
      question: "Quais máquinas de construção civil são cobertas?",
      answer: "Escavadeiras, pás carregadeiras, retroescavadeiras, motoniveladoras, compactadores, vibrador de concreto, betoneiras, serras, furadeiras, marteletes pneumáticos, andaimes, talhas, guinchos, guindaste móvel, e demais equipamentos da obra. Depende da contratação específica."
    },
    {
      question: "Como funciona o rastreamento via GPS?",
      answer: "Obrigatório para máquinas acima de determinado valor. GPS instalado permite: rastreamento em tempo real, geofencing (alertas se sair da área de trabalho), histórico de deslocamento, integração com app móvel. Reduz prêmio significativamente e facilita recuperação em caso de roubo."
    },
    {
      question: "O seguro cobre danos causados pelo operador negligente?",
      answer: "Geralmente não cobre negligência grosseira (ex: capotamento por excesso de velocidade). Mas cobre acidentes normais de trabalho. Importante ter política de treinamento de operadores e documentar manutenção preventiva. Seguro exige que máquinas recebam manutenção em dia."
    },
    {
      question: "Quanto custa o seguro de máquinas?",
      answer: "Prêmio varia conforme: valor da máquina (0,8-3% ao ano), tipo de máquina, idade, marca, condição física, localização, tipo de trabalho, histórico de sinistros, e cobertura contratada. Máquinas modernas com GPS custam menos. Descontos para frota com múltiplas máquinas."
    },
    {
      question: "O seguro cobre parada operacional (lucros cessantes)?",
      answer: "Sim, com cobertura adicional de Lucros Cessantes. Se máquina quebra/danifica e fica parada dias/meses em reparo, você recebe indenização pelos lucros que deixou de faturar. Importante avaliar esse risco antes de contratar, pois muitos não cobrem por falta dessa cobertura."
    },
    {
      question: "Preciso de manutenção preventiva para manter seguro válido?",
      answer: "Sim! Seguradoras exigem manutenção em dia conforme recomendação do fabricante. Documentar todas as revisões, trocas de óleo, peças, limpeza. Se máquina quebra por falta de manutenção, seguradora pode negar cobertura. Guarde cupons e recibos de todas as manutenções."
    },
    {
      question: "Existe seguro para máquinas alugadas?",
      answer: "Sim! Seguro de Responsabilidade por máquina alugada. Se você aluga equipamento para construção/agricultura, contrata seguro que cobre danificações que terá responsabilidade de pagar ao locador. Importante comunicar à seguradora sobre aluguel para não ter negação de sinistro."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-orange-600 via-orange-700 to-orange-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">Seguro de Máquinas e Equipamentos</h1>
          <p className="text-xl text-orange-100 max-w-2xl mb-8">Proteção completa para suas máquinas agrícolas, equipamentos de construção civil e industriais. Cobertura de roubo, danos, incêndio e lucros cessantes.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contato">
              <a className="inline-block bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors">
                Solicitar Cotação
              </a>
            </Link>
            <button className="bg-orange-400 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-300 transition-colors">
              Falar com Especialista
            </button>
          </div>
        </div>
      </section>

      {/* Quick Benefits */}
      <section className="py-16 bg-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Wrench, title: "Múltiplas Máquinas", desc: "Agriculturas, construção civil, equipamentos industriais protegidos" },
              { icon: Hammer, title: "Cobertura Ampla", desc: "Roubo, danos, incêndio, fenômenos naturais e acidentes de trabalho" },
              { icon: DollarSign, title: "Lucros Cessantes", desc: "Indenização por parada operacional durante reparos" }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-xl border border-orange-200 shadow-subtle hover:shadow-lg transition-shadow">
                <item.icon className="w-10 h-10 text-orange-600 mb-4" />
                <h3 className="font-bold text-lg text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categorias de Máquinas */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Máquinas e Equipamentos Cobertos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Máquinas Agrícolas",
                items: ["Tratores", "Colheitadeiras", "Plantadeiras", "Pulverizadores", "Secadores", "Armazenadores"]
              },
              {
                title: "Construção Civil",
                items: ["Escavadeiras", "Pás Carregadeiras", "Retroescavadeiras", "Motoniveladoras", "Betoneiras", "Guinchos"]
              },
              {
                title: "Equipamentos Industriais",
                items: ["Geradores", "Compressores", "Bombas", "Talhas", "Andaimes", "Equipamentos Especiais"]
              }
            ].map((cat, i) => (
              <div key={i} className="bg-gradient-to-br from-orange-50 to-white p-6 rounded-lg border border-orange-200">
                <h3 className="font-bold text-lg text-orange-700 mb-4">{cat.title}</h3>
                <ul className="space-y-2">
                  {cat.items.map((item, j) => (
                    <li key={j} className="flex items-center text-muted-foreground">
                      <span className="w-2 h-2 bg-orange-600 rounded-full mr-3"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Perguntas Frequentes</h2>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <div key={i} className="border border-gray-200 rounded-lg overflow-hidden hover:border-orange-400 transition-colors">
                <button
                  onClick={() => setOpenFAQ(openFAQ === i ? null : i)}
                  className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-orange-50 transition-colors"
                >
                  <span className="font-semibold text-foreground text-left">{item.question}</span>
                  <ChevronDown size={20} className={`text-orange-600 transition-transform ${openFAQ === i ? "rotate-180" : ""}`} />
                </button>
                {openFAQ === i && (
                  <div className="px-6 py-4 bg-orange-50 border-t border-gray-200 text-muted-foreground">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
