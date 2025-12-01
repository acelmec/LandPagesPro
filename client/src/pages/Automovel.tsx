import { CheckCircle, AlertCircle, DollarSign } from "lucide-react";
import { Link } from "wouter";

export default function Automovel() {
  return (
    <div>
      <section className="pt-20 pb-16 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6">Seguro Automóvel</h1>
          <p className="text-xl text-blue-100 max-w-2xl">Proteção completa para seu veículo com as melhores coberturas do mercado.</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: CheckCircle, title: "Roubo e Furto", desc: "Cobertura total contra roubo e furto" },
              { icon: AlertCircle, title: "Colisão", desc: "Proteção em casos de acidentes e colisões" },
              { icon: DollarSign, title: "Responsabilidade Civil", desc: "Cobertura de terceiros em acidentes" }
            ].map((item, i) => (
              <div key={i} className="bg-blue-50 p-8 rounded-xl border border-blue-200">
                <item.icon className="w-8 h-8 text-blue-600 mb-3" />
                <h3 className="font-bold text-lg text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8">Como Funciona</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {["Solicite Cotação", "Análise do Veículo", "Proposta Personalizada", "Contratação"].map((step, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-subtle">
                <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mb-4">{i+1}</div>
                <p className="font-semibold text-foreground">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Pronto para Proteger Seu Carro?</h2>
          <p className="text-lg text-muted-foreground mb-8">Solicite uma cotação gratuita em menos de 5 minutos</p>
          <Link href="/contato">
            <a className="inline-block bg-blue-600 text-white px-10 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Solicitar Cotação
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
