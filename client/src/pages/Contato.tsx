import { useState } from "react";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Contato() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to backend
    alert("Obrigado! Seu mensagem foi enviada com sucesso.");
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <div>
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-4">
              Entre em Contato
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Estamos aqui para ajudar. Fale conosco através dos canais abaixo.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-muted/30 p-8 rounded-xl text-center">
              <Phone className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-bold text-lg text-foreground mb-2">Telefone</h3>
              <p className="text-muted-foreground">(11) 1234-5678</p>
              <p className="text-muted-foreground text-sm">Seg-Sex, 8h às 18h</p>
            </div>
            <div className="bg-muted/30 p-8 rounded-xl text-center">
              <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-bold text-lg text-foreground mb-2">Email</h3>
              <p className="text-muted-foreground">contato@corretora.com.br</p>
              <p className="text-muted-foreground text-sm">Resposta em 24h</p>
            </div>
            <div className="bg-muted/30 p-8 rounded-xl text-center">
              <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-bold text-lg text-foreground mb-2">Endereço</h3>
              <p className="text-muted-foreground">São Paulo, SP</p>
              <p className="text-muted-foreground text-sm">Brasil</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Envie-nos uma Mensagem</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Nome</label>
                  <input
                    data-testid="input-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                  <input
                    data-testid="input-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="seu@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Telefone</label>
                  <input
                    data-testid="input-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="(11) 99999-9999"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Assunto</label>
                  <input
                    data-testid="input-subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Como podemos ajudar?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Mensagem</label>
                  <textarea
                    data-testid="textarea-message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    placeholder="Sua mensagem aqui..."
                  />
                </div>
                <button
                  data-testid="button-submit"
                  type="submit"
                  className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                >
                  Enviar Mensagem
                </button>
              </form>
            </div>

            <div className="bg-muted/30 p-8 rounded-xl">
              <h2 className="text-3xl font-bold text-foreground mb-6">Informações Úteis</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-foreground mb-2">Horário de Atendimento</h3>
                  <p className="text-muted-foreground">Segunda a Sexta: 8h às 18h</p>
                  <p className="text-muted-foreground">Sábado: 8h às 13h</p>
                  <p className="text-muted-foreground">Domingo e Feriados: Fechado</p>
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-2">Atendimento Urgente</h3>
                  <p className="text-muted-foreground">Para sinistros e emergências, entre em contato 24h por dia através do nosso WhatsApp.</p>
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-2">Solicitação de Cotação</h3>
                  <p className="text-muted-foreground">Receba uma cotação gratuita em até 2 horas úteis após seu envio.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
