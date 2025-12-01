import { Link } from "wouter";
import { MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="w-10 h-10 bg-white text-primary rounded-lg flex items-center justify-center font-bold mb-3">
              CS
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              Seguros confiáveis com atendimento profissional para sua segurança.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Navegação</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-white/70 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="text-white/70 hover:text-white transition-colors">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link href="/produtos" className="text-white/70 hover:text-white transition-colors">
                  Produtos
                </Link>
              </li>
              <li>
                <Link href="/contato" className="text-white/70 hover:text-white transition-colors">
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold mb-4">Produtos</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/produtos/automovel" className="text-white/70 hover:text-white transition-colors">
                  Automóvel
                </Link>
              </li>
              <li>
                <Link href="/produtos/residencial" className="text-white/70 hover:text-white transition-colors">
                  Residencial
                </Link>
              </li>
              <li>
                <Link href="/produtos/vida" className="text-white/70 hover:text-white transition-colors">
                  Vida
                </Link>
              </li>
              <li>
                <Link href="/produtos/saude" className="text-white/70 hover:text-white transition-colors">
                  Saúde
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contate-nos</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone size={16} className="mt-0.5 flex-shrink-0" />
                <span className="text-white/70">(11) 1234-5678</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={16} className="mt-0.5 flex-shrink-0" />
                <span className="text-white/70">contato@corretora.com.br</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span className="text-white/70">São Paulo, SP</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8">
          <p className="text-center text-white/60 mb-4">&copy; 2024 Corretora de Seguros. Todos os direitos reservados.</p>
          <div className="flex flex-wrap gap-6 justify-center text-sm text-white/60">
            <Link href="/privacidade" className="hover:text-white transition-colors">
              Política de Privacidade
            </Link>
            <Link href="/lgpd" className="hover:text-white transition-colors">
              LGPD
            </Link>
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <Link href="/contato" className="hover:text-white transition-colors">
              Suporte
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
