import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { LogOut, Users, Eye, Settings } from "lucide-react";

interface Affiliate {
  id: string;
  name: string;
  email: string;
  link: string;
  created: string;
  status: "active" | "inactive";
}

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("afiliados");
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
  const [visits, setVisits] = useState([
    { id: "v1", affiliateLink: "joao-silva", page: "/produtos", date: "2024-12-01 14:30" },
    { id: "v2", affiliateLink: "joao-silva", page: "/contato", date: "2024-12-01 14:35" }
  ]);
  const [smtpConfig, setSmtpConfig] = useState({
    host: "",
    port: "587",
    email: "",
    password: ""
  });

  useEffect(() => {
    if (!localStorage.getItem("adminToken")) {
      setLocation("/admin/login");
    }
  }, [setLocation]);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminEmail");
    setLocation("/admin/login");
  };

  const addAffiliate = () => {
    const newAffiliate: Affiliate = {
      id: "af" + Date.now(),
      name: "Novo Parceiro",
      email: "parceiro@example.com",
      link: "novo-parceiro-" + Date.now(),
      created: new Date().toISOString().split("T")[0],
      status: "active"
    };
    setAffiliates([...affiliates, newAffiliate]);
  };

  const removeAffiliate = (id: string) => {
    setAffiliates(affiliates.filter(a => a.id !== id));
  };

  const saveSMTPConfig = () => {
    localStorage.setItem("smtpConfig", JSON.stringify(smtpConfig));
    alert("Configuração SMTP salva com sucesso!");
  };

  const totalVisits = visits.length;
  const uniqueAffiliates = new Set(visits.map(v => v.affiliateLink)).size;

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-white border-b border-border shadow-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">Painel Admin</h1>
          <button
            data-testid="button-logout"
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100 transition-colors"
          >
            <LogOut size={18} />
            Sair
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl border border-border shadow-subtle">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Parceiros Ativos</p>
                <p className="text-3xl font-bold text-foreground">{affiliates.length}</p>
              </div>
              <Users className="w-12 h-12 text-primary/20" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-border shadow-subtle">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Visitas Registradas</p>
                <p className="text-3xl font-bold text-foreground">{totalVisits}</p>
              </div>
              <Eye className="w-12 h-12 text-accent/20" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-border shadow-subtle">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Links Únicos</p>
                <p className="text-3xl font-bold text-foreground">{uniqueAffiliates}</p>
              </div>
              <Settings className="w-12 h-12 text-primary/20" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-border overflow-x-auto">
          {[
            { id: "afiliados", label: "Gerenciar Afiliados", icon: Users },
            { id: "analytics", label: "Análise de Visitantes", icon: Eye },
            { id: "smtp", label: "Configuração SMTP", icon: Settings },
            { id: "ativar-paginas", label: "Ativar Páginas", icon: Settings }
          ].map(tab => (
            <button
              key={tab.id}
              data-testid={`button-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "text-primary border-primary"
                  : "text-muted-foreground border-transparent hover:text-foreground"
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl border border-border p-6">
          {/* Afiliados Tab */}
          {activeTab === "afiliados" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-foreground">Parceiros Afiliados</h2>
                <button
                  data-testid="button-add-affiliate"
                  onClick={addAffiliate}
                  className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
                >
                  + Novo Parceiro
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left p-3 font-semibold text-foreground">Nome</th>
                      <th className="text-left p-3 font-semibold text-foreground">Email</th>
                      <th className="text-left p-3 font-semibold text-foreground">Link</th>
                      <th className="text-left p-3 font-semibold text-foreground">Status</th>
                      <th className="text-left p-3 font-semibold text-foreground">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {affiliates.map(affiliate => (
                      <tr key={affiliate.id} className="border-b border-border hover:bg-muted/30">
                        <td className="p-3">{affiliate.name}</td>
                        <td className="p-3">{affiliate.email}</td>
                        <td className="p-3">
                          <code className="bg-muted px-2 py-1 rounded text-sm">/{affiliate.link}</code>
                        </td>
                        <td className="p-3">
                          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                            {affiliate.status === "active" ? "Ativo" : "Inativo"}
                          </span>
                        </td>
                        <td className="p-3">
                          <button
                            data-testid={`button-delete-${affiliate.id}`}
                            onClick={() => removeAffiliate(affiliate.id)}
                            className="text-red-600 hover:text-red-700 font-medium text-sm"
                          >
                            Remover
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Analytics Tab */}
          {activeTab === "analytics" && (
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">Rastreamento de Visitantes</h2>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left p-3 font-semibold text-foreground">Link Afiliado</th>
                      <th className="text-left p-3 font-semibold text-foreground">Página Acessada</th>
                      <th className="text-left p-3 font-semibold text-foreground">Data/Hora</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visits.map(visit => (
                      <tr key={visit.id} className="border-b border-border hover:bg-muted/30">
                        <td className="p-3">
                          <code className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-sm">/{visit.affiliateLink}</code>
                        </td>
                        <td className="p-3">{visit.page}</td>
                        <td className="p-3 text-muted-foreground">{visit.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {visits.length === 0 && (
                <p className="text-center text-muted-foreground py-8">Nenhuma visita registrada ainda</p>
              )}
            </div>
          )}

          {/* Ativar Páginas Tab */}
          {activeTab === "ativar-paginas" && (
            <div className="text-center py-12">
              <p className="text-lg text-foreground font-semibold mb-4">Gestão de Páginas por Afiliado</p>
              <a 
                href="/admin/ativar-paginas"
                className="inline-block bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors font-semibold"
              >
                Ir para Ativação de Páginas
              </a>
            </div>
          )}

          {/* SMTP Tab */}
          {activeTab === "smtp" && (
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">Configuração SMTP</h2>
              <p className="text-muted-foreground mb-6">Configure as credenciais para envio de emails automáticos</p>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Host SMTP</label>
                  <input
                    data-testid="input-smtp-host"
                    type="text"
                    value={smtpConfig.host}
                    onChange={(e) => setSmtpConfig({...smtpConfig, host: e.target.value})}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="smtp.gmail.com"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Porta</label>
                    <input
                      data-testid="input-smtp-port"
                      type="text"
                      value={smtpConfig.port}
                      onChange={(e) => setSmtpConfig({...smtpConfig, port: e.target.value})}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="587"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                    <input
                      data-testid="input-smtp-email"
                      type="email"
                      value={smtpConfig.email}
                      onChange={(e) => setSmtpConfig({...smtpConfig, email: e.target.value})}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Senha</label>
                  <input
                    data-testid="input-smtp-password"
                    type="password"
                    value={smtpConfig.password}
                    onChange={(e) => setSmtpConfig({...smtpConfig, password: e.target.value})}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="••••••••"
                  />
                </div>

                <button
                  data-testid="button-save-smtp"
                  onClick={saveSMTPConfig}
                  className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors font-semibold mt-4"
                >
                  Salvar Configuração
                </button>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-900">
                    <strong>Nota:</strong> Esta é uma versão de teste. Em produção, os dados SMTP serão criptografados e armazenados com segurança no servidor.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
