import React, { useEffect, useState } from 'react';
import { Reveal } from './ui/Reveal';
import { Bot, MessageSquare, Cpu, CalendarCheck } from 'lucide-react';
import { Button } from './ui/Button';

// Simulation Chat Data
const chatSequence = [
  { sender: 'bot', text: 'Olá! Bem-vindo à Audiência de Ouro. Como posso ajudar seu negócio hoje?' },
  { sender: 'user', text: 'Gostaria de saber mais sobre a mentoria.' },
  { sender: 'bot', text: 'Excelente! Nossa mentoria foca em escala. Qual é o seu faturamento atual aproximado?' },
  { sender: 'user', text: 'Estamos faturando 50k/mês.' },
  { sender: 'bot', text: 'Perfeito. Temos uma estratégia validada para levar você aos 100k+. Gostaria de agendar uma reunião gratuita com um especialista?' },
  { sender: 'user', text: 'Sim, por favor.' },
  { sender: 'bot', text: 'Agendado! Terça-feira às 14:00. Te enviei o link no WhatsApp.', highlight: true },
];

export const ServiceAI: React.FC = () => {
  const [visibleMessages, setVisibleMessages] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleMessages((prev) => {
        if (prev < chatSequence.length) return prev + 1;
        return 0; // Loop animation
      });
    }, 2000); // Speed of chat

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="servicos-ia" className="py-24 bg-dark-900 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.03)_1px,transparent_1px)] bg-[size:30px_30px] opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Chat Simulation */}
          <Reveal>
            <div className="relative mx-auto max-w-sm w-full">
              {/* Phone Frame */}
              <div className="bg-dark-800 border-4 border-dark-700 rounded-[2.5rem] p-4 shadow-2xl relative overflow-hidden h-[500px]">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-dark-700 rounded-b-xl z-20"></div>
                
                {/* Chat Screen */}
                <div className="bg-dark-900 w-full h-full rounded-2xl flex flex-col pt-10 pb-4 px-4 overflow-hidden relative">
                  
                  {/* Chat Header */}
                  <div className="flex items-center gap-3 border-b border-white/5 pb-3 mb-4">
                    <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center">
                      <Bot size={16} className="text-black" />
                    </div>
                    <div>
                      <p className="text-white text-xs font-bold">Assistente IA</p>
                      <p className="text-green-500 text-[10px] flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                        Online agora
                      </p>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 flex flex-col gap-3 overflow-hidden">
                    {chatSequence.slice(0, visibleMessages).map((msg, idx) => (
                      <div 
                        key={idx} 
                        className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed animate-slideUp ${
                          msg.sender === 'bot' 
                            ? 'bg-dark-800 text-gray-200 self-start rounded-tl-none border border-white/5' 
                            : 'bg-gold text-black self-end rounded-tr-none font-medium'
                        }`}
                      >
                        {msg.text}
                      </div>
                    ))}
                    {visibleMessages < chatSequence.length && (
                       <div className="self-start text-gray-500 text-[10px] animate-pulse pl-2">Digitando...</div>
                    )}
                  </div>

                  {/* Input Mock */}
                  <div className="mt-4 h-10 bg-dark-800 rounded-full border border-white/5 flex items-center px-4">
                    <div className="w-full h-2 bg-white/10 rounded-full"></div>
                  </div>
                </div>
              </div>

              {/* Decorative Elements around phone */}
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[80%] bg-gold/10 blur-[80px] rounded-full"></div>
            </div>
          </Reveal>

          {/* Right: Content */}
          <div>
            <Reveal delay={0.2}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/30 bg-gold/5 mb-6">
                <Cpu className="w-4 h-4 text-gold" />
                <span className="text-xs font-semibold text-gold tracking-widest uppercase">Inteligência Artificial</span>
              </div>
              
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
                SUA EQUIPE DE VENDAS <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-white">TRABALHANDO 24/7</span>
              </h2>
              
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Pare de perder clientes por demora no atendimento. Implementamos agentes de IA que respondem instantaneamente no WhatsApp e Instagram, qualificam o lead e agendam reuniões diretamente na agenda do seu time comercial.
              </p>

              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-dark-800 flex items-center justify-center border border-white/10">
                      <MessageSquare className="w-4 h-4 text-gold" />
                   </div>
                   <span className="text-gray-300">Atendimento humanizado e instantâneo</span>
                </li>
                <li className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-dark-800 flex items-center justify-center border border-white/10">
                      <CalendarCheck className="w-4 h-4 text-gold" />
                   </div>
                   <span className="text-gray-300">Agendamento automático no Google Calendar</span>
                </li>
                <li className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-dark-800 flex items-center justify-center border border-white/10">
                      <Cpu className="w-4 h-4 text-gold" />
                   </div>
                   <span className="text-gray-300">Integração com CRM (RD Station, HubSpot)</span>
                </li>
              </ul>

              <Button variant="outline" withIcon>Ver Demonstração ao Vivo</Button>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
};