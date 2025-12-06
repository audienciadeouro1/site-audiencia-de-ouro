import React from 'react';
import { Button } from './ui/Button';
import { Reveal } from './ui/Reveal';
import { Bot, Zap, TrendingUp } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-dark-900">
      
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-gold/5 rounded-full blur-[150px]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Text Content */}
        <div className="flex flex-col gap-6 text-center lg:text-left">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/30 bg-gold/5 mb-4">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse"></span>
              <span className="text-xs font-semibold text-gold tracking-widest uppercase">Tecnologia de Ponta</span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold leading-tight text-white">
              O SEU CONCORRENTE JÁ USA <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-white">INTELIGÊNCIA ARTIFICIAL</span>. E VOCÊ?
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Somos a <strong className="text-white">Audiência de Ouro</strong>. Transformamos o seu negócio com uma estratégia 360º: 
              Tráfego Pago, Criativos de Cinema e Automação com IA. Pare de queimar dinheiro; comece a dominar o mercado.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-4">
              <Button pulsing withIcon>
                QUERO ESCALAR MEU FATURAMENTO
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
             <div className="mt-8 flex items-center justify-center lg:justify-start gap-6 text-gray-500 text-sm">
                <div className="flex items-center gap-2">
                    <Bot className="w-4 h-4 text-gold" />
                    <span>IA Avançada</span>
                </div>
                <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-gold" />
                    <span>Implementação Rápida</span>
                </div>
                <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-gold" />
                    <span>ROI Focado</span>
                </div>
             </div>
          </Reveal>
        </div>

        {/* Visual Placeholder */}
        <Reveal delay={0.2}>
          <div className="relative w-full h-[400px] md:h-[500px] rounded-2xl border border-white/10 bg-dark-800/50 backdrop-blur-sm shadow-[0_0_50px_rgba(0,0,0,0.5)] flex items-center justify-center group overflow-hidden">
            
            {/* COMENTÁRIO: Substituir este bloco pela imagem 3D ou Vídeo de Background */}
            <div className="text-center p-8 relative z-20">
               <div className="w-24 h-24 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 border border-gold/20">
                 <div className="w-16 h-16 bg-gold rounded-full shadow-[0_0_20px_rgba(212,175,55,0.6)] animate-pulse"></div>
               </div>
               <p className="text-gray-400 font-mono text-sm uppercase tracking-widest">Visual 3D Futurista</p>
               <p className="text-xs text-gray-600 mt-2">(Insira sua mídia aqui)</p>
            </div>

            {/* Decorative Grid Lines */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
            
            {/* Glow effect */}
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-gold/20 blur-[80px]"></div>
          </div>
        </Reveal>

      </div>
    </section>
  );
};