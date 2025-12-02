import { useEffect, useState } from "react";
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface Analytics {
  totalVisits: number;
  topProducts: [string, number][];
  topAffiliates: { link: string; name: string; visits: number }[];
  topStates: [string, number][];
  deviceBreakdown: { mobile: number; desktop: number; tablet: number };
}

interface Visit {
  id: string;
  affiliateLink: string;
  page: string;
  createdAt: string;
  userAgent?: string;
}

interface Affiliate {
  id: string;
  name: string;
  email: string;
  link: string;
  status: "active" | "inactive";
}

export default function AdminAnalytics({
  token,
  visits: allVisits,
  affiliates,
}: {
  token: string;
  visits: Visit[];
  affiliates: Affiliate[];
}) {
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState("30");
  const [selectedAffiliate, setSelectedAffiliate] = useState("");

  useEffect(() => {
    loadAnalytics();
  }, [period, selectedAffiliate]);

  const loadAnalytics = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.append("period", period);
      if (selectedAffiliate) {
        params.append("affiliateFilter", selectedAffiliate);
      }

      const res = await fetch(`/api/analytics?${params}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setAnalytics(data);
    } catch (error) {
      console.error("Failed to load analytics:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !analytics) {
    return <div className="p-6 text-center text-gray-500">Carregando gráficos...</div>;
  }

  const productData = (Array.isArray(analytics.topProducts) ? analytics.topProducts : []).map(([name, visits]) => ({ name, visits }));
  const affiliateData = Array.isArray(analytics.topAffiliates) ? analytics.topAffiliates : [];
  const stateData = (Array.isArray(analytics.topStates) ? analytics.topStates : []).map(([name, visits]) => ({ name, visits }));
  const deviceData = [
    { name: "Mobile", value: analytics.deviceBreakdown?.mobile || 0 },
    { name: "Desktop", value: analytics.deviceBreakdown?.desktop || 0 },
    { name: "Tablet", value: analytics.deviceBreakdown?.tablet || 0 },
  ];

  const COLORS = ["#001f3f", "#ffd700", "#00d4ff", "#ff6b6b", "#51cf66"];

  const periodLabels: Record<string, string> = {
    "7": "Últimos 7 dias",
    "15": "Últimos 15 dias",
    "30": "Últimos 30 dias",
    "60": "Últimos 2 meses",
    "90": "Últimos 3 meses",
    "180": "Últimos 6 meses",
    "365": "Último 1 ano",
  };

  return (
    <div className="space-y-6">
      {/* Filtros */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Filtros</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Período</label>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            >
              {Object.entries(periodLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Parceiro</label>
            <select
              value={selectedAffiliate}
              onChange={(e) => setSelectedAffiliate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            >
              <option value="">Todos os Parceiros</option>
              {affiliates.map(aff => (
                <option key={aff.id} value={aff.link}>
                  {aff.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Métrica principal */}
      <div className="bg-white p-6 rounded-lg shadow">
        <p className="text-gray-600 text-sm">Total de Visitas</p>
        <p className="text-4xl font-bold text-primary">{analytics.totalVisits}</p>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Produtos mais visitados */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Produtos Mais Visitados</h3>
          {productData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={productData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} interval={0} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="visits" fill="#001f3f" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-500 text-center py-8">Sem dados</p>
          )}
        </div>

        {/* Dispositivos */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Dispositivos</h3>
          {deviceData.some(d => d.value > 0) ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={deviceData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {deviceData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-500 text-center py-8">Sem dados</p>
          )}
        </div>

        {/* Parceiros com mais visitas */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Parceiros com Mais Visitas</h3>
          {affiliateData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={affiliateData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} interval={0} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="visits" fill="#ffd700" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-500 text-center py-8">Sem dados</p>
          )}
        </div>

        {/* Estados mais visitados */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Estados Mais Visitados</h3>
          <div className="space-y-3">
            {stateData.length > 0 ? (
              stateData.map(({ name, visits }, idx) => (
                <div key={name} className="flex items-center justify-between">
                  <span className="text-gray-700">{name}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded h-2">
                      <div
                        className="bg-primary rounded h-2"
                        style={{
                          width: `${stateData[0] ? (visits / stateData[0].visits) * 100 : 0}%`,
                        }}
                      ></div>
                    </div>
                    <span className="text-gray-600 font-semibold">{visits}</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">Sem dados</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
