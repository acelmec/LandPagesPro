import { useEffect, useState } from "react";

export default function AdminSettings({ token }: { token: string }) {
  const [activeSettingTab, setActiveSettingTab] = useState("smtp");
  const [smtpTestResult, setSmtpTestResult] = useState("");
  const [whatsappTestResult, setWhatsappTestResult] = useState("");
  const [iaTestResult, setIaTestResult] = useState("");

  const [smtpConfig, setSmtpConfig] = useState({ host: "", port: 587, user: "", password: "", fromEmail: "" });
  const [whatsappConfig, setWhatsappConfig] = useState({ apiUrl: "", apiKey: "", instanceName: "" });
  const [iaConfig, setIaConfig] = useState({ provider: "openai", apiKey: "", model: "" });

  useEffect(() => {
    loadConfigs();
  }, []);

  const loadConfigs = async () => {
    try {
      const [smtpRes, whatsappRes, iaRes] = await Promise.all([
        fetch("/api/smtp-config", { headers: { "Authorization": `Bearer ${token}` } }),
        fetch("/api/whatsapp-config", { headers: { "Authorization": `Bearer ${token}` } }),
        fetch("/api/ia-config", { headers: { "Authorization": `Bearer ${token}` } })
      ]);

      const smtpData = await smtpRes.json();
      const whatsappData = await whatsappRes.json();
      const iaData = await iaRes.json();

      if (smtpData && smtpData.host) setSmtpConfig(smtpData);
      if (whatsappData && whatsappData.apiUrl) setWhatsappConfig(whatsappData);
      if (iaData && iaData.provider) setIaConfig(iaData);
    } catch (error) {
      console.error("Failed to load configs:", error);
    }
  };

  const saveSmtp = async () => {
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
  };

  const testSmtp = async () => {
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
  };

  const saveWhatsapp = async () => {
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
  };

  const testWhatsapp = async () => {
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
  };

  const saveIa = async () => {
    try {
      const res = await fetch("/api/ia-config", {
        method: "PATCH",
        headers: { "Authorization": `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify(iaConfig)
      });
      if (res.ok) setIaTestResult("✅ Configuração salva!");
    } catch (e) {
      setIaTestResult("❌ Erro ao salvar");
    }
  };

  const testIa = async () => {
    try {
      const res = await fetch("/api/test-ia", {
        method: "POST",
        headers: { "Authorization": `Bearer ${token}` }
      });
      const data = await res.json();
      setIaTestResult(data.message || data.error);
    } catch (e) {
      setIaTestResult("❌ Erro ao testar");
    }
  };

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveSettingTab("smtp")}
            className={`flex-1 px-4 py-3 font-medium text-center transition-colors ${
              activeSettingTab === "smtp" ? "text-primary border-b-2 border-primary" : "text-gray-600"
            }`}
          >
            SMTP
          </button>
          <button
            onClick={() => setActiveSettingTab("whatsapp")}
            className={`flex-1 px-4 py-3 font-medium text-center transition-colors ${
              activeSettingTab === "whatsapp" ? "text-primary border-b-2 border-primary" : "text-gray-600"
            }`}
          >
            WhatsApp Evolution
          </button>
          <button
            onClick={() => setActiveSettingTab("ia")}
            className={`flex-1 px-4 py-3 font-medium text-center transition-colors ${
              activeSettingTab === "ia" ? "text-primary border-b-2 border-primary" : "text-gray-600"
            }`}
          >
            Integração IA
          </button>
        </div>

        {/* SMTP Tab */}
        {activeSettingTab === "smtp" && (
          <div className="p-6">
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
              <button onClick={saveSmtp} className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90">Salvar</button>
              <button onClick={testSmtp} className="bg-accent text-gray-900 px-4 py-2 rounded-lg hover:bg-accent/90">Testar Email</button>
            </div>
            {smtpTestResult && <p className="mt-3 text-sm text-gray-700">{smtpTestResult}</p>}
          </div>
        )}

        {/* WhatsApp Tab */}
        {activeSettingTab === "whatsapp" && (
          <div className="p-6">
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
              <button onClick={saveWhatsapp} className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90">Salvar</button>
              <button onClick={testWhatsapp} className="bg-accent text-gray-900 px-4 py-2 rounded-lg hover:bg-accent/90">Testar Conexão</button>
            </div>
            {whatsappTestResult && <p className="mt-3 text-sm text-gray-700">{whatsappTestResult}</p>}
          </div>
        )}

        {/* IA Tab */}
        {activeSettingTab === "ia" && (
          <div className="p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Integração com IA</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <select
                value={iaConfig.provider}
                onChange={(e) => setIaConfig({...iaConfig, provider: e.target.value})}
                className="px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="openai">OpenAI (GPT)</option>
                <option value="gemini">Google Gemini</option>
                <option value="openrouter">OpenRouter</option>
                <option value="grok">Grok (X AI)</option>
              </select>
              <input
                type="password"
                placeholder="API Key"
                value={iaConfig.apiKey}
                onChange={(e) => setIaConfig({...iaConfig, apiKey: e.target.value})}
                className="px-3 py-2 border border-gray-300 rounded-lg"
              />
              <input
                type="text"
                placeholder="Modelo (ex: gpt-4, gemini-pro)"
                value={iaConfig.model}
                onChange={(e) => setIaConfig({...iaConfig, model: e.target.value})}
                className="px-3 py-2 border border-gray-300 rounded-lg md:col-span-2"
              />
            </div>
            <div className="flex gap-2">
              <button onClick={saveIa} className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90">Salvar</button>
              <button onClick={testIa} className="bg-accent text-gray-900 px-4 py-2 rounded-lg hover:bg-accent/90">Testar Conexão</button>
            </div>
            {iaTestResult && <p className="mt-3 text-sm text-gray-700">{iaTestResult}</p>}
          </div>
        )}
      </div>
    </div>
  );
}
