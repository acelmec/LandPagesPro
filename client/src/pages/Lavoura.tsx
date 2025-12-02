import { useRoute } from "wouter";
import { useEffect } from "react";

export default function Lavoura() {
  const [, params] = useRoute("/:produtor/produtos/lavoura");
  
  useEffect(() => {
    if (params?.produtor) {
      fetch("/api/visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ affiliateLink: params.produtor, page: "lavoura" })
      }).catch(() => {});
    }
  }, [params?.produtor]);

  return (
    <div className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Seguro Lavoura</h1>
        <p className="text-xl text-gray-600 mb-8">Proteção contra riscos climáticos e pragas para sua produção agrícola.</p>
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Cobertura Completa</h2>
          <ul className="space-y-3 text-gray-700">
            <li>✓ Proteção contra secas e enchentes</li>
            <li>✓ Cobertura de pragas e doenças</li>
            <li>✓ Indenização por perda de safra</li>
            <li>✓ Assistência técnica especializada</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
