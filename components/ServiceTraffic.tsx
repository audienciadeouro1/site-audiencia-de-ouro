import React, { useState } from 'react';
import { Reveal } from './ui/Reveal';
import { BarChart2, Target, Globe, Layers, ArrowUpRight, MousePointerClick } from 'lucide-react';

const platforms = [
  {
    id: 'meta',
    icon: <Layers className="w-8 h-8" />,
    title: "Meta Ads (IG & FB)",
    headline: "Domine a Atenção",
    description: "Estratégias de funil completo. Do reconhecimento de marca à conversão direta. Criamos públicos semelhantes (Lookalikes) baseados nos seus melhores clientes.",
    stats: "+300% ROI"
  },
  {
    id: 'google',
    icon: <Target className="w-8 h-8" />,
    title: "Google & YouTube",
    headline: "Capture a Intenção",
    description: "Esteja lá quando seu cliente pesquisar. Campanhas de Pesquisa para fundo de funil e YouTube Ads para autoridade massiva.",
    stats: "Alta Intenção"
  },
  {
    id: 'native',
    icon: <Globe className="w-8 h-8" />,
    title: "Taboola & Outbrain",
    headline: "Escala Invisível",
    description: "Anúncios em grandes portais de notícias (G1, R7, CNN). Alcance leads qualificados que não estão nas redes sociais convencionais.",
    stats: "Escala Global"
  }
];

export const ServiceTraffic: React.FC = () => {
  const [activePlatform, setActivePlatform] = useState(0);

  return (
    <section id="servicos-trafego" className="py-24 bg-dark-900 relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div>
            <Reveal>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/30 bg-gold/5 mb-6">
                <MousePointerClick className="w-4 h-4 text-gold" />
                <span className="text-xs font-semibold text-gold tracking-widest uppercase">Tráfego Pago</span>
              </div>
              
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
                COMPRAMOS DINHEIRO <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-white">COM DESCONTO</span>
              </h2>
              
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Tráfego não é sobre "cliques", é sobre lucro. Nossa gestão utiliza rastreamento avançado (API de Conversões) para garantir que cada real investido traga o retorno esperado. Otimização diária baseada em dados, não em sorte.
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="p-4 border border-white/5 rounded-lg bg-white/5 backdrop-blur-sm">
                  <h4 className="text-gold font-bold text-xl mb-1">Rastreamento</h4>
                  <p className="text-sm text-gray-400">Pixel & API server-side para dados 100% precisos.</p>
                </div>
                <div className="p-4 border border-white/5 rounded-lg bg-white/5 backdrop-blur-sm">
                  <h4 className="text-gold font-bold text-xl mb-1">Copywriting</h4>
                  <p className="text-sm text-gray-400">Anúncios escritos com neurociência para vender.</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Interactive Cards */}
          <div className="relative">
            <Reveal delay={0.2}>
              <div className="space-y-4">
                {platforms.map((platform, index) => (
                  <div 
                    key={platform.id}
                    onMouseEnter={() => setActivePlatform(index)}
                    className={`p-6 rounded-xl border transition-all duration-300 cursor-pointer relative overflow-hidden group ${
                      activePlatform === index 
                        ? 'bg-dark-800 border-gold shadow-[0_0_30px_rgba(212,175,55,0.15)] translate-x-4' 
                        : 'bg-dark-800/50 border-white/5 hover:border-gold/30'
                    }`}
                  >
                    <div className="flex items-start justify-between relative z-10">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg transition-colors ${activePlatform === index ? 'bg-gold text-black' : 'bg-dark-900 text-gray-400'}`}>
                          {platform.icon}
                        </div>
                        <div>
                          <h3 className={`text-lg font-bold transition-colors ${activePlatform === index ? 'text-white' : 'text-gray-400'}`}>
                            {platform.title}
                          </h3>
                          {activePlatform === index && (
                            <p className="text-gold text-xs uppercase tracking-wider font-semibold animate-fadeIn">
                              {platform.headline}
                            </p>
                          )}
                        </div>
                      </div>
                      <ArrowUpRight className={`w-5 h-5 transition-all ${activePlatform === index ? 'text-gold rotate-45' : 'text-gray-600'}`} />
                    </div>

                    {/* Expandable Content */}
                    <div className={`mt-4 overflow-hidden transition-all duration-500 ${activePlatform === index ? 'max-h-32 opacity-100' : 'max-h-0 opacity-0'}`}>
                      <p className="text-gray-400 text-sm leading-relaxed border-t border-white/10 pt-4">
                        {platform.description}
                      </p>
                      <div className="mt-2 text-right">
                        <span className="text-xs font-mono text-gold/80">{platform.stats}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
            
            {/* Background Decoration */}
            <div className="absolute top-1/2 -right-20 transform -translate-y-1/2 w-64 h-64 bg-gold/5 blur-[100px] rounded-full pointer-events-none"></div>
          </div>

        </div>
      </div>
    </section>
  );
};