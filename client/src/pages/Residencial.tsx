import { Shield, Zap, Droplets } from "lucide-react";
import { Link } from "wouter";

export default function Residencial() {
  return (
    <div>
      <section className="pt-20 pb-16 bg-gradient-to-br from-emerald-600 to-emerald-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6">Seguro Residencial</h1>
          <p className="text-xl text-emerald-100 max-w-2xl">Sua casa protegida contra imprevistos. Segurança e tranquilidade para sua família.</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: "Danos à Estrutura", desc: "Cobertura para incêndio, explosão e queda de raios" },
              { icon: Zap, title: "Roubo e Furto", desc: "Proteção contra roubo de bens e invasão" },
              { icon: Droplets, title: "Danos por Água", desc: "Cobertura para vazamentos e alagamentos" }
            ].map((item, i) => (
              <div key={i} className="bg-emerald-50 p-8 rounded-xl border border-emerald-200">
                <item.icon className="w-8 h-8 text-emerald-600 mb-3" />
                <h3 className="font-bold text-lg text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8">Benefícios Extras</h2>
          <ul className="space-y-4 max-w-2xl">
            {[
              "Cobertura de pertences pessoais",
              "Assistência emergencial 24h",
              "Cobertura de responsabilidade civil",
              "Proteção para vidros e espelhos",
              "Cobertura expandida com valor adicional"
            ].map((benefit, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="w-2 h-2 bg-emerald-600 rounded-full"></span>
                <span className="text-foreground font-medium">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Proteja Seu Lar</h2>
          <p className="text-lg text-muted-foreground mb-8">Cobertura personalizada para cada tipo de propriedade</p>
          <Link href="/contato">
            <a className="inline-block bg-emerald-600 text-white px-10 py-4 rounded-lg font-semibold hover:bg-emerald-700 transition-colors">
              Solicitar Cotação
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
