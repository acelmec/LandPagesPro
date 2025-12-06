import { Link } from "wouter";
import { useState, useEffect } from "react";
import { Truck, Zap, Scale, Users, ChevronLeft, ChevronRight, Shield, Clock, MapPin } from "lucide-react";
import heroImage from "@assets/generated_images/transport_logistics_home_hero.png";

const products = [
  {
    id: "rctr_c",
    title: "RCTR-C",
    description: "Responsabilidade Civil do Transportador Rodoviário de Cargas. Seguro obrigatório para proteção das mercadorias.",
    icon: Truck,
    color: "bg-blue-600"
  },
  {
    id: "rcv",
    title: "RCV",
    description: "Responsabilidade Civil do Transportador de Veículos. Proteção especializada para cegonhas e transportadoras.",
    icon: Zap,
    color: "bg-indigo-600"
  },
  {
    id: "rc_dm",
    title: "RC-DM",
    description: "Responsabilidade Civil por Danos Morais. Proteção contra reclamações e processos judiciais.",
    icon: Scale,
    color: "bg-amber-600"
  },
  {
    id: "frota",
    title: "Seguro Frota",
    description: "Proteção completa para todos os veículos da sua empresa com gestão centralizada e descontos progressivos.",
    icon: Users,
    color: "bg-teal-600"
  }
];

const benefits = [
  { icon: Shield, title: "Cobertura Obrigatória", desc: "RCTR-C exigido por lei para transportadores" },
  { icon: Clock, title: "Atendimento 24h", desc: "Suporte emergencial em todo o Brasil" },
  { icon: MapPin, title: "Cobertura Nacional", desc: "Proteção em todas as rotas do país" }
];

export default function HomeTransportes() {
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
            alt="Seguro Transportes" 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-blue-800/60 to-transparent"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="flex items-center gap-3 mb-4">
            <Truck className="w-10 h-10 text-blue-300" />
            <span className="text-blue-200 font-medium">Especialista em Transportes</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6 leading-tight max-w-2xl">
            {currentBanner?.title || "Seguros para Transportadoras"}
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-2xl">
            {currentBanner?.subtitle || "Proteção completa para sua operação logística: RCTR-C, RCV, RC-DM e Seguro Frota com as melhores condições."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              href="/contato"
              data-testid="button-hero-cotacao-transportes" 
              className="inline-block bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-400 transition-all text-center"
            >
              Solicitar Cotação
            </Link>
            <Link 
              href="/produtos/rctr_c"
              data-testid="button-hero-saiba-mais-transportes" 
              className="inline-block bg-white/20 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/30 transition-all border border-white text-center"
            >
              Conhecer RCTR-C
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
      <section className="py-12 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, i) => {
              const Icon = benefit.icon;
              return (
                <div key={i} className="flex items-center gap-4 bg-white p-6 rounded-xl shadow-sm">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Icon className="w-8 h-8 text-blue-600" />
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
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Seguros Especializados para Transportes</h2>
            <p className="text-xl text-gray-600">Soluções completas de responsabilidade civil e proteção de frota para sua operação logística.</p>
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
                    className="text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-2"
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
      <section className="py-20 px-4 bg-blue-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Proteja sua operação de transportes</h2>
          <p className="text-xl text-blue-100 mb-8">Cotação rápida e sem compromisso. Regularize sua transportadora com RCTR-C obrigatório.</p>
          <Link 
            href="/contato"
            data-testid="button-cta-transportes" 
            className="inline-block bg-white text-blue-800 px-10 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all text-lg"
          >
            Solicitar Cotação
          </Link>
        </div>
      </section>
    </div>
  );
}
