import { useEffect, useState } from "react";
import { Upload } from "lucide-react";

export default function AdminBrokerConfig({ token }: { token: string }) {
  const [brokerConfig, setBrokerConfig] = useState({ logoUrl: "", name: "", address: "", phone: "", email: "" });
  const [banners, setBanners] = useState<any[]>([]);
  const [saveResult, setSaveResult] = useState("");
  const [bannerForm, setBannerForm] = useState({ imageUrl: "", title: "", subtitle: "", buttonText: "", buttonUrl: "", transitionTime: 5000 });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [brokerRes, bannersRes] = await Promise.all([
        fetch("/api/broker-config"),
        fetch("/api/banners")
      ]);
      const brokerData = await brokerRes.json();
      const bannersData = await bannersRes.json();
      if (brokerData && brokerData.name) setBrokerConfig(brokerData);
      if (Array.isArray(bannersData)) setBanners(bannersData);
    } catch (error) {
      console.error("Failed to load:", error);
    }
  };

  const saveBrokerConfig = async () => {
    try {
      const res = await fetch("/api/broker-config", {
        method: "PATCH",
        headers: { "Authorization": `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify(brokerConfig)
      });
      if (res.ok) setSaveResult("✅ Dados da corretora salvos!");
    } catch (e) {
      setSaveResult("❌ Erro ao salvar");
    }
  };

  const addBanner = async () => {
    if (!bannerForm.imageUrl || !bannerForm.title) {
      setSaveResult("❌ Preencha título e imagem");
      return;
    }
    try {
      const res = await fetch("/api/banners", {
        method: "POST",
        headers: { "Authorization": `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ ...bannerForm, order: banners.length })
      });
      if (res.ok) {
        setSaveResult("✅ Banner adicionado!");
        setBannerForm({ imageUrl: "", title: "", subtitle: "", buttonText: "", buttonUrl: "", transitionTime: 5000 });
        loadData();
      }
    } catch (e) {
      setSaveResult("❌ Erro ao adicionar banner");
    }
  };

  const deleteBanner = async (id: string) => {
    try {
      const res = await fetch(`/api/banners/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        setSaveResult("✅ Banner removido!");
        loadData();
      }
    } catch (e) {
      setSaveResult("❌ Erro ao remover");
    }
  };

  return (
    <div className="space-y-6">
      {/* Broker Config */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Dados da Corretora</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <input type="text" placeholder="Logo URL" value={brokerConfig.logoUrl} onChange={(e) => setBrokerConfig({...brokerConfig, logoUrl: e.target.value})} className="px-3 py-2 border border-gray-300 rounded-lg md:col-span-2" />
          <input type="text" placeholder="Nome da Corretora" value={brokerConfig.name} onChange={(e) => setBrokerConfig({...brokerConfig, name: e.target.value})} className="px-3 py-2 border border-gray-300 rounded-lg" />
          <input type="email" placeholder="Email" value={brokerConfig.email} onChange={(e) => setBrokerConfig({...brokerConfig, email: e.target.value})} className="px-3 py-2 border border-gray-300 rounded-lg" />
          <input type="tel" placeholder="Telefone" value={brokerConfig.phone} onChange={(e) => setBrokerConfig({...brokerConfig, phone: e.target.value})} className="px-3 py-2 border border-gray-300 rounded-lg" />
          <textarea placeholder="Endereço" value={brokerConfig.address} onChange={(e) => setBrokerConfig({...brokerConfig, address: e.target.value})} className="px-3 py-2 border border-gray-300 rounded-lg md:col-span-2" rows={3} />
        </div>
        <button onClick={saveBrokerConfig} className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90">Salvar Dados</button>
        {saveResult && <p className="mt-3 text-sm">{saveResult}</p>}
      </div>

      {/* Banners */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Banners (até 3)</h3>
        {banners.length < 3 && (
          <div className="border-2 border-dashed border-gray-300 p-4 rounded-lg mb-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input type="text" placeholder="URL da Imagem" value={bannerForm.imageUrl} onChange={(e) => setBannerForm({...bannerForm, imageUrl: e.target.value})} className="px-3 py-2 border border-gray-300 rounded-lg md:col-span-2" />
              <input type="text" placeholder="Título" value={bannerForm.title} onChange={(e) => setBannerForm({...bannerForm, title: e.target.value})} className="px-3 py-2 border border-gray-300 rounded-lg" />
              <input type="text" placeholder="Subtítulo" value={bannerForm.subtitle} onChange={(e) => setBannerForm({...bannerForm, subtitle: e.target.value})} className="px-3 py-2 border border-gray-300 rounded-lg" />
              <input type="text" placeholder="Texto do Botão" value={bannerForm.buttonText} onChange={(e) => setBannerForm({...bannerForm, buttonText: e.target.value})} className="px-3 py-2 border border-gray-300 rounded-lg" />
              <input type="text" placeholder="URL do Botão" value={bannerForm.buttonUrl} onChange={(e) => setBannerForm({...bannerForm, buttonUrl: e.target.value})} className="px-3 py-2 border border-gray-300 rounded-lg" />
              <input type="number" placeholder="Tempo Transição (ms)" value={bannerForm.transitionTime} onChange={(e) => setBannerForm({...bannerForm, transitionTime: parseInt(e.target.value)})} className="px-3 py-2 border border-gray-300 rounded-lg" />
            </div>
            <button onClick={addBanner} className="bg-accent text-gray-900 px-4 py-2 rounded-lg hover:bg-accent/90">+ Adicionar Banner</button>
          </div>
        )}

        {/* Banner List */}
        <div className="space-y-3">
          {banners.map((banner, idx) => (
            <div key={banner.id} className="border border-gray-200 p-4 rounded-lg flex justify-between items-start">
              <div className="flex-1">
                <p className="font-bold text-gray-800">Banner {idx + 1}</p>
                <p className="text-sm text-gray-600">{banner.title}</p>
                <p className="text-xs text-gray-500">{banner.buttonText} → {banner.buttonUrl}</p>
              </div>
              <button onClick={() => deleteBanner(banner.id)} className="text-red-600 hover:text-red-700 text-sm font-bold">Remover</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
