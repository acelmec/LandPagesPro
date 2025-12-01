import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-subtle">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
            CS
          </div>
          <span className="font-bold text-primary text-lg hidden sm:inline">Corretora de Seguros</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-foreground hover:text-primary transition-colors font-medium text-sm">
            Home
          </Link>
          <Link href="/sobre" className="text-foreground hover:text-primary transition-colors font-medium text-sm">
            Sobre
          </Link>
          <Link href="/produtos" className="text-foreground hover:text-primary transition-colors font-medium text-sm">
            Produtos
          </Link>
          <Link href="/contato" className="text-foreground hover:text-primary transition-colors font-medium text-sm">
            Contato
          </Link>
          <Link href="/admin/login" className="text-foreground hover:text-primary transition-colors font-medium text-sm">
            Admin
          </Link>
          <button 
            data-testid="button-whatsapp"
            className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors font-semibold"
          >
            WhatsApp
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          data-testid="button-menu"
          className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-border p-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
          <Link href="/" className="block text-foreground hover:text-primary font-medium py-2">
            Home
          </Link>
          <Link href="/sobre" className="block text-foreground hover:text-primary font-medium py-2">
            Sobre
          </Link>
          <Link href="/produtos" className="block text-foreground hover:text-primary font-medium py-2">
            Produtos
          </Link>
          <Link href="/contato" className="block text-foreground hover:text-primary font-medium py-2">
            Contato
          </Link>
          <Link href="/admin/login" className="block text-foreground hover:text-primary font-medium py-2">
            Admin
          </Link>
          <button 
            data-testid="button-whatsapp-mobile"
            className="w-full bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors font-semibold"
          >
            WhatsApp
          </button>
        </div>
      )}
    </header>
  );
}
