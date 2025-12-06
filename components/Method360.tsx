import React from 'react';
import { Target, Video, Cpu, BarChart3 } from 'lucide-react';
import { Reveal } from './ui/Reveal';
import { Button } from './ui/Button';

const pillars = [
  {
    id: "01",
    icon: <Target className="w-6 h-6" />,
    title: "Gestão de Tráfego Avançada",
    desc: "Não buscamos cliques, buscamos compradores. Segmentação laser para encontrar o público que tem o cartão na mão."
  },
  {
    id: "02",
    icon: <Video className="w-6 h-6" />,
    title: "Produtora de Criativos",
    desc: "Vídeos e designs cinematográficos que prendem a atenção nos primeiros 3 segundos. Transformamos views em desejo."
  },
  {
    id: "03",
    icon: <Cpu className="w-6 h-6" />,
    title: "Web & Automação IA",
    desc: "Landing pages de alta conversão integradas com IA que atende, qualifica e agenda clientes 24/7 no automático."
  },
  {
    id: "04",
    icon: <BarChart3 className="w-6 h-6" />,
    title: "Inteligência de Dados",
    desc: "Dashboards em tempo real. Tomamos decisões baseadas em números exatos, eliminando o 'achismo' da operação."
  }
];

export const Method360: React.FC = () => {
  return (
    <section id="metodo" className="py-24 bg-dark-900 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <Reveal>
              <h2 className="text-gold font-bold tracking-widest uppercase mb-4 text-sm">O Método 360º</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
                A MÁQUINA DE VENDAS <br/>
                <span className="text-gray-500">PERFEITA PARA SEU NEGÓCIO</span>
              </h3>
              <p className="text-gray-400 text-lg mb-8">
                Enquanto outras agências entregam apenas uma peça do quebra-cabeça, nós entregamos a imagem completa. 
                Uma ecossistema integrado focado em uma única métrica: <span className="text-white font-semibold">LUCRO NO BOLSO.</span>
              </p>
              <Button withIcon>Quero Implementar Agora</Button>
            </Reveal>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {pillars.map((pillar, index) => (
              <Reveal key={index} delay={0.1 + (index * 0.1)}>
                <div className="bg-dark-800/50 backdrop-blur-sm p-8 rounded-2xl border border-white/5 hover:border-gold/30 transition-all duration-300 hover:-translate-y-2 group">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-dark-900 rounded-lg flex items-center justify-center text-gold border border-white/5 group-hover:bg-gold group-hover:text-black transition-colors">
                      {pillar.icon}
                    </div>
                    <span className="text-4xl font-display font-black text-white/5 group-hover:text-gold/10 transition-colors">{pillar.id}</span>
                  </div>
                  <h4 className="text-xl font-bold text-white mb-3">{pillar.title}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{pillar.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};