import { useEffect, useState } from "react";
import { BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface Analytics {
  totalVisits: number;
  monthlyVisits: number;
  averageMonthlyVisits: number;
  topProducts: [string, number][];
  topAffiliates: { link: string; name: string; visits: number }[];
  topRegions: [string, number][];
  deviceBreakdown: { mobile: number; desktop: number; tablet: number };
}

interface Visit {
  id: string;
  affiliateLink: string;
  page: string;
  createdAt: string;
  userAgent?: string;
}

export default function AdminAnalytics({
  token,
  visits: allVisits,
}: {
  token: string;
  visits: Visit[];
}) {
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const res = await fetch("/api/analytics", {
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

  const productData = analytics.topProducts.map(([name, visits]) => ({ name, visits }));
  const affiliateData = analytics.topAffiliates;
  const regionData = analytics.topRegions.map(([name, visits]) => ({ name, visits }));
  const deviceData = [
    { name: "Mobile", value: analytics.deviceBreakdown.mobile },
    { name: "Desktop", value: analytics.deviceBreakdown.desktop },
    { name: "Tablet", value: analytics.deviceBreakdown.tablet },
  ];

  const COLORS = ["#001f3f", "#ffd700", "#00d4ff", "#ff6b6b", "#51cf66"];

  return (
    <div className="space-y-6">
      {/* Métricas principais */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-600 text-sm">Total de Visitas</p>
          <p className="text-3xl font-bold text-primary">{analytics.totalVisits}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-600 text-sm">Visitas este Mês</p>
          <p className="text-3xl font-bold text-accent">{analytics.monthlyVisits}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-600 text-sm">Média (últimos 3 meses)</p>
          <p className="text-3xl font-bold text-purple-600">{analytics.averageMonthlyVisits}</p>
        </div>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Produtos mais visitados */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Produtos Mais Visitados</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={productData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="visits" fill="#001f3f" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Dispositivos */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Dispositivos</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={deviceData} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}: ${value}`} outerRadius={80} fill="#8884d8" dataKey="value">
                {deviceData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Parceiros com mais visitas */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Parceiros com Mais Visitas</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={affiliateData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} interval={0} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="visits" fill="#ffd700" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Regiões mais visitadas */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Regiões Mais Visitadas</h3>
          <div className="space-y-3">
            {regionData.map(([region, visits], idx) => (
              <div key={region} className="flex items-center justify-between">
                <span className="text-gray-700">{region}</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 bg-gray-200 rounded h-2">
                    <div
                      className="bg-primary rounded h-2"
                      style={{
                        width: `${(visits / regionData[0][1]) * 100}%`,
                      }}
                    ></div>
                  </div>
                  <span className="text-gray-600 font-semibold">{visits}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
