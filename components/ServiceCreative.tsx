import React from 'react';
import { Reveal } from './ui/Reveal';
import { Clapperboard, Aperture, Wand2, Film } from 'lucide-react';

export const ServiceCreative: React.FC = () => {
  return (
    <section id="servicos-criativo" className="py-24 bg-dark-800 relative overflow-hidden">
      {/* Cinematic Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-900/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gold/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <Reveal width="100%">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-6">
              <Film className="w-4 h-4 text-white" />
              <span className="text-xs font-semibold text-white tracking-widest uppercase">Audiovisual Premium</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
              ANÚNCIOS COM <span className="text-gold italic">QUALIDADE DE CINEMA</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              No digital, a percepção é realidade. Elevamos o padrão da sua marca utilizando equipamentos de cinema (Sony Cinema Line & RED) e técnicas de roteiro de Hollywood.
            </p>
          </Reveal>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Step 1 */}
          <Reveal delay={0.1}>
            <div className="group relative h-full">
              <div className="absolute -inset-0.5 bg-gradient-to-b from-gold/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 blur"></div>
              <div className="relative bg-dark-900 border border-white/10 p-8 rounded-2xl h-full hover:-translate-y-2 transition-transform duration-300">
                <div className="w-14 h-14 bg-dark-800 rounded-full flex items-center justify-center border border-white/10 mb-6 group-hover:border-gold/50 group-hover:text-gold transition-colors">
                  <Clapperboard className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">1. Roteiro Neuromarketing</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Não ligamos a câmera sem estratégia. Criamos roteiros baseados em ganchos mentais que prendem a atenção nos primeiros 3 segundos.
                </p>
                <div className="mt-6 pt-6 border-t border-white/5 flex gap-2">
                  <span className="text-xs bg-white/5 px-2 py-1 rounded text-gray-300">Storytelling</span>
                  <span className="text-xs bg-white/5 px-2 py-1 rounded text-gray-300">Copywriting</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Step 2 */}
          <Reveal delay={0.2}>
            <div className="group relative h-full">
              <div className="absolute -inset-0.5 bg-gradient-to-b from-gold/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 blur"></div>
              <div className="relative bg-dark-900 border border-white/10 p-8 rounded-2xl h-full hover:-translate-y-2 transition-transform duration-300">
                <div className="w-14 h-14 bg-dark-800 rounded-full flex items-center justify-center border border-white/10 mb-6 group-hover:border-gold/50 group-hover:text-gold transition-colors">
                  <Aperture className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">2. Captação 4K Cinema</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Sets de gravação profissionais. Iluminação dramática e áudio cristalino. Usamos o mesmo equipamento de produções da Netflix.
                </p>
                <div className="mt-6 pt-6 border-t border-white/5 flex gap-2">
                  <span className="text-xs bg-white/5 px-2 py-1 rounded text-gray-300">4K Raw</span>
                  <span className="text-xs bg-white/5 px-2 py-1 rounded text-gray-300">Iluminação Pro</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Step 3 */}
          <Reveal delay={0.3}>
            <div className="group relative h-full">
              <div className="absolute -inset-0.5 bg-gradient-to-b from-gold/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 blur"></div>
              <div className="relative bg-dark-900 border border-white/10 p-8 rounded-2xl h-full hover:-translate-y-2 transition-transform duration-300">
                <div className="w-14 h-14 bg-dark-800 rounded-full flex items-center justify-center border border-white/10 mb-6 group-hover:border-gold/50 group-hover:text-gold transition-colors">
                  <Wand2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">3. Edição Dinâmica & VFX</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Cortes rápidos, legendas dinâmicas e efeitos visuais que retêm o usuário. Formatamos para Reels, TikTok e YouTube Shorts.
                </p>
                <div className="mt-6 pt-6 border-t border-white/5 flex gap-2">
                  <span className="text-xs bg-white/5 px-2 py-1 rounded text-gray-300">Sound Design</span>
                  <span className="text-xs bg-white/5 px-2 py-1 rounded text-gray-300">Motion Graphics</span>
                </div>
              </div>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
};