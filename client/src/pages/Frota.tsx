import { useRoute } from "wouter";
import { useEffect } from "react";

export default function Frota() {
  const [, params] = useRoute("/:produtor/produtos/frota");
  
  useEffect(() => {
    if (params?.produtor) {
      fetch("/api/visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ affiliateLink: params.produtor, page: "frota" })
      }).catch(() => {});
    }
  }, [params?.produtor]);

  return (
    <div className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Seguro Frota</h1>
        <p className="text-xl text-gray-600 mb-8">Proteção completa para toda sua frota com gestão simplificada.</p>
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Gestão de Frota</h2>
          <ul className="space-y-3 text-gray-700">
            <li>✓ Cotação múltipla de veículos</li>
            <li>✓ Gerenciamento centralizado</li>
            <li>✓ Renovação automática</li>
            <li>✓ Consultoria de segurança</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
