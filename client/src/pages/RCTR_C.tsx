import { useRoute } from "wouter";
import { useEffect } from "react";

export default function RCTR_C() {
  const [, params] = useRoute("/:produtor/produtos/rctr_c");
  
  useEffect(() => {
    if (params?.produtor) {
      fetch("/api/visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ affiliateLink: params.produtor, page: "rctr_c" })
      }).catch(() => {});
    }
  }, [params?.produtor]);

  return (
    <div className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">RCTR-C</h1>
        <p className="text-xl text-gray-600 mb-8">Responsabilidade Civil do Transportador Rodoviário de Cargas.</p>
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Cobertura Especializada</h2>
          <ul className="space-y-3 text-gray-700">
            <li>✓ Responsabilidade civil da carga</li>
            <li>✓ Danos morais aos terceiros</li>
            <li>✓ Assistência 24/7</li>
            <li>✓ Consultoria jurídica</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
