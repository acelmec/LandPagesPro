import { Car, Home, Heart, Building, Zap, Users, Bike, TrendingUp, Leaf, Plane, Building2, Wrench } from "lucide-react";
import { ProductCard } from "../components/ProductCard";

export default function Produtos() {
  const allProducts = [
    {
      id: "automovel",
      title: "Seguro Automóvel",
      description: "Proteção completa para seu veículo com cobertura contra roubo, colisão e responsabilidade civil.",
      icon: Car,
      color: "bg-blue-600"
    },
    {
      id: "residencial",
      title: "Seguro Residencial",
      description: "Proteja sua casa e patrimônio com cobertura abrangente contra danos e sinistros.",
      icon: Home,
      color: "bg-emerald-600"
    },
    {
      id: "vida",
      title: "Seguro de Vida",
      description: "Garanta a tranquilidade financeira de sua família com planos flexíveis e competitivos.",
      icon: Heart,
      color: "bg-red-500"
    },
    {
      id: "imobiliario",
      title: "Seguro Imobiliário",
      description: "Soluções especializadas para propriedades comerciais e residenciais de alto valor.",
      icon: Building,
      color: "bg-cyan-600"
    },
    {
      id: "rc-profissional",
      title: "RC Profissional",
      description: "Responsabilidade civil para profissionais e empresas com cobertura completa.",
      icon: Zap,
      color: "bg-purple-600"
    },
    {
      id: "consorcio",
      title: "Consórcios",
      description: "Realizar seus sonhos com planos de consórcio flexíveis e assessoria especializada.",
      icon: TrendingUp,
      color: "bg-green-600"
    },
    {
      id: "motos_eletricas",
      title: "Motos Elétricas",
      description: "Proteção especial para sua moto elétrica com cobertura de bateria.",
      icon: Bike,
      color: "bg-yellow-600"
    },
    {
      id: "viagem",
      title: "Seguro Viagem",
      description: "Viaje protegido com cobertura médica e assistência global.",
      icon: Plane,
      color: "bg-cyan-600"
    },
    {
      id: "condominio",
      title: "Seguro de Condomínio",
      description: "Proteção da estrutura do condomínio com cobertura ampla e segurança coletiva.",
      icon: Building2,
      color: "bg-blue-700"
    },
    {
      id: "maquinas_equipamentos",
      title: "Máquinas e Equipamentos",
      description: "Proteção para máquinas agrícolas, construção civil e equipamentos industriais.",
      icon: Wrench,
      color: "bg-orange-600"
    }
  ];

  return (
    <div>
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-4">
              Todos os Nossos Produtos
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Conheça nossa completa linha de seguros e escolha a proteção ideal para você.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
            Como Funciona a Contratação
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { number: "1", title: "Solicite Cotação", description: "Preencha um formulário rápido com seus dados" },
              { number: "2", title: "Análise", description: "Nossa equipe analisa e busca as melhores opções" },
              { number: "3", title: "Proposta", description: "Receba propostas personalizadas e comparáveis" },
              { number: "4", title: "Contratação", description: "Finalize online com segurança e rapidez" }
            ].map((step, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-subtle hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-xl font-bold mb-4">
                  {step.number}
                </div>
                <h3 className="font-bold text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
