import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { ProductCard } from "../components/ProductCard";
import { Car, Home as HomeIcon, Heart, Building, Zap, Plane, Bike } from "lucide-react";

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

  // Auto-rotate carousel
  useEffect(() => {
    if (banners.length === 0) return;
    const interval = setInterval(() => {
      setCurrentBannerIdx(prev => (prev + 1) % banners.length);
    }, banners[currentBannerIdx]?.transitionTime || 5000);
    return () => clearInterval(interval);
  }, [banners, currentBannerIdx]);

  const currentBanner = banners[currentBannerIdx];

  const nextBanner = () => {
    setCurrentBannerIdx(prev => (prev + 1) % banners.length);
  };

  const prevBanner = () => {
    setCurrentBannerIdx(prev => (prev - 1 + banners.length) % banners.length);
  };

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
      id: "imobiliario",
      title: "Seguro Imobiliário",
      description: "Soluções para propriedades comerciais e residenciais.",
      icon: Building,
      color: "bg-indigo-600"
    }
  ];

  return (
    <div>
      {/* Carousel Banner */}
      {!loading && banners.length > 0 && (
        <section className="relative pt-20 pb-0 h-screen max-h-96 overflow-hidden">
          {currentBanner && (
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
                  <Link href="/produtos">
                    <a className="inline-block bg-white/20 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/30 transition-all border border-white">
                      Ver Produtos
                    </a>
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
          )}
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

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Pronto para se Proteger?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Entre em contato conosco e receba uma cotação personalizada para sua necessidade.
          </p>
          <Link href="/contato">
            <a className="inline-block bg-accent text-black px-8 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-all">
              Solicitar Cotação
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
