import React from 'react';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import WelcomeFAQ from './components/WelcomeFAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-casino-black text-white selection:bg-brand-gold selection:text-black relative overflow-x-hidden">
      <div className="bg-noise"></div>
      <main className="relative z-10">
        <Hero />
        <HowItWorks />
        <WelcomeFAQ />
        <Footer />
      </main>
    </div>
  );
}

export default App;