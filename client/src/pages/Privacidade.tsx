export default function Privacidade() {
  return (
    <div className="min-h-screen bg-white">
      <section className="py-20 bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">Política de Privacidade</h1>
          <p className="text-lg text-white/80">Transparência e proteção de seus dados pessoais</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg text-foreground space-y-8 max-w-none">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">1. Introdução</h2>
              <p className="text-muted-foreground leading-relaxed">
                A Corretora de Seguros ("nós", "nos" ou "companhia") respeita a privacidade de nossos clientes e visitantes. Esta Política de Privacidade explica como coletamos, usamos, divulgamos e mantemos a segurança de suas informações pessoais ao usar nosso site e serviços.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">2. Informações que Coletamos</h2>
              <p className="text-muted-foreground mb-4">Coletamos os seguintes tipos de informações:</p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex gap-3">
                  <span className="font-bold text-primary">•</span>
                  <span><strong>Informações de Identificação:</strong> Nome, email, telefone, CPF/CNPJ</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary">•</span>
                  <span><strong>Informações de Contato:</strong> Endereço, cidade, estado, CEP</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary">•</span>
                  <span><strong>Informações Financeiras:</strong> Dados bancários (apenas para cobrança, criptografados)</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary">•</span>
                  <span><strong>Informações de Navegação:</strong> IP, cookies, páginas visitadas, tempo de permanência</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary">•</span>
                  <span><strong>Dados de Dispositivo:</strong> Tipo de navegador, sistema operacional, tipo de dispositivo</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">3. Como Usamos Suas Informações</h2>
              <p className="text-muted-foreground mb-4">Utilizamos suas informações para:</p>
              <ul className="space-y-2 text-muted-foreground">
                <li>✓ Processar cotações e contratar seguros</li>
                <li>✓ Enviar confirmações, faturas e comunicações importantes</li>
                <li>✓ Oferecer suporte ao cliente 24 horas</li>
                <li>✓ Melhorar nossos serviços e site</li>
                <li>✓ Detectar fraudes e atividades não autorizadas</li>
                <li>✓ Cumprir obrigações legais e regulatórias</li>
                <li>✓ Enviar promocionais (apenas com consentimento)</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">4. Compartilhamento de Informações</h2>
              <p className="text-muted-foreground mb-4">Compartilhamos suas informações apenas com:</p>
              <ul className="space-y-2 text-muted-foreground">
                <li>• <strong>Seguradoras:</strong> Para processar sua apólice (necessário)</li>
                <li>• <strong>Órgãos Reguladores:</strong> SUSEP, Banco Central (obrigação legal)</li>
                <li>• <strong>Prestadores de Serviço:</strong> Processadores de pagamento, fornecedores confiáveis</li>
                <li>• <strong>Força da Lei:</strong> Quando exigido por órgãos governamentais</li>
              </ul>
              <p className="text-muted-foreground mt-4"><strong>Nunca vendemos</strong> seus dados a terceiros para fins comerciais.</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">5. Segurança de Dados</h2>
              <p className="text-muted-foreground">
                Implementamos medidas técnicas e administrativas para proteger seus dados contra acesso não autorizado, alteração, divulgação ou destruição:
              </p>
              <ul className="space-y-2 text-muted-foreground mt-4">
                <li>• Criptografia SSL/TLS em todas as transações</li>
                <li>• Firewalls e sistemas de detecção de intrusão</li>
                <li>• Acesso restrito a dados (apenas funcionários autorizados)</li>
                <li>• Auditoria regular de segurança</li>
                <li>• Backup regular de dados</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">6. Cookies e Tecnologias de Rastreamento</h2>
              <p className="text-muted-foreground">
                Usamos cookies para melhorar sua experiência. Você pode configurar seu navegador para rejeitar cookies, mas isso pode afetar a funcionalidade do site.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">7. Seus Direitos</h2>
              <p className="text-muted-foreground mb-4">Você tem direito a:</p>
              <ul className="space-y-2 text-muted-foreground">
                <li>✓ Acessar seus dados pessoais</li>
                <li>✓ Corrigir informações imprecisas</li>
                <li>✓ Solicitar exclusão de dados (direito ao esquecimento)</li>
                <li>✓ Reclamar com órgãos reguladores</li>
                <li>✓ Portabilidade de dados</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">8. Retenção de Dados</h2>
              <p className="text-muted-foreground">
                Mantemos seus dados enquanto sua apólice está ativa, mais 5 anos conforme exigido por lei. Após esse período, seus dados são destruídos com segurança.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">9. Contato</h2>
              <p className="text-muted-foreground mb-4">
                Para dúvidas sobre privacidade, entre em contato:
              </p>
              <div className="bg-primary/5 p-6 rounded-lg border border-primary/20">
                <p className="text-foreground font-semibold">Email: privacidade@corretora.com.br</p>
                <p className="text-foreground font-semibold">Telefone: (11) 1234-5678</p>
                <p className="text-foreground font-semibold">Endereço: São Paulo, SP</p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">10. Alterações nesta Política</h2>
              <p className="text-muted-foreground">
                Reservamo-nos o direito de atualizar esta política a qualquer momento. Notificaremos você de alterações significativas por email ou através do site. Última atualização: Dezembro de 2024.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
