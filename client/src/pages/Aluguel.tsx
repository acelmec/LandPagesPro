import { useRoute } from "wouter";
import { useEffect } from "react";

export default function Aluguel() {
  const [, params] = useRoute("/:produtor/produtos/aluguel");
  
  useEffect(() => {
    if (params?.produtor) {
      fetch("/api/visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ affiliateLink: params.produtor, page: "aluguel" })
      }).catch(() => {});
    }
  }, [params?.produtor]);

  return (
    <div className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Seguro Aluguel</h1>
        <p className="text-xl text-gray-600 mb-8">Proteção para proprietários contra inadimplência de locatários.</p>
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Proteção do Proprietário</h2>
          <ul className="space-y-3 text-gray-700">
            <li>✓ Cobertura de aluguéis não pagos</li>
            <li>✓ Cobertura de danos à propriedade</li>
            <li>✓ Assistência jurídica</li>
            <li>✓ Recuperação de débitos</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
