import { Link } from "wouter";
import { useState, useEffect } from "react";
import { Car, Home as HomeIcon, Heart, Building, Zap, Users, Plane, Bike, Building2, Wrench, ChevronLeft, ChevronRight } from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import heroImage from "@assets/generated_images/navy-white_corporate_gradient_hero.png";
import teamImage from "@assets/generated_images/professional_office_team_photo.png";

export default function HomePage() {
  const [banners, setBanners] = useState<any[]>([]);
  const [currentBannerIdx, setCurrentBannerIdx] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/banners")
      .then(r => r.json())
      .then(data => {
        setBanners(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (banners.length === 0) return;
    const interval = setInterval(() => {
      setCurrentBannerIdx(prev => (prev + 1) % banners.length);
    }, banners[currentBannerIdx]?.transitionTime || 5000);
    return () => clearInterval(interval);
  }, [banners, currentBannerIdx]);

  const nextBanner = () => {
    setCurrentBannerIdx(prev => (prev + 1) % banners.length);
  };

  const prevBanner = () => {
    setCurrentBannerIdx(prev => (prev - 1 + banners.length) % banners.length);
  };

  const currentBanner = banners[currentBannerIdx];

  const products = [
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
      icon: HomeIcon,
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
      id: "empresarial",
      title: "RC Profissional",
      description: "Responsabilidade civil para profissionais e empresas com cobertura completa.",
      icon: Zap,
      color: "bg-purple-600"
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
    },
    {
      id: "negocios",
      title: "Seguros para Negócios",
      description: "Proteção integrada para sua empresa com múltiplas coberturas disponíveis.",
      icon: Users,
      color: "bg-amber-600"
    }
  ];

  return (
    <div>
      {/* Banner Carousel - Mostrado se existir */}
      {!loading && banners.length > 0 && currentBanner && (
        <section className="relative pt-20 pb-0 h-screen max-h-96 overflow-hidden">
          <div className="relative w-full h-full">
            <img
              src={currentBanner.imageUrl}
              alt={currentBanner.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>

            {/* Banner Content */}
            <div className="absolute inset-0 flex flex-col justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6 leading-tight max-w-2xl">
                {currentBanner.title}
              </h1>
              <p className="text-xl text-white/90 mb-8 max-w-2xl">
                {currentBanner.subtitle}
              </p>
              <div className="flex gap-4">
                <a
                  href={currentBanner.buttonUrl}
                  className="inline-block bg-accent text-black px-8 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-all"
                >
                  {currentBanner.buttonText}
                </a>
                <Link 
                  href="/produtos" 
                  className="inline-block bg-white/20 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/30 transition-all border border-white"
                >
                  Ver Produtos
                </Link>
              </div>
            </div>

            {/* Carousel Controls */}
            {banners.length > 1 && (
              <>
                <button
                  onClick={prevBanner}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white p-2 rounded-full transition-colors z-10"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={nextBanner}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white p-2 rounded-full transition-colors z-10"
                >
                  <ChevronRight size={24} />
                </button>

                {/* Indicator Dots */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                  {banners.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentBannerIdx(idx)}
                      className={`w-3 h-3 rounded-full transition-all ${
                        idx === currentBannerIdx ? "bg-white w-8" : "bg-white/50 hover:bg-white/75"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      )}

      {/* Hero Section (Default - sem banners) */}
      {(!banners || banners.length === 0) && (
        <section className="relative pt-20 pb-32 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src={heroImage} 
              alt="Hero Background" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-2xl">
              <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6 leading-tight animate-in fade-in slide-in-from-bottom-4 duration-700">
                Segurança e Confiança para Sua Vida
              </h1>
              <p className="text-xl text-white/90 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
                Soluções de seguros personalizadas com atendimento profissional e garantia de qualidade.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
                <button 
                  data-testid="button-solicitar-cotacao"
                  className="bg-accent text-black px-8 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-all duration-300 hover:shadow-lg"
                >
                  Solicitar Cotação
                </button>
                <button 
                  data-testid="button-saiba-mais"
                  className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-white/90 transition-all duration-300"
                >
                  Saiba Mais
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Products Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Nossos Produtos
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Oferecemos uma ampla gama de soluções de seguros para proteger o que você mais valoriza.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">
                Por Que Nos Escolher?
              </h2>
              <ul className="space-y-4">
                {[
                  "Mais de 20 anos de experiência no mercado",
                  "Atendimento personalizado 24 horas",
                  "Cotações rápidas e competitivas",
                  "Processamento ágil de sinistros",
                  "Parcerias com as melhores seguradoras",
                  "Transparência total em todas as operações"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-black font-bold text-sm">✓</span>
                    </div>
                    <span className="text-foreground font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <img 
              src={teamImage}
              alt="Nossa Equipe"
              className="rounded-2xl shadow-lg w-full"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Pronto para se Proteger?
          </h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Solicite uma cotação gratuita e descubra as melhores opções de seguros para você.
          </p>
          <button 
            data-testid="button-cta-cotacao"
            className="bg-accent text-black px-10 py-4 rounded-lg font-semibold hover:bg-accent/90 transition-all duration-300 text-lg"
          >
            Solicitar Cotação Agora
          </button>
        </div>
      </section>
    </div>
  );
}
