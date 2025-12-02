import { Link } from "wouter";
import { useState, useEffect } from "react";
import { Car, Truck, Bike, Zap, ChevronLeft, ChevronRight } from "lucide-react";

const products = [
  {
    id: "automovel",
    title: "Seguro Automóvel",
    description: "Proteção completa para seu carro com coberturas variadas.",
    icon: Car,
    color: "bg-blue-600"
  },
  {
    id: "caminhao",
    title: "Seguro Caminhão",
    description: "Cobertura especializada para caminhões e veículos comerciais.",
    icon: Truck,
    color: "bg-orange-600"
  },
  {
    id: "moto",
    title: "Seguro Moto",
    description: "Proteção para motos com coberturas específicas para dois-rodas.",
    icon: Bike,
    color: "bg-red-600"
  },
  {
    id: "motos_eletricas",
    title: "Seguro Motos Elétricas",
    description: "Proteção especial para motos elétricas com cobertura de bateria.",
    icon: Zap,
    color: "bg-yellow-600"
  }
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
      {/* Banner */}
      {banners.length > 0 && currentBanner && (
        <section className="relative pt-20 pb-0 h-screen max-h-96 overflow-hidden">
          <div className="relative w-full h-full">
            <img src={currentBanner.imageUrl} alt={currentBanner.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
            <div className="absolute inset-0 flex flex-col justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6 leading-tight max-w-2xl">{currentBanner.title}</h1>
              <p className="text-xl text-white/90 mb-8 max-w-2xl">{currentBanner.subtitle}</p>
              <div className="flex gap-4">
                <a href={currentBanner.buttonUrl} className="inline-block bg-accent text-black px-8 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-all">{currentBanner.buttonText}</a>
                <Link href="/produtos"><a className="inline-block bg-white/20 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/30 transition-all border border-white">Ver Mais</a></Link>
              </div>
            </div>
            {banners.length > 1 && (
              <>
                <button onClick={() => setCurrentBannerIdx(prev => (prev - 1 + banners.length) % banners.length)} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white p-2 rounded-full transition-colors z-10"><ChevronLeft size={24} /></button>
                <button onClick={() => setCurrentBannerIdx(prev => (prev + 1) % banners.length)} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white p-2 rounded-full transition-colors z-10"><ChevronRight size={24} /></button>
              </>
            )}
          </div>
        </section>
      )}

      {/* Automoção Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Seguros para Automóveis e Motocicletas</h2>
            <p className="text-xl text-gray-600">Proteção completa para todos os tipos de veículos.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {products.map(product => {
              const Icon = product.icon;
              return (
                <div key={product.id} className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow p-6">
                  <div className={`${product.color} w-12 h-12 rounded-lg flex items-center justify-center text-white mb-4`}>
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{product.title}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <Link href={`/produtos/${product.id}`}><a className="text-primary font-semibold hover:text-primary/80">Saiba Mais →</a></Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Proteja seu veículo com confiança</h2>
          <p className="text-lg mb-8">Cotação rápida em menos de 5 minutos</p>
          <Link href="/contato"><a className="inline-block bg-accent text-black px-8 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-all">Cotar Agora</a></Link>
        </div>
      </section>
    </div>
  );
}
