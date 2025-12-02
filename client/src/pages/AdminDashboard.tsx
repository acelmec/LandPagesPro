import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { LogOut, Users, Eye, Settings, TrendingUp, BarChart3, Menu, X, Edit2, Check, Copy, ChevronDown } from "lucide-react";
import AdminAnalytics from "./AdminAnalytics";
import AdminSettings from "./AdminSettings";
import AdminBrokerConfig from "./AdminBrokerConfig";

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
    enabledPages: ["automovel", "residencial", "vida"],
    homeTemplate: "default"
  });

  // Edit partner modal
  const [editingPartnerId, setEditingPartnerId] = useState<string | null>(null);
  const [editingPartner, setEditingPartner] = useState({
    name: "",
    email: "",
    link: "",
    primaryColor: "#001f3f",
    accentColor: "#ffd700",
    title: "Produtor de Seguros",
    description: "",
    enabledPages: ["automovel", "residencial", "vida"]
  });

  // Show links modal
  const [showLinksModal, setShowLinksModal] = useState<string | null>(null);
  const [affiliateConfig, setAffiliateConfig] = useState<any>(null);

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
      const [affiliatesRes, visitsRes] = await Promise.all([
        fetch("/api/affiliates"),
        fetch("/api/visits", {
          headers: { "Authorization": `Bearer ${adminToken}` }
        })
      ]);

      const affiliatesData = await affiliatesRes.json();
      const visitsData = await visitsRes.json();

      setAffiliates(Array.isArray(affiliatesData) ? affiliatesData : []);
      setVisits(Array.isArray(visitsData) ? visitsData : []);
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
          link: newPartner.link
        })
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Erro ao criar parceiro");
      }

      const affiliate = await res.json();

      // Atualizar config do parceiro com enabledPages e homeTemplate
      const configRes = await fetch(`/api/affiliate-config/${affiliate.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          primaryColor: newPartner.primaryColor,
          accentColor: newPartner.accentColor,
          title: newPartner.title,
          description: newPartner.description,
          enabledPages: newPartner.enabledPages,
          homeTemplate: newPartner.homeTemplate
        })
      });

      if (configRes.ok) {
        alert("Parceiro criado com sucesso!");
        setNewPartner({
          name: "",
          email: "",
          link: "",
          primaryColor: "#001f3f",
          accentColor: "#ffd700",
          title: "Produtor de Seguros",
          description: "",
          enabledPages: ["automovel", "residencial", "vida"],
          homeTemplate: "default"
        });
        loadData(token);
      } else {
        const errData = await configRes.json();
        throw new Error(errData.error || "Erro ao salvar configuração");
      }
    } catch (error: any) {
      console.error("Erro ao criar parceiro:", error);
      alert(error.message || "Erro ao salvar parceiro");
    }
  };

  const startEditPartner = (partner: Affiliate) => {
    setEditingPartnerId(partner.id);
    setEditingPartner({
      name: partner.name,
      email: partner.email,
      link: partner.link,
      primaryColor: "#001f3f",
      accentColor: "#ffd700",
      title: "Produtor de Seguros",
      description: "",
      enabledPages: ["automovel", "residencial", "vida"],
      homeTemplate: "default"
    });
  };

  const saveEditPartner = async () => {
    if (!editingPartnerId || !editingPartner.name || !editingPartner.email || !editingPartner.link) {
      alert("Preencha todos os campos obrigatórios");
      return;
    }

    try {
      const res = await fetch(`/api/affiliates/${editingPartnerId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          name: editingPartner.name,
          email: editingPartner.email,
          link: editingPartner.link,
          status: "active"
        })
      });

      if (res.ok) {
        alert("Parceiro atualizado com sucesso!");
        setEditingPartnerId(null);
        loadData(token);
      } else {
        alert("Erro ao atualizar parceiro");
      }
    } catch (error) {
      console.error("Erro ao atualizar parceiro:", error);
      alert("Erro ao atualizar parceiro");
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

  const openLinksModal = async (affiliateLink: string) => {
    setShowLinksModal(affiliateLink);
    try {
      const res = await fetch(`/api/affiliate-config/${affiliateLink}`, {
        headers: { "Authorization": `Bearer ${token}` }
      });
      const data = await res.json();
      setAffiliateConfig(data);
    } catch (error) {
      console.error("Erro ao buscar config:", error);
      setAffiliateConfig({ enabledPages: ["automovel", "residencial", "vida"] });
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Link copiado!");
  };

  const productLabels: Record<string, string> = {
    automovel: "Automóvel",
    residencial: "Residencial",
    vida: "Vida",
    imobiliario: "Imobiliário",
    "rc-profissional": "RC Profissional",
    consorcio: "Consórcio",
    motos_eletricas: "Motos Elétricas",
    viagem: "Viagem",
    condominio: "Condomínio",
    maquinas_equipamentos: "Máquinas e Equipamentos"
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
            { id: "broker", label: "Corretora", icon: Settings },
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
            {activeTab === "broker" && "Configurar Corretora & Banners"}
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
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2">Template de Home Page</label>
                    <select
                      value={newPartner.homeTemplate || "default"}
                      onChange={(e) => setNewPartner({...newPartner, homeTemplate: e.target.value as any})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary mb-4"
                    >
                      <option value="default">Padrão - Todos os Produtos</option>
                      <option value="rural">Produtor Rural</option>
                      <option value="transportes">Transportes</option>
                      <option value="imobiliario">Imobiliário & Condomínios</option>
                      <option value="automocel">Automoção</option>
                    </select>
                  </div>

                  <div className="md:col-span-2 flex flex-wrap gap-3">
                    {["automovel", "residencial", "vida", "imobiliario", "rc-profissional", "consorcio", "motos_eletricas", "viagem", "condominio", "maquinas_equipamentos", "lavoura", "rctr_c", "rcv", "rc_dm", "frota", "aluguel", "caminhao", "moto"].map(page => {
                      const labels: Record<string, string> = {
                        automovel: "Automóvel",
                        residencial: "Residencial",
                        vida: "Vida",
                        imobiliario: "Imobiliário",
                        "rc-profissional": "RC Prof",
                        consorcio: "Consórcio",
                        motos_eletricas: "Motos Elétricas",
                        viagem: "Viagem",
                        condominio: "Condomínio",
                        maquinas_equipamentos: "Máquinas e Equipamentos",
                        lavoura: "Lavoura",
                        rctr_c: "RCTR-C",
                        rcv: "RCV",
                        rc_dm: "RC-DM",
                        frota: "Frota",
                        aluguel: "Aluguel",
                        caminhao: "Caminhão",
                        moto: "Moto"
                      };
                      return (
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
                          <span className="text-gray-700 text-sm">{labels[page]}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
                <button
                  onClick={createPartner}
                  className="mt-4 bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Criar Parceiro
                </button>
              </div>

              {/* Edit Partner Modal */}
              {editingPartnerId && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                  <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-96 overflow-y-auto">
                    <div className="p-6">
                      <h2 className="text-2xl font-bold text-gray-800 mb-6">Editar Parceiro</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <input
                          type="text"
                          placeholder="Nome"
                          value={editingPartner.name}
                          onChange={(e) => setEditingPartner({...editingPartner, name: e.target.value})}
                          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        <input
                          type="email"
                          placeholder="Email"
                          value={editingPartner.email}
                          onChange={(e) => setEditingPartner({...editingPartner, email: e.target.value})}
                          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        <input
                          type="text"
                          placeholder="Link (slug)"
                          value={editingPartner.link}
                          onChange={(e) => setEditingPartner({...editingPartner, link: e.target.value})}
                          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        <input
                          type="text"
                          placeholder="Título"
                          value={editingPartner.title}
                          onChange={(e) => setEditingPartner({...editingPartner, title: e.target.value})}
                          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        <div>
                          <label className="block text-sm font-medium mb-1">Cor Primária</label>
                          <input
                            type="color"
                            value={editingPartner.primaryColor}
                            onChange={(e) => setEditingPartner({...editingPartner, primaryColor: e.target.value})}
                            className="w-full h-10 rounded-lg cursor-pointer border border-gray-300"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Cor Acentuada</label>
                          <input
                            type="color"
                            value={editingPartner.accentColor}
                            onChange={(e) => setEditingPartner({...editingPartner, accentColor: e.target.value})}
                            className="w-full h-10 rounded-lg cursor-pointer border border-gray-300"
                          />
                        </div>
                      </div>

                      <div className="mb-6">
                        <label className="block text-sm font-medium mb-2">Páginas Habilitadas</label>
                        <div className="flex flex-wrap gap-3">
                          {["automovel", "residencial", "vida", "imobiliario", "rc-profissional", "consorcio", "motos_eletricas", "viagem", "condominio", "maquinas_equipamentos"].map(page => {
                            const labels: Record<string, string> = {
                              automovel: "Automóvel",
                              residencial: "Residencial",
                              vida: "Vida",
                              imobiliario: "Imobiliário",
                              "rc-profissional": "RC Prof",
                              consorcio: "Consórcio",
                              motos_eletricas: "Motos Elétricas",
                              viagem: "Viagem",
                              condominio: "Condomínio",
                              maquinas_equipamentos: "Máquinas e Equipamentos"
                            };
                            return (
                              <label key={page} className="flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  checked={editingPartner.enabledPages.includes(page)}
                                  onChange={(e) => {
                                    if (e.target.checked) {
                                      setEditingPartner({...editingPartner, enabledPages: [...editingPartner.enabledPages, page]});
                                    } else {
                                      setEditingPartner({...editingPartner, enabledPages: editingPartner.enabledPages.filter(p => p !== page)});
                                    }
                                  }}
                                  className="w-4 h-4"
                                />
                                <span className="text-gray-700 text-sm">{labels[page]}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex gap-3 justify-end">
                        <button
                          onClick={() => setEditingPartnerId(null)}
                          className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          Cancelar
                        </button>
                        <button
                          onClick={saveEditPartner}
                          className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2"
                        >
                          <Check size={18} /> Salvar Alterações
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Links Modal */}
              {showLinksModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                  <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-96 overflow-y-auto">
                    <div className="p-6">
                      <h2 className="text-2xl font-bold text-gray-800 mb-6">Links de Afiliado - {showLinksModal}</h2>
                      
                      <div className="space-y-4 mb-6">
                        <div className="border border-gray-300 rounded-lg p-4">
                          <h3 className="font-semibold text-gray-700 mb-2">Página Inicial (Perfil)</h3>
                          <div className="flex items-center justify-between bg-gray-50 p-3 rounded">
                            <code className="text-sm">{window.location.origin}/{showLinksModal}</code>
                            <button 
                              onClick={() => copyToClipboard(`${window.location.origin}/${showLinksModal}`)}
                              className="text-blue-600 hover:text-blue-700 flex items-center gap-1"
                            >
                              <Copy size={16} /> Copiar
                            </button>
                          </div>
                        </div>

                        <div className="border border-gray-300 rounded-lg p-4">
                          <h3 className="font-semibold text-gray-700 mb-3">Links de Produtos</h3>
                          <div className="space-y-2">
                            {affiliateConfig?.enabledPages && affiliateConfig.enabledPages.length > 0 ? (
                              affiliateConfig.enabledPages.map((page: string) => (
                                <div key={page} className="flex items-center justify-between bg-gray-50 p-3 rounded">
                                  <div>
                                    <p className="text-sm font-medium text-gray-700">{productLabels[page]}</p>
                                    <code className="text-xs text-gray-600">{window.location.origin}/{showLinksModal}/produtos/{page}</code>
                                  </div>
                                  <button 
                                    onClick={() => copyToClipboard(`${window.location.origin}/${showLinksModal}/produtos/${page}`)}
                                    className="text-blue-600 hover:text-blue-700 flex items-center gap-1 flex-shrink-0"
                                  >
                                    <Copy size={16} /> Copiar
                                  </button>
                                </div>
                              ))
                            ) : (
                              <p className="text-gray-500 text-sm">Nenhum produto habilitado</p>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <button
                          onClick={() => setShowLinksModal(null)}
                          className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                        >
                          Fechar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Partners List */}
              <div className="bg-white p-6 rounded-lg shadow overflow-x-auto">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Parceiros Cadastrados</h2>
                <table className="w-full">
                  <thead className="border-b border-gray-200">
                    <tr>
                      <th className="text-left p-3 text-gray-700">Nome</th>
                      <th className="text-left p-3 text-gray-700">Email</th>
                      <th className="text-left p-3 text-gray-700">Link Página</th>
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
                        <td className="p-3 flex gap-2">
                          <button onClick={() => openLinksModal(aff.link)} className="text-green-600 hover:text-green-700 flex items-center gap-1">
                            <ChevronDown size={16} /> Links
                          </button>
                          <button onClick={() => startEditPartner(aff)} className="text-blue-600 hover:text-blue-700 flex items-center gap-1">
                            <Edit2 size={16} /> Editar
                          </button>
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

          {/* Broker Tab */}
          {activeTab === "broker" && (
            <AdminBrokerConfig token={token} />
          )}

          {/* Settings Tab */}
          {activeTab === "settings" && (
            <AdminSettings token={token} />
          )}
        </div>
      </div>
    </div>
  );
}
