import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { CheckCircle2, Circle, LogOut } from "lucide-react";

interface Affiliate {
  id: string;
  name: string;
  email: string;
  link: string;
  created: string;
  status: "active" | "inactive";
}

export default function AdminAffiliateManager() {
  const [, setLocation] = useLocation();
  const [affiliates, setAffiliates] = useState<Affiliate[]>([
    {
      id: "af1",
      name: "João Silva",
      email: "joao@producer.com",
      link: "joao-silva",
      created: "2024-01-15",
      status: "active"
    }
  ]);
  const [selectedAffiliate, setSelectedAffiliate] = useState<string | null>(null);
  const [enabledPages, setEnabledPages] = useState<string[]>([]);

  const availablePages = [
    { id: "automovel", title: "Seguro Automóvel" },
    { id: "residencial", title: "Seguro Residencial" },
    { id: "vida", title: "Seguro de Vida" },
    { id: "imobiliario", title: "Seguro Imobiliário" },
    { id: "rc-profissional", title: "RC Profissional" },
    { id: "consorcio", title: "Consórcios" },
    { id: "motos_eletricas", title: "Motos Elétricas" },
    { id: "viagem", title: "Seguro Viagem" },
    { id: "condominio", title: "Seguro de Condomínio" },
    { id: "maquinas_equipamentos", title: "Máquinas e Equipamentos" },
    { id: "lavoura", title: "Seguro Lavoura" },
    { id: "rctr_c", title: "RCTR-C - Transporte de Cargas" },
    { id: "rcv", title: "RCV - Transporte de Veículos" },
    { id: "rc_dm", title: "RC-DM - Danos Morais" },
    { id: "frota", title: "Seguro Frota" },
    { id: "aluguel", title: "Seguro Aluguel / Fiança" },
    { id: "caminhao", title: "Seguro Caminhão" },
    { id: "moto", title: "Seguro Moto" }
  ];

  useEffect(() => {
    if (!localStorage.getItem("adminToken")) {
      setLocation("/admin/login");
    }
    const stored = localStorage.getItem("affiliates");
    if (stored) {
      setAffiliates(JSON.parse(stored));
    } else {
      localStorage.setItem("affiliates", JSON.stringify(affiliates));
    }
  }, [setLocation]);

  const handleSelectAffiliate = (affiliateId: string) => {
    setSelectedAffiliate(affiliateId);
    const affiliate = affiliates.find(a => a.id === affiliateId);
    if (affiliate) {
      const saved = localStorage.getItem(`affiliateConfig_${affiliateId}`);
      if (saved) {
        const config = JSON.parse(saved);
        setEnabledPages(config.enabledPages || []);
      } else {
        setEnabledPages(["automovel", "residencial", "vida"]);
      }
    }
  };

  const handleTogglePage = (pageId: string) => {
    setEnabledPages(prev =>
      prev.includes(pageId) ? prev.filter(p => p !== pageId) : [...prev, pageId]
    );
  };

  const handleSave = () => {
    if (selectedAffiliate) {
      const affiliate = affiliates.find(a => a.id === selectedAffiliate);
      if (affiliate) {
        const config = {
          name: affiliate.name,
          title: "Produtor de Seguros",
          description: "Especialista em soluções de proteção",
          primaryColor: "#001f3f",
          accentColor: "#ffd700",
          enabledPages: enabledPages
        };
        localStorage.setItem(`affiliateConfig_${selectedAffiliate}`, JSON.stringify(config));
        alert("Páginas atualizadas com sucesso!");
      }
    }
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="bg-white border-b border-border shadow-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">Ativar Páginas de Afiliados</h1>
          <button
            data-testid="button-logout-pages"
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
          {/* Lista de Afiliados */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-border p-6 shadow-subtle sticky top-24">
              <h2 className="text-xl font-bold text-foreground mb-4">Afiliados</h2>
              <div className="space-y-2">
                {affiliates.map(affiliate => (
                  <button
                    key={affiliate.id}
                    data-testid={`button-select-affiliate-${affiliate.id}`}
                    onClick={() => handleSelectAffiliate(affiliate.id)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      selectedAffiliate === affiliate.id
                        ? "bg-primary text-white"
                        : "bg-muted/30 text-foreground hover:bg-muted/60"
                    }`}
                  >
                    <p className="font-semibold text-sm">{affiliate.name}</p>
                    <p className="text-xs opacity-70 mt-1">{affiliate.email}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Configuração de Páginas */}
          <div className="lg:col-span-3">
            {selectedAffiliate ? (
              <div className="bg-white rounded-xl border border-border p-8 shadow-subtle">
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  {affiliates.find(a => a.id === selectedAffiliate)?.name}
                </h2>
                <p className="text-muted-foreground mb-8">
                  Selecione quais páginas de produtos este afiliado pode usar
                </p>

                <div className="space-y-3 mb-8">
                  {availablePages.map(page => (
                    <button
                      key={page.id}
                      data-testid={`button-toggle-page-${page.id}`}
                      onClick={() => handleTogglePage(page.id)}
                      className="w-full flex items-center gap-4 p-4 rounded-lg border-2 transition-all hover:border-primary"
                      style={{
                        borderColor: enabledPages.includes(page.id) ? "#001f3f" : "#e5e7eb",
                        backgroundColor: enabledPages.includes(page.id) ? "#001f3f08" : "transparent"
                      }}
                    >
                      <div>
                        {enabledPages.includes(page.id) ? (
                          <CheckCircle2 className="w-6 h-6 text-primary" />
                        ) : (
                          <Circle className="w-6 h-6 text-muted-foreground" />
                        )}
                      </div>
                      <span className="font-semibold text-foreground">{page.title}</span>
                    </button>
                  ))}
                </div>

                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 mb-8">
                  <p className="text-sm text-blue-900">
                    <strong>Link do Afiliado:</strong> {window.location.origin}/{affiliates.find(a => a.id === selectedAffiliate)?.link}
                  </p>
                </div>

                <button
                  data-testid="button-save-pages"
                  onClick={handleSave}
                  className="bg-primary text-white px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors font-semibold w-full"
                >
                  Salvar Configuração
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-border p-12 shadow-subtle text-center">
                <p className="text-lg text-muted-foreground">Selecione um afiliado para configurar</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
