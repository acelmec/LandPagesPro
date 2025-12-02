import { useEffect, useState } from "react";
import { Edit2, Save, X } from "lucide-react";

export default function AdminBrokerConfig({ token }: { token: string }) {
  const [brokerConfig, setBrokerConfig] = useState({ logoUrl: "", name: "", address: "", phone: "", email: "" });
  const [banners, setBanners] = useState<any[]>([]);
  const [saveResult, setSaveResult] = useState("");
  const [bannerForm, setBannerForm] = useState({ imageUrl: "", title: "", subtitle: "", buttonText: "", buttonUrl: "", transitionTime: 5000 });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingBanner, setEditingBanner] = useState<any>(null);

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

  const startEditBanner = (banner: any) => {
    setEditingId(banner.id);
    setEditingBanner({ ...banner });
  };

  const saveBannerEdit = async (id: string) => {
    try {
      const res = await fetch(`/api/banners/${id}`, {
        method: "PATCH",
        headers: { "Authorization": `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify(editingBanner)
      });
      if (res.ok) {
        setSaveResult("✅ Banner atualizado!");
        setEditingId(null);
        setEditingBanner(null);
        loadData();
      }
    } catch (e) {
      setSaveResult("❌ Erro ao atualizar banner");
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

  const handleImageUpload = (e: any, setterFn: any, data: any) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        setterFn({...data, imageUrl: base64});
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      {/* Broker Config */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Dados da Corretora</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-2">Logo (Upload)</label>
            <input 
              type="file" 
              accept="image/*"
              onChange={(e) => handleImageUpload(e, setBrokerConfig, brokerConfig)}
              className="px-3 py-2 border border-gray-300 rounded-lg w-full"
            />
            {brokerConfig.logoUrl && <img src={brokerConfig.logoUrl} alt="Logo" className="mt-2 h-16 object-contain" />}
          </div>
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
        
        {/* Add New Banner (apenas se < 3) */}
        {banners.length < 3 && (
          <div className="border-2 border-dashed border-gray-300 p-4 rounded-lg mb-6">
            <h4 className="font-bold text-gray-700 mb-3">Adicionar Novo Banner</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Imagem do Banner (Upload)</label>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, setBannerForm, bannerForm)}
                  className="px-3 py-2 border border-gray-300 rounded-lg w-full"
                />
                {bannerForm.imageUrl && <img src={bannerForm.imageUrl} alt="Preview" className="mt-2 h-24 object-contain" />}
              </div>
              <input type="text" placeholder="Título" value={bannerForm.title} onChange={(e) => setBannerForm({...bannerForm, title: e.target.value})} className="px-3 py-2 border border-gray-300 rounded-lg" />
              <input type="text" placeholder="Subtítulo" value={bannerForm.subtitle} onChange={(e) => setBannerForm({...bannerForm, subtitle: e.target.value})} className="px-3 py-2 border border-gray-300 rounded-lg" />
              <input type="text" placeholder="Texto do Botão" value={bannerForm.buttonText} onChange={(e) => setBannerForm({...bannerForm, buttonText: e.target.value})} className="px-3 py-2 border border-gray-300 rounded-lg" />
              <input type="text" placeholder="URL do Botão" value={bannerForm.buttonUrl} onChange={(e) => setBannerForm({...bannerForm, buttonUrl: e.target.value})} className="px-3 py-2 border border-gray-300 rounded-lg" />
              <input type="number" placeholder="Tempo Transição (ms)" value={bannerForm.transitionTime} onChange={(e) => setBannerForm({...bannerForm, transitionTime: parseInt(e.target.value)})} className="px-3 py-2 border border-gray-300 rounded-lg" />
            </div>
            <button onClick={addBanner} className="bg-accent text-gray-900 px-4 py-2 rounded-lg hover:bg-accent/90">+ Adicionar Banner</button>
          </div>
        )}

        {/* Banners List com Edição */}
        <div className="space-y-4">
          <h4 className="font-bold text-gray-700">Banners Cadastrados ({banners.length}/3)</h4>
          {banners.length === 0 ? (
            <p className="text-gray-500 text-sm">Nenhum banner cadastrado ainda.</p>
          ) : (
            banners.map((banner, idx) => (
              <div key={banner.id} className="border border-gray-300 p-4 rounded-lg">
                {editingId === banner.id ? (
                  // Modo Edição
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="md:col-span-2">
                        <label className="block text-xs font-medium mb-1">Imagem</label>
                        <input 
                          type="file" 
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e, setEditingBanner, editingBanner)}
                          className="px-2 py-1 border border-gray-300 rounded text-sm w-full"
                        />
                        {editingBanner?.imageUrl && <img src={editingBanner.imageUrl} alt="Preview" className="mt-2 h-16 object-contain" />}
                      </div>
                      <input type="text" placeholder="Título" value={editingBanner?.title} onChange={(e) => setEditingBanner({...editingBanner, title: e.target.value})} className="px-2 py-1 border border-gray-300 rounded text-sm" />
                      <input type="text" placeholder="Subtítulo" value={editingBanner?.subtitle} onChange={(e) => setEditingBanner({...editingBanner, subtitle: e.target.value})} className="px-2 py-1 border border-gray-300 rounded text-sm" />
                      <input type="text" placeholder="Texto Botão" value={editingBanner?.buttonText} onChange={(e) => setEditingBanner({...editingBanner, buttonText: e.target.value})} className="px-2 py-1 border border-gray-300 rounded text-sm" />
                      <input type="text" placeholder="URL Botão" value={editingBanner?.buttonUrl} onChange={(e) => setEditingBanner({...editingBanner, buttonUrl: e.target.value})} className="px-2 py-1 border border-gray-300 rounded text-sm" />
                      <input type="number" placeholder="Transição (ms)" value={editingBanner?.transitionTime} onChange={(e) => setEditingBanner({...editingBanner, transitionTime: parseInt(e.target.value)})} className="px-2 py-1 border border-gray-300 rounded text-sm" />
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => saveBannerEdit(banner.id)} className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 flex items-center gap-1">
                        <Save size={14} /> Salvar
                      </button>
                      <button onClick={() => {setEditingId(null); setEditingBanner(null);}} className="bg-gray-400 text-white px-3 py-1 rounded text-sm hover:bg-gray-500 flex items-center gap-1">
                        <X size={14} /> Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  // Modo Visualização
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <p className="font-bold text-gray-800">Banner {idx + 1}</p>
                        <span className="text-xs bg-gray-200 px-2 py-1 rounded">{banner.transitionTime}ms</span>
                      </div>
                      {banner.imageUrl && <img src={banner.imageUrl} alt={banner.title} className="h-12 mb-2 object-contain rounded" />}
                      <p className="text-sm text-gray-700"><strong>{banner.title}</strong></p>
                      <p className="text-xs text-gray-600">{banner.subtitle}</p>
                      <p className="text-xs text-gray-500 mt-1">Botão: <span className="font-medium">{banner.buttonText}</span> → {banner.buttonUrl}</p>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button onClick={() => startEditBanner(banner)} className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 flex items-center gap-1">
                        <Edit2 size={14} /> Editar
                      </button>
                      <button onClick={() => deleteBanner(banner.id)} className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 flex items-center gap-1">
                        <X size={14} /> Remover
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
