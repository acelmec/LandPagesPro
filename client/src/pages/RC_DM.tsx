import { useRoute } from "wouter";
import { useEffect } from "react";

export default function RC_DM() {
  const [, params] = useRoute("/:produtor/produtos/rc_dm");
  
  useEffect(() => {
    if (params?.produtor) {
      fetch("/api/visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ affiliateLink: params.produtor, page: "rc_dm" })
      }).catch(() => {});
    }
  }, [params?.produtor]);

  return (
    <div className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">RC-DM</h1>
        <p className="text-xl text-gray-600 mb-8">Responsabilidade Civil e Danos Morais para Transportes.</p>
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Cobertura Integrada</h2>
          <ul className="space-y-3 text-gray-700">
            <li>✓ Responsabilidade civil completa</li>
            <li>✓ Cobertura de danos morais</li>
            <li>✓ Proteção contra reclamações</li>
            <li>✓ Defesa jurídica incluída</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
