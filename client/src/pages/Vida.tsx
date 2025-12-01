import { Heart, TrendingUp, Users } from "lucide-react";
import { Link } from "wouter";

export default function Vida() {
  return (
    <div>
      <section className="pt-20 pb-16 bg-gradient-to-br from-red-500 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6">Seguro de Vida</h1>
          <p className="text-xl text-red-100 max-w-2xl">Garanta o futuro financeiro de sua família com proteção integral.</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Heart, title: "Proteção Familiar", desc: "Indenização para familiares em caso de morte" },
              { icon: TrendingUp, title: "Rentabilidade", desc: "Planos com retorno financeiro garantido" },
              { icon: Users, title: "Flexibilidade", desc: "Planos adaptados para cada necessidade" }
            ].map((item, i) => (
              <div key={i} className="bg-red-50 p-8 rounded-xl border border-red-200">
                <item.icon className="w-8 h-8 text-red-600 mb-3" />
                <h3 className="font-bold text-lg text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8">Modalidades Disponíveis</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: "Vida Inteira", desc: "Cobertura por toda a vida com beneficiários definidos" },
              { title: "Temporário", desc: "Cobertura por período definido com custo menor" },
              { title: "Resgate", desc: "Acumula valor para resgate futuro do segurado" },
              { title: "Com Investimento", desc: "Combina proteção com oportunidade de investimento" }
            ].map((mod, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-subtle">
                <h3 className="font-bold text-lg text-foreground mb-2">{mod.title}</h3>
                <p className="text-muted-foreground">{mod.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Cuide do Futuro de Sua Família</h2>
          <p className="text-lg text-muted-foreground mb-8">Planos flexíveis e com as melhores taxas do mercado</p>
          <Link href="/contato">
            <a className="inline-block bg-red-600 text-white px-10 py-4 rounded-lg font-semibold hover:bg-red-700 transition-colors">
              Conhecer Planos
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
