import { useRoute } from "wouter";
import { useEffect } from "react";

export default function Caminhao() {
  const [, params] = useRoute("/:produtor/produtos/caminhao");
  
  useEffect(() => {
    if (params?.produtor) {
      fetch("/api/visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ affiliateLink: params.produtor, page: "caminhao" })
      }).catch(() => {});
    }
  }, [params?.produtor]);

  return (
    <div className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Seguro Caminhão</h1>
        <p className="text-xl text-gray-600 mb-8">Cobertura especializada para caminhões e veículos comerciais.</p>
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Proteção Comercial</h2>
          <ul className="space-y-3 text-gray-700">
            <li>✓ Cobertura contra roubo e furto</li>
            <li>✓ Responsabilidade civil</li>
            <li>✓ Assistência mecânica 24/7</li>
            <li>✓ Rastreamento disponível</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
