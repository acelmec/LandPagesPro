import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Share2, Copy } from "lucide-react";

interface AffiliateConfig {
  name: string;
  title: string;
  description: string;
  primaryColor: string;
  accentColor: string;
  logo?: string;
}

export default function AffiliateProfile() {
  const [, setLocation] = useLocation();
  const [config, setConfig] = useState<AffiliateConfig>({
    name: "Seu Nome",
    title: "Produtor de Seguros",
    description: "Especialista em soluções de proteção",
    primaryColor: "#001f3f",
    accentColor: "#ffd700"
  });
  const [affiliateLink, setAffiliateLink] = useState("");

  useEffect(() => {
    if (!localStorage.getItem("adminToken")) {
      setLocation("/admin/login");
    }
    // Generate mock affiliate link
    const stored = localStorage.getItem("affiliateLink");
    if (stored) {
      setAffiliateLink(stored);
    } else {
      const newLink = "https://seguros.com/produtor-" + Math.random().toString(36).substr(2, 9);
      localStorage.setItem("affiliateLink", newLink);
      setAffiliateLink(newLink);
    }

    // Load saved config
    const savedConfig = localStorage.getItem("affiliateConfig");
    if (savedConfig) {
      setConfig(JSON.parse(savedConfig));
    }
  }, [setLocation]);

  const handleSave = () => {
    localStorage.setItem("affiliateConfig", JSON.stringify(config));
    alert("Configurações salvas com sucesso!");
  };

  const copyLink = () => {
    navigator.clipboard.writeText(affiliateLink);
    alert("Link copiado para a área de transferência!");
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl border border-border p-8">
          <h1 className="text-3xl font-bold text-foreground mb-8">Personalizar Minha Página de Afiliado</h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Configuration Form */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Nome Completo</label>
                <input
                  data-testid="input-affiliate-name"
                  type="text"
                  value={config.name}
                  onChange={(e) => setConfig({...config, name: e.target.value})}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Título Profissional</label>
                <input
                  data-testid="input-affiliate-title"
                  type="text"
                  value={config.title}
                  onChange={(e) => setConfig({...config, title: e.target.value})}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Descrição Profissional</label>
                <textarea
                  data-testid="textarea-affiliate-description"
                  value={config.description}
                  onChange={(e) => setConfig({...config, description: e.target.value})}
                  rows={4}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Cor Primária</label>
                  <div className="flex items-center gap-2">
                    <input
                      data-testid="input-affiliate-primary-color"
                      type="color"
                      value={config.primaryColor}
                      onChange={(e) => setConfig({...config, primaryColor: e.target.value})}
                      className="w-12 h-10 rounded-lg cursor-pointer"
                    />
                    <input
                      type="text"
                      value={config.primaryColor}
                      onChange={(e) => setConfig({...config, primaryColor: e.target.value})}
                      className="flex-1 px-3 py-2 border border-border rounded-lg text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Cor Destaque</label>
                  <div className="flex items-center gap-2">
                    <input
                      data-testid="input-affiliate-accent-color"
                      type="color"
                      value={config.accentColor}
                      onChange={(e) => setConfig({...config, accentColor: e.target.value})}
                      className="w-12 h-10 rounded-lg cursor-pointer"
                    />
                    <input
                      type="text"
                      value={config.accentColor}
                      onChange={(e) => setConfig({...config, accentColor: e.target.value})}
                      className="flex-1 px-3 py-2 border border-border rounded-lg text-sm"
                    />
                  </div>
                </div>
              </div>

              <button
                data-testid="button-save-config"
                onClick={handleSave}
                className="w-full bg-primary text-white py-2 rounded-lg hover:bg-primary/90 transition-colors font-semibold"
              >
                Salvar Configurações
              </button>
            </div>

            {/* Preview */}
            <div>
              <h2 className="text-xl font-bold text-foreground mb-4">Prévia</h2>
              <div
                className="rounded-xl p-8 text-white shadow-lg"
                style={{ backgroundColor: config.primaryColor }}
              >
                <div className="w-16 h-16 rounded-full bg-white/30 mb-4"></div>
                <h3 className="text-2xl font-bold mb-1">{config.name}</h3>
                <p className="text-white/80 mb-4">{config.title}</p>
                <p className="text-sm text-white/70 mb-6">{config.description}</p>
                <button
                  style={{ backgroundColor: config.accentColor, color: "#000" }}
                  className="px-6 py-2 rounded-lg font-semibold transition-opacity hover:opacity-90"
                >
                  Solicitar Cotação
                </button>
              </div>
            </div>
          </div>

          {/* Link Section */}
          <div className="mt-12 p-6 bg-blue-50 rounded-lg border border-blue-200">
            <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              <Share2 size={20} /> Seu Link de Afiliado
            </h2>
            <div className="flex items-center gap-2 mb-4">
              <input
                type="text"
                value={affiliateLink}
                readOnly
                className="flex-1 px-4 py-2 border border-border rounded-lg bg-white"
              />
              <button
                data-testid="button-copy-link"
                onClick={copyLink}
                className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2"
              >
                <Copy size={18} />
                Copiar
              </button>
            </div>
            <p className="text-sm text-blue-900">
              Compartilhe este link com seus clientes. Cada clique será rastreado no painel de administração.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
