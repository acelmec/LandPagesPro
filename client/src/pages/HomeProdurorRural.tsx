import { Link } from "wouter";
import { useState, useEffect } from "react";
import { Tractor, Wrench, Users, ChevronLeft, ChevronRight, Sprout, Sun, Shield } from "lucide-react";
import heroImage from "@assets/generated_images/rural_agricultural_home_hero.png";

const products = [
  {
    id: "lavoura",
    title: "Seguro Lavoura",
    description: "Proteção contra riscos climáticos, pragas e doenças para sua produção agrícola.",
    icon: Sprout,
    color: "bg-green-600"
  },
  {
    id: "maquinas_equipamentos",
    title: "Máquinas Agrícolas",
    description: "Cobertura completa para tratores, colheitadeiras e equipamentos de alto valor.",
    icon: Tractor,
    color: "bg-orange-600"
  },
  {
    id: "empresarial",
    title: "Seguro Empresarial Rural",
    description: "Proteção para sua operação agrícola, barracões, armazéns e negócios correlatos.",
    icon: Users,
    color: "bg-blue-600"
  }
];

const benefits = [
  { icon: Sun, title: "Subsídio Governamental", desc: "Até 40% de desconto no prêmio via PSR" },
  { icon: Shield, title: "Cobertura Nacional", desc: "Proteção em todas as regiões do Brasil" },
  { icon: Wrench, title: "Assistência Especializada", desc: "Peritos agrônomos para vistoria" }
];

export default function HomeProdurorRural() {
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
            alt="Seguro Rural" 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 via-green-800/60 to-transparent"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="flex items-center gap-3 mb-4">
            <Tractor className="w-10 h-10 text-green-300" />
            <span className="text-green-200 font-medium">Especialista em Agronegócio</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6 leading-tight max-w-2xl">
            {currentBanner?.title || "Seguros para o Produtor Rural"}
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-2xl">
            {currentBanner?.subtitle || "Proteção especializada para lavouras, máquinas agrícolas e toda sua operação rural com subsídio governamental."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              href="/contato"
              data-testid="button-hero-cotacao-rural" 
              className="inline-block bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-400 transition-all text-center"
            >
              Solicitar Cotação
            </Link>
            <Link 
              href="/produtos/lavoura"
              data-testid="button-hero-saiba-mais-rural" 
              className="inline-block bg-white/20 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/30 transition-all border border-white text-center"
            >
              Conhecer Produtos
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
      <section className="py-12 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, i) => {
              const Icon = benefit.icon;
              return (
                <div key={i} className="flex items-center gap-4 bg-white p-6 rounded-xl shadow-sm">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Icon className="w-8 h-8 text-green-600" />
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
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Seguros Especializados para Produtor Rural</h2>
            <p className="text-xl text-gray-600">Proteção completa para sua produção agrícola com coberturas específicas e subsídio do governo.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
                    className="text-green-600 font-semibold hover:text-green-700 flex items-center gap-2"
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
      <section className="py-20 px-4 bg-green-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Pronto para proteger sua produção?</h2>
          <p className="text-xl text-green-100 mb-8">Fale com um especialista em seguros agrícolas e aproveite os benefícios do subsídio governamental.</p>
          <Link 
            href="/contato"
            data-testid="button-cta-rural" 
            className="inline-block bg-white text-green-700 px-10 py-4 rounded-lg font-semibold hover:bg-green-50 transition-all text-lg"
          >
            Entre em Contato
          </Link>
        </div>
      </section>
    </div>
  );
}
