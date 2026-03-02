import React from 'react';
import { UserPlus, Wallet, PartyPopper, ChevronRight } from 'lucide-react';
import { useSound } from '../hooks/useSound';
import FloatingIcons from './FloatingIcons';

const steps = [
  {
    number: '01',
    icon: UserPlus,
    title: 'Sign Up',
    description: 'Create your account in seconds. No KYC required for deposits under $10K. Just an email and you are in.',
  },
  {
    number: '02',
    icon: Wallet,
    title: 'Deposit Crypto',
    description: 'Make your first deposit using BTC, ETH, USDT, USDC, TRX, or DOGE. All deposits are credited instantly.',
  },
  {
    number: '03',
    icon: PartyPopper,
    title: 'Get 200% Bonus',
    description: 'Choose your tier from $25 to $100. Hit the wager target for your tier, and your 200% reward (up to $200) is unlocked.',
  },
];

const HowItWorks: React.FC = () => {
  const { playClick, playHover } = useSound();

  return (
    <section id="how-it-works" className="relative py-16 md:py-24 border-t border-brand-gold/10 overflow-hidden">
      <FloatingIcons />

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-gold/5 rounded-full blur-[200px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-brand-gold text-[11px] font-bold tracking-[0.3em] uppercase mb-4">Getting Started</p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            How It <span className="text-gradient-gold">Works</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
            Three simple steps to triple your first deposit and start playing.
          </p>
        </div>

        {/* Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-12">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="glass-panel rounded-lg p-6 md:p-8 border border-white/5 hover:border-brand-gold/20 transition-all duration-500 group"
              >
                {/* Step Number */}
                <div className="flex items-center justify-between mb-5">
                  <span className="text-brand-gold/30 text-5xl font-black tracking-tighter">{step.number}</span>
                  <div className="p-3 bg-brand-gold/5 rounded-full border border-brand-gold/15 group-hover:border-brand-gold/30 transition-colors duration-300">
                    <Icon className="w-5 h-5 text-brand-gold" />
                  </div>
                </div>

                {/* Title & Description */}
                <h3 className="text-white font-bold text-lg tracking-wide mb-3">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <a
            href="https://casin0x.com/join"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={playHover}
            onClick={playClick}
            className="group relative inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-brand-gold to-[#d4922e] text-black rounded-sm font-black text-sm tracking-[0.1em] hover:from-brand-gold-light hover:to-brand-gold transition-all duration-500 shadow-[0_5px_25px_rgba(200,117,42,0.4)] overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:animate-shimmer"></div>
            <span className="relative z-10">CLAIM YOUR 200% BONUS NOW</span>
            <ChevronRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;