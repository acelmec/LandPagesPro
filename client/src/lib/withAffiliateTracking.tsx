import { useRoute } from "wouter";
import { useEffect } from "react";
import { trackVisit } from "./tracking";

/**
 * HOC para rastrear automaticamente visitas em páginas de produtos de afiliados
 * Uso: export default withAffiliateTracking(PaginaProduto, "automovel")
 */
export function withAffiliateTracking(
  Component: React.ComponentType<any>,
  productId: string
) {
  return function WrappedComponent(props: any) {
    const [match, params] = useRoute("/:produtor/produtos/:produto");
    
    useEffect(() => {
      if (params?.produtor && params?.produto) {
        // Rastrear visita automaticamente ao montar o componente
        trackVisit(params.produtor, `/${params.produtor}/produtos/${productId}`);
      }
    }, [params?.produtor, params?.produto]);

    return <Component {...props} />;
  };
}
