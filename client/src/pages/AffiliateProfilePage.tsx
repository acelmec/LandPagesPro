import { useRoute } from "wouter";
import { useState, useEffect } from "react";
import { Car, Home as HomeIcon, Heart, Building, Zap, TrendingUp } from "lucide-react";
import { Link } from "wouter";

interface AffiliateConfig {
  name: string;
  title: string;
  description: string;
  primaryColor: string;
  accentColor: string;
  enabledPages: string[];
}

export default function AffiliateProfilePage() {
  const [match, params] = useRoute("/:produtor");
  const [config, setConfig] = useState<AffiliateConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params?.produtor) {
      // Buscar afiliado do servidor
      fetch(`/api/affiliates-by-link/${params.produtor}`)
        .then(res => res.json())
        .then(affiliate => {
          if (affiliate && affiliate.id) {
            // Buscar config do afiliado
            return fetch(`/api/affiliate-config/${affiliate.id}`)
              .then(res => res.json())
              .then(config => {
                // Registrar visitante
                fetch('/api/visits', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    affiliateLink: params.produtor,
                    page: window.location.pathname,
                    userAgent: navigator.userAgent,
                    ipAddress: ''
                  })
                }).catch(err => console.error('Visit tracking error:', err));

                setConfig({
                  name: affiliate.name || "Produtor",
                  title: config?.title || "Produtor de Seguros",
                  description: config?.description || "Especialista em soluções de proteção",
                  primaryColor: config?.primaryColor || "#001f3f",
                  accentColor: config?.accentColor || "#ffd700",
                  enabledPages: config?.enabledPages || ["automovel", "residencial", "vida"]
                });
                setLoading(false);
              });
          } else {
            setLoading(false);
          }
        })
        .catch(err => {
          console.error('Failed to fetch affiliate:', err);
          setLoading(false);
        });
    }
  }, [params?.produtor]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-muted-foreground">Carregando...</p>
      </div>
    );
  }

  if (!config) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-red-600">Afiliado não encontrado</p>
      </div>
    );
  }

  const allProducts = [
    { id: "automovel", title: "Seguro Automóvel", icon: Car, path: "/produtos/automovel" },
    { id: "residencial", title: "Seguro Residencial", icon: HomeIcon, path: "/produtos/residencial" },
    { id: "vida", title: "Seguro de Vida", icon: Heart, path: "/produtos/vida" },
    { id: "imobiliario", title: "Seguro Imobiliário", icon: Building, path: "/produtos/imobiliario" },
    { id: "rc-profissional", title: "RC Profissional", icon: Zap, path: "/produtos/rc-profissional" },
    { id: "consorcio", title: "Consórcios", icon: TrendingUp, path: "/produtos/consorcio" }
  ];

  const availableProducts = allProducts.filter(p => config.enabledPages.includes(p.id));

  return (
    <div className="min-h-screen bg-white">
      {/* Hero com cor personalizada */}
      <section
        className="pt-20 pb-16 text-white"
        style={{ background: `linear-gradient(135deg, ${config.primaryColor} 0%, ${config.accentColor} 100%)` }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6 mb-8">
            <div className="w-20 h-20 rounded-full bg-white/30 flex items-center justify-center text-4xl font-bold">
              {config.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold">{config.name}</h1>
              <p className="text-xl text-white/80">{config.title}</p>
            </div>
          </div>
          <p className="text-lg text-white/90 max-w-2xl mb-8">{config.description}</p>
          <Link href="/contato">
            <a className="inline-block bg-white text-foreground px-8 py-3 rounded-lg font-semibold hover:bg-white/90 transition-colors">
              Solicitar Cotação
            </a>
          </Link>
        </div>
      </section>

      {/* Produtos Disponíveis */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Produtos Disponíveis</h2>
          
          {availableProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {availableProducts.map(product => {
                const ProductIcon = product.icon;
                return (
                  <Link key={product.id} href={product.path}>
                    <a 
                      className="block group"
                      data-testid={`card-affiliate-product-${product.id}`}
                      onClick={() => {
                        const visits = JSON.parse(localStorage.getItem("visits") || "[]");
                        visits.push({
                          id: "v" + Date.now(),
                          affiliateLink: params?.produtor,
                          page: product.path,
                          date: new Date().toLocaleString()
                        });
                        localStorage.setItem("visits", JSON.stringify(visits));
                      }}
                    >
                      <div className="bg-white border-2 border-gray-200 p-8 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full">
                        <div
                          className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                          style={{ backgroundColor: config.primaryColor }}
                        >
                          <ProductIcon size={24} className="text-white" />
                        </div>
                        <h3 className="font-bold text-lg text-foreground mb-3">{product.title}</h3>
                        <p 
                          className="font-semibold"
                          style={{ color: config.primaryColor }}
                        >
                          Ver Detalhes →
                        </p>
                      </div>
                    </a>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">Nenhum produto disponível no momento</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Final */}
      <section
        className="py-20 text-white"
        style={{ backgroundColor: config.primaryColor }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Pronto para se Proteger?</h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Entre em contato conosco para uma consulta personalizada.
          </p>
          <Link href="/contato">
            <a 
              className="inline-block px-10 py-4 rounded-lg font-semibold transition-colors text-lg"
              style={{ backgroundColor: config.accentColor, color: "#000" }}
            >
              Falar com Produtor
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
