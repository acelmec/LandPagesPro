import { useRoute } from "wouter";
import { useEffect } from "react";

export default function RCV() {
  const [, params] = useRoute("/:produtor/produtos/rcv");
  
  useEffect(() => {
    if (params?.produtor) {
      fetch("/api/visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ affiliateLink: params.produtor, page: "rcv" })
      }).catch(() => {});
    }
  }, [params?.produtor]);

  return (
    <div className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">RCV</h1>
        <p className="text-xl text-gray-600 mb-8">Responsabilidade Civil do Transportador de Veículos.</p>
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Proteção Especializada</h2>
          <ul className="space-y-3 text-gray-700">
            <li>✓ Responsabilidade por veículos transportados</li>
            <li>✓ Cobertura ampla de sinistros</li>
            <li>✓ Suporte especializado</li>
            <li>✓ Documentação facilitada</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
