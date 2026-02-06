import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/Button';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-dark-900/90 backdrop-blur-md py-4 shadow-lg border-b border-white/5' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* LOGO */}
        <div className="flex items-center gap-2">
                                                                       <img 
                                                                       id="logo-img"
                                                                       src="/images/audiencia-logo-2.png" 
                                                                       alt="Audiência de Ouro Logo" 
                                                                       className="h-10 md:h-12 w-auto object-contain"
                                                                     />        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#metodo" className="text-gray-300 hover:text-gold transition-colors text-sm font-medium tracking-wide">MÉTODO</a>
          <a href="#servicos-trafego" className="text-gray-300 hover:text-gold transition-colors text-sm font-medium tracking-wide">TRÁFEGO</a>
          <a href="#servicos-criativo" className="text-gray-300 hover:text-gold transition-colors text-sm font-medium tracking-wide">PRODUÇÃO</a>
          <a href="#servicos-ia" className="text-gray-300 hover:text-gold transition-colors text-sm font-medium tracking-wide">IA</a>
          <a href="#resultados" className="text-gray-300 hover:text-gold transition-colors text-sm font-medium tracking-wide">RESULTADOS</a>
          <Button variant="primary" className="!py-2 !px-6 text-sm" href="https://wa.me/" external>
            Consultoria Gratuita
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-gold"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-dark-900 border-b border-white/10 p-6 flex flex-col gap-6 items-center shadow-2xl">
          <a href="#metodo" onClick={() => setIsMobileMenuOpen(false)} className="text-white hover:text-gold">MÉTODO</a>
          <a href="#servicos-trafego" onClick={() => setIsMobileMenuOpen(false)} className="text-white hover:text-gold">TRÁFEGO</a>
          <a href="#servicos-criativo" onClick={() => setIsMobileMenuOpen(false)} className="text-white hover:text-gold">PRODUÇÃO</a>
          <a href="#servicos-ia" onClick={() => setIsMobileMenuOpen(false)} className="text-white hover:text-gold">IA</a>
          <a href="#resultados" onClick={() => setIsMobileMenuOpen(false)} className="text-white hover:text-gold">RESULTADOS</a>
          <Button variant="primary" className="w-full" href="https://wa.me/" external onClick={() => setIsMobileMenuOpen(false)}>
            Consultoria Gratuita
          </Button>
        </div>
      )}
    </nav>
  );
};