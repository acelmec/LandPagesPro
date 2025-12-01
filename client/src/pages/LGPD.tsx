export default function LGPD() {
  return (
    <div className="min-h-screen bg-white">
      <section className="py-20 bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">Lei Geral de Proteção de Dados (LGPD)</h1>
          <p className="text-lg text-white/80">Seus direitos e como protegemos seus dados pessoais</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg text-foreground space-y-8 max-w-none">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">1. Conformidade com LGPD</h2>
              <p className="text-muted-foreground leading-relaxed">
                A Corretora de Seguros está totalmente alinhada com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018) e suas regulamentações. Nós garantimos que todos os seus dados pessoais sejam tratados com segurança, transparência e respeito aos seus direitos.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">2. Direitos do Titular de Dados</h2>
              <p className="text-muted-foreground mb-4">Conforme a LGPD, você possui os seguintes direitos:</p>
              <div className="space-y-4">
                <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                  <p className="font-bold text-foreground mb-2">Direito de Acesso</p>
                  <p className="text-muted-foreground text-sm">Solicitar informações sobre quais dados pessoais mantemos sobre você</p>
                </div>
                <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                  <p className="font-bold text-foreground mb-2">Direito de Retificação</p>
                  <p className="text-muted-foreground text-sm">Corrigir dados impreciso ou incompletos mantidos sobre você</p>
                </div>
                <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                  <p className="font-bold text-foreground mb-2">Direito ao Esquecimento</p>
                  <p className="text-muted-foreground text-sm">Solicitar a exclusão de seus dados (quando aplicável)</p>
                </div>
                <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                  <p className="font-bold text-foreground mb-2">Direito à Portabilidade</p>
                  <p className="text-muted-foreground text-sm">Receber seus dados em formato estruturado e portável</p>
                </div>
                <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                  <p className="font-bold text-foreground mb-2">Direito de Oposição</p>
                  <p className="text-muted-foreground text-sm">Recusar tratamento de dados para fins específicos (ex: marketing)</p>
                </div>
                <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                  <p className="font-bold text-foreground mb-2">Direito de Não Ter Decisão Automatizada</p>
                  <p className="text-muted-foreground text-sm">Não ser sujeito a decisões baseadas unicamente em automação</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">3. Base Legal para Tratamento de Dados</h2>
              <p className="text-muted-foreground mb-4">Tratamos seus dados com base em:</p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex gap-3">
                  <span className="font-bold text-primary">•</span>
                  <span><strong>Consentimento:</strong> Você autoriza explicitamente o uso (ex: newsletter)</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary">•</span>
                  <span><strong>Contrato:</strong> Necessário para executar o contrato de seguro</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary">•</span>
                  <span><strong>Obrigação Legal:</strong> Cumprimento de leis (SUSEP, Banco Central, RFB)</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary">•</span>
                  <span><strong>Legítimos Interesses:</strong> Prevenção de fraude, segurança da operação</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">4. Consentimento e Revogação</h2>
              <p className="text-muted-foreground mb-4">
                Você pode, a qualquer momento, revogar seu consentimento para:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li>✓ Receber comunicações de marketing por email</li>
                <li>✓ Receber comunicações por SMS</li>
                <li>✓ Comunicações promocionais por telefone</li>
                <li>✓ Compartilhamento de dados com parceiros (quando aplicável)</li>
              </ul>
              <p className="text-muted-foreground mt-4">
                Para revogar consentimento, entre em contato conosco pelos canais indicados no final desta política.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">5. Tratamento de Dados Sensíveis</h2>
              <p className="text-muted-foreground">
                Você pode nos informar sobre dados sensíveis (saúde, origem racial, religião) apenas para fins específicos (ex: seguro de vida com condições de saúde). Estes dados recebem proteção máxima e são tratados com confidencialidade extrema.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">6. Transferências Internacionais</h2>
              <p className="text-muted-foreground">
                Não realizamos transferências internacionais de dados pessoais. Todos os dados são armazenados em servidores no Brasil, em conformidade com a LGPD.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">7. Segurança de Dados</h2>
              <p className="text-muted-foreground mb-4">
                Implementamos medidas técnicas e administrativas de segurança:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li>🔒 Criptografia de dados em trânsito e em repouso</li>
                <li>🔒 Autenticação multifator para acesso</li>
                <li>🔒 Monitoramento 24/7 de atividades suspeitas</li>
                <li>🔒 Treinamento de funcionários em proteção de dados</li>
                <li>🔒 Testes de penetração regulares</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">8. Vazamento de Dados</h2>
              <p className="text-muted-foreground mb-4">
                Em caso de vazamento ou acesso não autorizado a seus dados, nos comprometemos a:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li>✓ Notificá-lo em até 72 horas</li>
                <li>✓ Informar a Autoridade Nacional de Proteção de Dados (ANPD)</li>
                <li>✓ Descrever a natureza dos dados afetados</li>
                <li>✓ Oferecer medidas de mitigação</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">9. Delegado de Proteção de Dados</h2>
              <p className="text-muted-foreground mb-4">
                A Corretora de Seguros designou um Delegado de Proteção de Dados (DPO) responsável por:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Monitorar conformidade com LGPD</li>
                <li>• Receber reclamações de titulares de dados</li>
                <li>• Coordenar com órgãos reguladores</li>
              </ul>
              <p className="text-muted-foreground mt-4">
                Contate nosso DPO: <strong>dpo@corretora.com.br</strong>
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">10. Exercer Seus Direitos</h2>
              <p className="text-muted-foreground mb-4">
                Para exercer qualquer direito LGPD, envie uma solicitação formal:
              </p>
              <div className="bg-primary/5 p-6 rounded-lg border border-primary/20 space-y-3">
                <p><strong>Email:</strong> lgpd@corretora.com.br</p>
                <p><strong>Telefone:</strong> (11) 1234-5678</p>
                <p><strong>Postal:</strong> Corretora de Seguros, São Paulo, SP</p>
                <p className="text-sm text-muted-foreground mt-4">
                  ⏱️ Prazo de resposta: Até 15 dias úteis
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">11. Reclamação junto à ANPD</h2>
              <p className="text-muted-foreground">
                Se achar que seus direitos foram violados, você pode registrar reclamação junto à Autoridade Nacional de Proteção de Dados (ANPD):
              </p>
              <div className="bg-primary/5 p-6 rounded-lg border border-primary/20 mt-4">
                <p><strong>Site:</strong> www.gov.br/cidadania/pt-br/acesso-a-informacao/lgpd</p>
                <p><strong>Email:</strong> ouvidoria@anpd.gov.br</p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">12. Alterações nesta Política</h2>
              <p className="text-muted-foreground">
                Podemos atualizar esta política conforme mudanças na legislação ou nossas operações. Notificaremos você de alterações significativas. Última atualização: Dezembro de 2024.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
