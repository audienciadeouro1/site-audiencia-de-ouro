import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PainPoints } from './components/PainPoints';
import { Method360 } from './components/Method360';
import { ServiceTraffic } from './components/ServiceTraffic';
import { ServiceCreative } from './components/ServiceCreative';
import { ServiceAI } from './components/ServiceAI';
import { SocialProof } from './components/SocialProof';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark-900 text-gray-200 overflow-x-hidden selection:bg-gold selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <PainPoints />
        <Method360 />
        
        {/* Deep Dive Services Sections */}
        <ServiceTraffic />
        <ServiceCreative />
        <ServiceAI />
        
        <SocialProof />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default App;
