import React from 'react';
import { Reveal } from './ui/Reveal';
import { Star } from 'lucide-react';

const stats = [
  { value: "+R$ 15M", label: "Investidos em Ads" },
  { value: "+120", label: "Clientes High Ticket" },
  { value: "4.5x", label: "ROI Médio" },
  { value: "24/7", label: "Operação Ativa" },
];

const testimonials = [
  {
    name: "Ricardo Silva",
    role: "CEO, Imobiliária Prime",
    content: "A automação com IA mudou nosso jogo. Antes perdíamos leads de madrugada, agora acordamos com visitas agendadas. O design deles elevou nossa percepção de valor.",
    image: "https://picsum.photos/100/100?random=1"
  },
  {
    name: "Fernanda Costa",
    role: "Fundadora, Clínica Estética",
    content: "O tráfego qualificado trouxe clientes que realmente pagam o nosso ticket. A equipe da Audiência de Ouro é extremamente técnica e ágil.",
    image: "https://picsum.photos/100/100?random=2"
  },
  {
    name: "Carlos Mendes",
    role: "Diretor, E-commerce Tech",
    content: "Os criativos que eles produzem são de outro nível. O CTR das campanhas dobrou em um mês. Recomendo para quem quer jogar o jogo dos grandes.",
    image: "https://picsum.photos/100/100?random=3"
  }
];

export const SocialProof: React.FC = () => {
  return (
    <section id="resultados" className="py-24 bg-dark-800 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24 border-b border-white/5 pb-12">
          {stats.map((stat, index) => (
            <Reveal key={index} delay={index * 0.1}>
              <div className="text-center">
                <div className="text-3xl md:text-5xl font-display font-black text-transparent bg-clip-text bg-gradient-to-b from-gold to-gold-dim mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm md:text-base font-medium uppercase tracking-wide">
                  {stat.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Testimonials */}
        <Reveal width="100%">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-white">QUEM ESCALA COM A GENTE</h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testim, index) => (
            <Reveal key={index} delay={index * 0.2}>
              <div className="bg-dark-900 p-8 rounded-2xl border border-white/5 h-full flex flex-col">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold fill-gold" />
                  ))}
                </div>
                <p className="text-gray-300 italic mb-8 flex-grow">"{testim.content}"</p>
                <div className="flex items-center gap-4">
                  <img src={testim.image} alt={testim.name} className="w-12 h-12 rounded-full border border-gold/30 object-cover" />
                  <div>
                    <h4 className="text-white font-bold">{testim.name}</h4>
                    <span className="text-gold text-xs uppercase tracking-wider">{testim.role}</span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
};