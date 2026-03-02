import React, { useEffect } from 'react';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import TierTable from './components/TierTable';
import WelcomeFAQ from './components/WelcomeFAQ';
import LeadCapture from './components/LeadCapture';
import Footer from './components/Footer';
import { trackPageView } from './lib/analytics';

function App() {
  useEffect(() => {
    trackPageView('/200-welcome-offer');
  }, []);

  return (
    <div className="bg-casino-black text-white selection:bg-brand-gold selection:text-black relative overflow-x-hidden">
      <div className="bg-noise"></div>
      <main className="relative z-10">
        <Hero />
        <HowItWorks />
        <TierTable />
        <WelcomeFAQ />
        <LeadCapture />
        <Footer />
      </main>
    </div>
  );
}

export default App;