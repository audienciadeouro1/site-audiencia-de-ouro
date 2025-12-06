import React from 'react';
import { DollarSign, ImageOff, Clock } from 'lucide-react';
import { Reveal } from './ui/Reveal';

const pains = [
  {
    icon: <DollarSign className="w-8 h-8 text-gold" />,
    title: "Custo por Lead Alto",
    description: "Você investe cada vez mais, mas o retorno não vem. Suas campanhas são máquinas de queimar dinheiro sem a otimização correta."
  },
  {
    icon: <ImageOff className="w-8 h-8 text-gold" />,
    title: "Criativos Amadores",
    description: "Sua marca é ignorada no feed porque seus anúncios parecem 'mais do mesmo'. Sem design premium, você perde autoridade."
  },
  {
    icon: <Clock className="w-8 h-8 text-gold" />,
    title: "Atendimento Lento",
    description: "Leads quentes esfriam enquanto esperam resposta. A falta de automação faz você perder vendas para quem atende na hora."
  }
];

export const PainPoints: React.FC = () => {
  return (
    <section className="py-24 bg-dark-800 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <Reveal width="100%">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              O TRÁFEGO SOZINHO <span className="text-gold">NÃO SALVA NINGUÉM</span>
            </h2>
            <p className="text-gray-400">
              O mercado mudou. Se você ainda opera no modelo antigo de 2020, seu negócio está com os dias contados.
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {pains.map((pain, index) => (
            <Reveal key={index} delay={index * 0.2}>
              <div className="bg-dark-900 p-8 rounded-2xl border border-white/5 hover:border-gold/50 transition-all duration-300 group h-full">
                <div className="w-16 h-16 bg-dark-800 rounded-xl flex items-center justify-center mb-6 border border-gold/10 group-hover:border-gold/30 group-hover:shadow-[0_0_15px_rgba(212,175,55,0.2)] transition-all">
                  {pain.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gold transition-colors">{pain.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  {pain.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
};