import { useRoute } from "wouter";
import { useEffect } from "react";

export default function Moto() {
  const [, params] = useRoute("/:produtor/produtos/moto");
  
  useEffect(() => {
    if (params?.produtor) {
      fetch("/api/visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ affiliateLink: params.produtor, page: "moto" })
      }).catch(() => {});
    }
  }, [params?.produtor]);

  return (
    <div className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Seguro Moto</h1>
        <p className="text-xl text-gray-600 mb-8">Proteção especializada para motos com coberturas específicas.</p>
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Proteção Completa</h2>
          <ul className="space-y-3 text-gray-700">
            <li>✓ Cobertura contra colisão e capotamento</li>
            <li>✓ Roubo e furto protegidos</li>
            <li>✓ Responsabilidade civil ampla</li>
            <li>✓ Reembolso de despesas médicas</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
