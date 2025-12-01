export default function Sobre() {
  return (
    <div>
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground mb-8">Sobre Nós</h1>
            
            <div className="prose prose-lg text-foreground space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Somos uma corretora de seguros com mais de 20 anos de experiência no mercado brasileiro. Nossa missão é oferecer soluções de proteção acessíveis, transparentes e confiáveis para indivíduos e empresas.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-4">Nossa História</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Iniciamos nossas operações em 2004 com um objetivo simples: tornar os seguros mais accessíveis e compreensíveis para a população. Desde então, crescemos significativamente, atendendo milhares de clientes satisfeitos em todo o Brasil.
              </p>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-4">Nossos Valores</h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="font-bold text-primary">●</span>
                  <span className="text-lg text-muted-foreground"><strong>Transparência:</strong> Acreditamos na comunicação clara e honesta com nossos clientes.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold text-primary">●</span>
                  <span className="text-lg text-muted-foreground"><strong>Confiança:</strong> Construímos relacionamentos duradouros baseados na confiança mútua.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold text-primary">●</span>
                  <span className="text-lg text-muted-foreground"><strong>Qualidade:</strong> Buscamos sempre oferecer o melhor atendimento e produtos.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold text-primary">●</span>
                  <span className="text-lg text-muted-foreground"><strong>Inovação:</strong> Investimos em tecnologia para melhorar a experiência de nossos clientes.</span>
                </li>
              </ul>

              <h2 className="text-3xl font-bold text-foreground mt-12 mb-4">Por Que Nos Confiar</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Com nossas parcerias estratégicas com as principais seguradoras do Brasil, conseguimos oferecer cotações competitivas e personalizadas. Nosso time de especialistas está sempre disponível para orientá-lo nas melhores escolhas para sua proteção.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 pt-12 border-t border-border">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">20+</div>
                  <p className="text-muted-foreground">Anos de Experiência</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">5000+</div>
                  <p className="text-muted-foreground">Clientes Satisfeitos</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">98%</div>
                  <p className="text-muted-foreground">Taxa de Satisfação</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
