import React from 'react';
import { Instagram, Mail, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-900 pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          
          {/* Logo / Brand */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-display font-bold text-white mb-2">AUDIÊNCIA DE OURO</h3>
            <p className="text-gray-500 text-sm max-w-xs">
              Marketing Digital High Ticket, Automação & Inteligência Artificial.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-6">
            <a href="https://instagram.com/audienciadeouro" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:text-gold hover:bg-white/5 transition-all">
              <Instagram size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:text-gold hover:bg-white/5 transition-all">
              <Mail size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:text-gold hover:bg-white/5 transition-all">
              <Phone size={20} />
            </a>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center text-gray-600 text-sm">
          <p>&copy; 2025 Audiência de Ouro. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};