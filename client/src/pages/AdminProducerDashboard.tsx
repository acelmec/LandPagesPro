import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Eye, Copy, TrendingUp, LogOut } from "lucide-react";

interface Visit {
  id: string;
  affiliateLink: string;
  page: string;
  date: string;
}

interface Affiliate {
  id: string;
  name: string;
  link: string;
}

export default function AdminProducerDashboard() {
  const [, setLocation] = useLocation();
  const [affiliates, setAffiliates] = useState<Affiliate[]>([]);
  const [visits, setVisits] = useState<Visit[]>([]);
  const [selectedAffiliate, setSelectedAffiliate] = useState<string | null>(null);

  useEffect(() => {
    if (!localStorage.getItem("adminToken")) {
      setLocation("/admin/login");
    }

    const storedAffiliates = JSON.parse(localStorage.getItem("affiliates") || "[]");
    setAffiliates(storedAffiliates);

    const storedVisits = JSON.parse(localStorage.getItem("visits") || "[]");
    setVisits(storedVisits);

    if (storedAffiliates.length > 0) {
      setSelectedAffiliate(storedAffiliates[0].link);
    }
  }, [setLocation]);

  const affiliateVisits = visits.filter(v => v.affiliateLink === selectedAffiliate);
  const pageViews = affiliateVisits.reduce((acc, v) => {
    const existing = acc.find(item => item.page === v.page);
    if (existing) {
      existing.count++;
    } else {
      acc.push({ page: v.page, count: 1 });
    }
    return acc;
  }, [] as Array<{ page: string; count: number }>);

  const currentAffiliate = affiliates.find(a => a.link === selectedAffiliate);
  const affiliateLink = `${window.location.origin}/${selectedAffiliate}`;

  const copyLink = () => {
    navigator.clipboard.writeText(affiliateLink);
    alert("Link copiado!");
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="bg-white border-b border-border shadow-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">Dashboard do Produtor</h1>
          <button
            data-testid="button-logout-producer"
            onClick={() => {
              localStorage.removeItem("adminToken");
              setLocation("/admin/login");
            }}
            className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100 transition-colors"
          >
            <LogOut size={18} />
            Sair
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Seletor de Afiliado */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-border p-6 shadow-subtle sticky top-24 space-y-4">
              <h2 className="text-xl font-bold text-foreground">Produtores</h2>
              <div className="space-y-2">
                {affiliates.map(affiliate => (
                  <button
                    key={affiliate.id}
                    data-testid={`button-select-producer-${affiliate.id}`}
                    onClick={() => setSelectedAffiliate(affiliate.link)}
                    className={`w-full text-left p-3 rounded-lg transition-colors text-sm ${
                      selectedAffiliate === affiliate.link
                        ? "bg-primary text-white"
                        : "bg-muted/30 text-foreground hover:bg-muted/60"
                    }`}
                  >
                    {affiliate.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Estatísticas */}
          <div className="lg:col-span-3 space-y-8">
            {/* Info do Produtor */}
            <div className="bg-white rounded-xl border border-border p-8 shadow-subtle">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                {currentAffiliate?.name}
              </h2>
              
              <div className="bg-blue-50 p-6 rounded-lg border border-blue-200 mb-6">
                <p className="text-sm text-blue-900 mb-3"><strong>Seu Link:</strong></p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={affiliateLink}
                    readOnly
                    className="flex-1 px-4 py-2 border border-border rounded-lg bg-white text-sm"
                  />
                  <button
                    data-testid="button-copy-producer-link"
                    onClick={copyLink}
                    className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2"
                  >
                    <Copy size={16} />
                    Copiar
                  </button>
                </div>
              </div>

              {/* Estatísticas Rápidas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-primary to-primary/80 text-white p-6 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/80 text-sm">Total de Visitantes</p>
                      <p className="text-4xl font-bold mt-2">{affiliateVisits.length}</p>
                    </div>
                    <Eye className="w-12 h-12 opacity-30" />
                  </div>
                </div>
                <div className="bg-gradient-to-br from-primary/80 to-primary/60 text-white p-6 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/80 text-sm">Páginas Únicas Visitadas</p>
                      <p className="text-4xl font-bold mt-2">{pageViews.length}</p>
                    </div>
                    <TrendingUp className="w-12 h-12 opacity-30" />
                  </div>
                </div>
              </div>
            </div>

            {/* Páginas Mais Visitadas */}
            {pageViews.length > 0 && (
              <div className="bg-white rounded-xl border border-border p-8 shadow-subtle">
                <h3 className="text-xl font-bold text-foreground mb-6">Páginas Mais Visitadas</h3>
                <div className="space-y-3">
                  {pageViews.sort((a, b) => b.count - a.count).map((view, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                      <span className="font-medium text-foreground">{view.page}</span>
                      <span className="text-2xl font-bold text-primary">{view.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Histórico de Visitantes */}
            {affiliateVisits.length > 0 && (
              <div className="bg-white rounded-xl border border-border p-8 shadow-subtle">
                <h3 className="text-xl font-bold text-foreground mb-6">Últimas Visitas</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left p-3 font-semibold text-foreground">Página</th>
                        <th className="text-left p-3 font-semibold text-foreground">Data/Hora</th>
                      </tr>
                    </thead>
                    <tbody>
                      {affiliateVisits.slice(-10).reverse().map(visit => (
                        <tr key={visit.id} className="border-b border-border hover:bg-muted/30">
                          <td className="p-3">{visit.page}</td>
                          <td className="p-3 text-muted-foreground">{visit.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {affiliateVisits.length === 0 && (
              <div className="bg-white rounded-xl border border-border p-12 shadow-subtle text-center">
                <p className="text-lg text-muted-foreground">Nenhuma visita registrada ainda</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
