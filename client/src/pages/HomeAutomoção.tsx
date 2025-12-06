import { Link } from "wouter";
import { useState, useEffect } from "react";
import { Car, Truck, Bike, Zap, ChevronLeft, ChevronRight, Shield, Clock, Wrench } from "lucide-react";
import heroImage from "@assets/generated_images/automotive_insurance_home_hero.png";

const products = [
  {
    id: "automovel",
    title: "Seguro Automóvel",
    description: "Proteção completa para seu carro com cobertura contra roubo, colisão, incêndio e assistência 24h.",
    icon: Car,
    color: "bg-primary"
  },
  {
    id: "caminhao",
    title: "Seguro Caminhão",
    description: "Cobertura especializada para caminhões, carretas e veículos comerciais pesados.",
    icon: Truck,
    color: "bg-orange-600"
  },
  {
    id: "moto",
    title: "Seguro Moto",
    description: "Proteção para motos com coberturas específicas: colisão, roubo, terceiros e equipamentos.",
    icon: Bike,
    color: "bg-red-600"
  },
  {
    id: "motos_eletricas",
    title: "Motos Elétricas",
    description: "Proteção especial para motos elétricas com cobertura de bateria e componentes específicos.",
    icon: Zap,
    color: "bg-green-600"
  }
];

const benefits = [
  { icon: Shield, title: "Cobertura Completa", desc: "Proteção contra roubo, colisão e terceiros" },
  { icon: Clock, title: "Assistência 24h", desc: "Guincho, socorro e chaveiro em todo Brasil" },
  { icon: Wrench, title: "Reparo Garantido", desc: "Rede credenciada de oficinas premium" }
];

export default function HomeAutomoção() {
  const [banners, setBanners] = useState<any[]>([]);
  const [currentBannerIdx, setCurrentBannerIdx] = useState(0);

  useEffect(() => {
    fetch("/api/banners")
      .then(r => r.json())
      .then(data => setBanners(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (banners.length === 0) return;
    const interval = setInterval(() => {
      setCurrentBannerIdx(prev => (prev + 1) % banners.length);
    }, banners[currentBannerIdx]?.transitionTime || 5000);
    return () => clearInterval(interval);
  }, [banners, currentBannerIdx]);

  const currentBanner = banners[currentBannerIdx];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative pt-20 pb-0 min-h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={currentBanner?.imageUrl || heroImage} 
            alt="Seguro Automotivo" 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="flex items-center gap-3 mb-4">
            <Car className="w-10 h-10 text-accent" />
            <span className="text-white/80 font-medium">Especialista em Veículos</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6 leading-tight max-w-2xl">
            {currentBanner?.title || "Seguros para Veículos"}
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-2xl">
            {currentBanner?.subtitle || "Proteção completa para carros, motos, caminhões e motos elétricas. Cobertura nacional e assistência 24 horas."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              href="/contato"
              data-testid="button-hero-cotacao-automovel" 
              className="inline-block bg-accent text-black px-8 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-all text-center"
            >
              Solicitar Cotação
            </Link>
            <Link 
              href="/produtos/automovel"
              data-testid="button-hero-saiba-mais-automovel" 
              className="inline-block bg-white/20 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/30 transition-all border border-white text-center"
            >
              Conhecer Coberturas
            </Link>
          </div>
        </div>
        {banners.length > 1 && (
          <>
            <button onClick={() => setCurrentBannerIdx(prev => (prev - 1 + banners.length) % banners.length)} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white p-2 rounded-full transition-colors z-10"><ChevronLeft size={24} /></button>
            <button onClick={() => setCurrentBannerIdx(prev => (prev + 1) % banners.length)} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white p-2 rounded-full transition-colors z-10"><ChevronRight size={24} /></button>
          </>
        )}
      </section>

      {/* Benefits Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, i) => {
              const Icon = benefit.icon;
              return (
                <div key={i} className="flex items-center gap-4 bg-white p-6 rounded-xl shadow-sm">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{benefit.title}</h3>
                    <p className="text-sm text-gray-600">{benefit.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Seguros para Automóveis e Motocicletas</h2>
            <p className="text-xl text-gray-600">Proteção completa para todos os tipos de veículos com as melhores coberturas do mercado.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {products.map(product => {
              const Icon = product.icon;
              return (
                <div key={product.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-8 border border-gray-100">
                  <div className={`${product.color} w-14 h-14 rounded-xl flex items-center justify-center text-white mb-6`}>
                    <Icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{product.title}</h3>
                  <p className="text-gray-600 mb-6">{product.description}</p>
                  <Link 
                    href={`/produtos/${product.id}`}
                    data-testid={`link-produto-${product.id}`} 
                    className="text-primary font-semibold hover:text-primary/80 flex items-center gap-2"
                  >
                    Saiba Mais →
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Proteja seu veículo com confiança</h2>
          <p className="text-xl text-white/80 mb-8">Cotação rápida em menos de 5 minutos. Compare as melhores seguradoras do mercado.</p>
          <Link 
            href="/contato"
            data-testid="button-cta-automovel" 
            className="inline-block bg-accent text-black px-10 py-4 rounded-lg font-semibold hover:bg-accent/90 transition-all text-lg"
          >
            Cotar Agora
          </Link>
        </div>
      </section>
    </div>
  );
}
