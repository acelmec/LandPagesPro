import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { LogOut, Users, Eye, Settings, TrendingUp, BarChart3, Menu, X } from "lucide-react";
import AdminAnalytics from "./AdminAnalytics";

interface Affiliate {
  id: string;
  name: string;
  email: string;
  link: string;
  status: "active" | "inactive";
  createdAt?: string;
}

interface Visit {
  id: string;
  affiliateLink: string;
  page: string;
  createdAt: string;
  userAgent?: string;
}

interface FilterState {
  startDate: string;
  endDate: string;
  selectedAffiliate: string;
  selectedPage: string;
}

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [token, setToken] = useState("");
  
  // Data states
  const [affiliates, setAffiliates] = useState<Affiliate[]>([]);
  const [visits, setVisits] = useState<Visit[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filter states
  const [filters, setFilters] = useState<FilterState>({
    startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    endDate: new Date().toISOString().split("T")[0],
    selectedAffiliate: "",
    selectedPage: ""
  });

  // New partner form
  const [newPartner, setNewPartner] = useState({
    name: "",
    email: "",
    link: "",
    primaryColor: "#001f3f",
    accentColor: "#ffd700",
    title: "Produtor de Seguros",
    description: "",
    enabledPages: ["automovel", "residencial", "vida"]
  });

  // Edit partner pages modal
  const [editingPartnerId, setEditingPartnerId] = useState<string | null>(null);
  const [editingPages, setEditingPages] = useState<string[]>([]);

  // Settings states
  const [smtpConfig, setSmtpConfig] = useState({ host: "", port: 587, user: "", password: "", fromEmail: "" });
  const [whatsappConfig, setWhatsappConfig] = useState({ apiUrl: "", apiKey: "", instanceName: "" });
  const [smtpTestResult, setSmtpTestResult] = useState("");
  const [whatsappTestResult, setWhatsappTestResult] = useState("");

  useEffect(() => {
    const adminToken = localStorage.getItem("adminToken");
    if (!adminToken) {
      setLocation("/admin/login");
      return;
    }
    setToken(adminToken);
    loadData(adminToken);
  }, [setLocation]);

  const loadData = async (adminToken: string) => {
    try {
      const [affiliatesRes, visitsRes, smtpRes, whatsappRes] = await Promise.all([
        fetch("/api/affiliates"),
        fetch("/api/visits", {
          headers: { "Authorization": `Bearer ${adminToken}` }
        }),
        fetch("/api/smtp-config", {
          headers: { "Authorization": `Bearer ${adminToken}` }
        }),
        fetch("/api/whatsapp-config", {
          headers: { "Authorization": `Bearer ${adminToken}` }
        })
      ]);

      const affiliatesData = await affiliatesRes.json();
      const visitsData = await visitsRes.json();
      const smtpData = await smtpRes.json();
      const whatsappData = await whatsappRes.json();

      setAffiliates(Array.isArray(affiliatesData) ? affiliatesData : []);
      setVisits(Array.isArray(visitsData) ? visitsData : []);
      if (smtpData && smtpData.host) setSmtpConfig(smtpData);
      if (whatsappData && whatsappData.apiUrl) setWhatsappConfig(whatsappData);
    } catch (error) {
      console.error("Failed to load data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminEmail");
    setLocation("/admin/login");
  };

  const createPartner = async () => {
    if (!newPartner.name || !newPartner.email || !newPartner.link) {
      alert("Preencha todos os campos obrigatórios");
      return;
    }

    try {
      const res = await fetch("/api/affiliates", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          name: newPartner.name,
          email: newPartner.email,
          link: newPartner.link,
          status: "active"
        })
      });

      if (res.ok) {
        alert("Parceiro criado com sucesso!");
        setNewPartner({
          name: "",
          email: "",
          link: "",
          primaryColor: "#001f3f",
          accentColor: "#ffd700",
          title: "Produtor de Seguros",
          description: "",
          enabledPages: ["automovel", "residencial", "vida"]
        });
        loadData(token);
      }
    } catch (error) {
      console.error("Erro ao criar parceiro:", error);
    }
  };

  const deletePartner = async (id: string) => {
    if (!confirm("Tem certeza que deseja deletar este parceiro?")) return;
    
    try {
      const res = await fetch(`/api/affiliates/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        loadData(token);
      }
    } catch (error) {
      console.error("Erro ao deletar parceiro:", error);
    }
  };

  // Calcular métricas
  const totalVisits = visits.length;
  const uniquePages = new Set(visits.map(v => v.page)).size;
  const activeAffiliates = affiliates.filter(a => a.status === "active").length;

  // Agrupar visitas por página
  const visitsByPage = visits.reduce((acc, visit) => {
    acc[visit.page] = (acc[visit.page] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topPages = Object.entries(visitsByPage)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  // Filtrar visitas
  const filteredVisits = visits.filter(visit => {
    const visitDate = visit.createdAt?.split("T")[0] || "";
    const dateMatch = visitDate >= filters.startDate && visitDate <= filters.endDate;
    const affiliateMatch = !filters.selectedAffiliate || visit.affiliateLink === filters.selectedAffiliate;
    const pageMatch = !filters.selectedPage || visit.page === filters.selectedPage;
    return dateMatch && affiliateMatch && pageMatch;
  });

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Carregando...</div>;
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? "w-64" : "w-20"} bg-primary text-white transition-all duration-300 flex flex-col`}>
        <div className="p-4 flex items-center justify-between border-b border-white/20">
          {sidebarOpen && <h2 className="text-lg font-bold">Admin Panel</h2>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1 hover:bg-white/20 rounded">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {[
            { id: "dashboard", label: "Dashboard", icon: TrendingUp },
            { id: "partners", label: "Parceiros", icon: Users },
            { id: "analytics", label: "Visitantes", icon: BarChart3 },
            { id: "settings", label: "Configurações", icon: Settings }
          ].map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  activeTab === item.id ? "bg-white/20" : "hover:bg-white/10"
                }`}
              >
                <Icon size={20} />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        <button
          onClick={handleLogout}
          className="m-4 flex items-center gap-2 bg-red-500 hover:bg-red-600 px-3 py-2 rounded-lg transition-colors"
        >
          <LogOut size={20} />
          {sidebarOpen && <span>Sair</span>}
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 shadow">
          <h1 className="text-2xl font-bold text-gray-800">
            {activeTab === "dashboard" && "Dashboard"}
            {activeTab === "partners" && "Gerenciar Parceiros"}
            {activeTab === "analytics" && "Análise de Visitantes"}
            {activeTab === "settings" && "Configurações"}
          </h1>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-6">
          {/* Dashboard Tab */}
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              {/* Metrics Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Parceiros Ativos</p>
                      <p className="text-4xl font-bold text-primary">{activeAffiliates}</p>
                    </div>
                    <Users size={40} className="text-primary/20" />
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Total de Visitas</p>
                      <p className="text-4xl font-bold text-accent">{totalVisits}</p>
                    </div>
                    <Eye size={40} className="text-accent/20" />
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Páginas Únicas</p>
                      <p className="text-4xl font-bold text-purple-600">{uniquePages}</p>
                    </div>
                    <TrendingUp size={40} className="text-purple-600/20" />
                  </div>
                </div>
              </div>

              {/* Top Pages */}
              <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Páginas Mais Visitadas</h2>
                <div className="space-y-2">
                  {topPages.length > 0 ? (
                    topPages.map(([page, count]) => (
                      <div key={page} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                        <span className="text-gray-700">{page}</span>
                        <span className="bg-primary text-white px-3 py-1 rounded-full text-sm">{count} visitas</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500">Nenhuma visita registrada</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Partners Tab */}
          {activeTab === "partners" && (
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Novo Parceiro</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Nome"
                    value={newPartner.name}
                    onChange={(e) => setNewPartner({...newPartner, name: e.target.value})}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={newPartner.email}
                    onChange={(e) => setNewPartner({...newPartner, email: e.target.value})}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <input
                    type="text"
                    placeholder="Link (slug)"
                    value={newPartner.link}
                    onChange={(e) => setNewPartner({...newPartner, link: e.target.value})}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <input
                    type="text"
                    placeholder="Título"
                    value={newPartner.title}
                    onChange={(e) => setNewPartner({...newPartner, title: e.target.value})}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <input
                    type="color"
                    placeholder="Cor Primária"
                    value={newPartner.primaryColor}
                    onChange={(e) => setNewPartner({...newPartner, primaryColor: e.target.value})}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <input
                    type="color"
                    placeholder="Cor Acentuada"
                    value={newPartner.accentColor}
                    onChange={(e) => setNewPartner({...newPartner, accentColor: e.target.value})}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <textarea
                    placeholder="Descrição"
                    value={newPartner.description}
                    onChange={(e) => setNewPartner({...newPartner, description: e.target.value})}
                    className="md:col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <div className="md:col-span-2 flex flex-wrap gap-3">
                    {["automovel", "residencial", "vida", "imobiliario", "rcprofissional", "consorcio"].map(page => (
                      <label key={page} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={newPartner.enabledPages.includes(page)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setNewPartner({...newPartner, enabledPages: [...newPartner.enabledPages, page]});
                            } else {
                              setNewPartner({...newPartner, enabledPages: newPartner.enabledPages.filter(p => p !== page)});
                            }
                          }}
                          className="w-4 h-4"
                        />
                        <span className="text-gray-700 text-sm capitalize">{page.replace("rcprofissional", "RC Prof").replace("consorcio", "Consórcio")}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <button
                  onClick={createPartner}
                  className="mt-4 bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Criar Parceiro
                </button>
              </div>

              {/* Partners List */}
              <div className="bg-white p-6 rounded-lg shadow overflow-x-auto">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Parceiros Cadastrados</h2>
                <table className="w-full">
                  <thead className="border-b border-gray-200">
                    <tr>
                      <th className="text-left p-3 text-gray-700">Nome</th>
                      <th className="text-left p-3 text-gray-700">Email</th>
                      <th className="text-left p-3 text-gray-700">Link</th>
                      <th className="text-left p-3 text-gray-700">Status</th>
                      <th className="text-left p-3 text-gray-700">Ação</th>
                    </tr>
                  </thead>
                  <tbody>
                    {affiliates.map(aff => (
                      <tr key={aff.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="p-3">{aff.name}</td>
                        <td className="p-3">{aff.email}</td>
                        <td className="p-3"><code className="bg-gray-100 px-2 py-1 rounded">/{aff.link}</code></td>
                        <td className="p-3"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm">Ativo</span></td>
                        <td className="p-3">
                          <button onClick={() => deletePartner(aff.id)} className="text-red-600 hover:text-red-700">Deletar</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Analytics Tab - Novo painel gráfico */}
          {activeTab === "analytics" && (
            <AdminAnalytics token={token} visits={visits} affiliates={affiliates} />
          )}

          {/* Settings Tab */}
          {activeTab === "settings" && (
            <div className="space-y-6">
              {/* SMTP Config */}
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Configuração SMTP</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    placeholder="Host (ex: smtp.gmail.com)"
                    value={smtpConfig.host}
                    onChange={(e) => setSmtpConfig({...smtpConfig, host: e.target.value})}
                    className="px-3 py-2 border border-gray-300 rounded-lg"
                  />
                  <input
                    type="number"
                    placeholder="Porta (ex: 587)"
                    value={smtpConfig.port}
                    onChange={(e) => setSmtpConfig({...smtpConfig, port: parseInt(e.target.value)})}
                    className="px-3 py-2 border border-gray-300 rounded-lg"
                  />
                  <input
                    type="email"
                    placeholder="Usuário (email)"
                    value={smtpConfig.user}
                    onChange={(e) => setSmtpConfig({...smtpConfig, user: e.target.value})}
                    className="px-3 py-2 border border-gray-300 rounded-lg"
                  />
                  <input
                    type="password"
                    placeholder="Senha"
                    value={smtpConfig.password}
                    onChange={(e) => setSmtpConfig({...smtpConfig, password: e.target.value})}
                    className="px-3 py-2 border border-gray-300 rounded-lg"
                  />
                  <input
                    type="email"
                    placeholder="Email de Origem"
                    value={smtpConfig.fromEmail}
                    onChange={(e) => setSmtpConfig({...smtpConfig, fromEmail: e.target.value})}
                    className="px-3 py-2 border border-gray-300 rounded-lg md:col-span-2"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={async () => {
                      try {
                        const res = await fetch("/api/smtp-config", {
                          method: "PATCH",
                          headers: { "Authorization": `Bearer ${token}`, "Content-Type": "application/json" },
                          body: JSON.stringify(smtpConfig)
                        });
                        if (res.ok) setSmtpTestResult("✅ Configuração salva!");
                      } catch (e) {
                        setSmtpTestResult("❌ Erro ao salvar");
                      }
                    }}
                    className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90"
                  >
                    Salvar
                  </button>
                  <button
                    onClick={async () => {
                      try {
                        const res = await fetch("/api/test-smtp", {
                          method: "POST",
                          headers: { "Authorization": `Bearer ${token}` }
                        });
                        const data = await res.json();
                        setSmtpTestResult(data.message || data.error);
                      } catch (e) {
                        setSmtpTestResult("❌ Erro ao testar");
                      }
                    }}
                    className="bg-accent text-gray-900 px-4 py-2 rounded-lg hover:bg-accent/90"
                  >
                    Testar Email
                  </button>
                </div>
                {smtpTestResult && <p className="mt-3 text-sm text-gray-700">{smtpTestResult}</p>}
              </div>

              {/* WhatsApp Evolution Config */}
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-lg font-bold text-gray-800 mb-4">WhatsApp Evolution API</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    placeholder="API URL (ex: https://api.evolution.com)"
                    value={whatsappConfig.apiUrl}
                    onChange={(e) => setWhatsappConfig({...whatsappConfig, apiUrl: e.target.value})}
                    className="px-3 py-2 border border-gray-300 rounded-lg md:col-span-2"
                  />
                  <input
                    type="password"
                    placeholder="API Key"
                    value={whatsappConfig.apiKey}
                    onChange={(e) => setWhatsappConfig({...whatsappConfig, apiKey: e.target.value})}
                    className="px-3 py-2 border border-gray-300 rounded-lg md:col-span-2"
                  />
                  <input
                    type="text"
                    placeholder="Nome da Instância"
                    value={whatsappConfig.instanceName}
                    onChange={(e) => setWhatsappConfig({...whatsappConfig, instanceName: e.target.value})}
                    className="px-3 py-2 border border-gray-300 rounded-lg md:col-span-2"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={async () => {
                      try {
                        const res = await fetch("/api/whatsapp-config", {
                          method: "PATCH",
                          headers: { "Authorization": `Bearer ${token}`, "Content-Type": "application/json" },
                          body: JSON.stringify(whatsappConfig)
                        });
                        if (res.ok) setWhatsappTestResult("✅ Configuração salva!");
                      } catch (e) {
                        setWhatsappTestResult("❌ Erro ao salvar");
                      }
                    }}
                    className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90"
                  >
                    Salvar
                  </button>
                  <button
                    onClick={async () => {
                      try {
                        const res = await fetch("/api/test-whatsapp", {
                          method: "POST",
                          headers: { "Authorization": `Bearer ${token}` }
                        });
                        const data = await res.json();
                        setWhatsappTestResult(data.message || data.error);
                      } catch (e) {
                        setWhatsappTestResult("❌ Erro ao testar");
                      }
                    }}
                    className="bg-accent text-gray-900 px-4 py-2 rounded-lg hover:bg-accent/90"
                  >
                    Testar Conexão
                  </button>
                </div>
                {whatsappTestResult && <p className="mt-3 text-sm text-gray-700">{whatsappTestResult}</p>}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
