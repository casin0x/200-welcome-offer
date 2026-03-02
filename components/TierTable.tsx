import React from 'react';
import { ChevronRight, Crown } from 'lucide-react';
import { WELCOME_TIERS } from '../constants';
import { useSound } from '../hooks/useSound';
import { trackCTAClick } from '../lib/analytics';

const TierTable: React.FC = () => {
  const { playClick, playHover } = useSound();

  return (
    <section id="tiers" className="relative py-16 md:py-24 border-t border-brand-gold/10 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-gold/5 rounded-full blur-[200px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-brand-gold text-[11px] font-bold tracking-[0.3em] uppercase mb-4">Choose Your Tier</p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            Bonus <span className="text-gradient-gold">Tiers</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
            Pick a deposit tier that fits your budget. Hit the wager target, unlock your 200% reward.
          </p>
        </div>

        {/* Tier Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-12">
          {WELCOME_TIERS.map((t) => {
            const isBest = t.tier === 4;
            return (
              <div
                key={t.tier}
                className={`glass-panel rounded-lg p-6 border transition-all duration-500 group relative ${
                  isBest
                    ? 'border-brand-gold/40 shadow-[0_0_30px_rgba(200,117,42,0.15)]'
                    : 'border-white/5 hover:border-brand-gold/20'
                }`}
              >
                {/* Best Value Badge */}
                {isBest && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-gold text-black text-[10px] font-black tracking-[0.1em] uppercase whitespace-nowrap">
                    <Crown className="w-3 h-3" />
                    Best Value
                  </div>
                )}

                {/* Tier Number */}
                <div className="flex items-center justify-between mb-5">
                  <span className="text-brand-gold/30 text-4xl font-black tracking-tighter">0{t.tier}</span>
                  <div className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase ${
                    isBest
                      ? 'bg-brand-gold/15 text-brand-gold border border-brand-gold/30'
                      : 'bg-white/5 text-gray-500 border border-white/10'
                  }`}>
                    Tier {t.tier}
                  </div>
                </div>

                {/* Deposit Amount */}
                <div className="mb-5">
                  <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold mb-1">Deposit</p>
                  <p className="text-3xl font-black text-white">${t.deposit}</p>
                </div>

                {/* Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-gray-500 font-medium">Wager Target</span>
                    <span className="text-sm text-gray-300 font-bold">${t.wager}</span>
                  </div>
                  <div className="h-px bg-white/5"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-gray-500 font-medium">Reward</span>
                    <span className={`text-sm font-black ${isBest ? 'text-brand-gold' : 'text-accent-green'}`}>+${t.reward}</span>
                  </div>
                </div>

                {/* CTA */}
                <a
                  href="https://casin0x.com/join"
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={playHover}
                  onClick={() => {
                    playClick();
                    trackCTAClick(`Tier ${t.tier} — $${t.deposit}`, 'https://casin0x.com/join');
                  }}
                  className={`group/btn relative w-full py-3 rounded-sm font-black text-xs tracking-[0.1em] flex items-center justify-center gap-2 transition-all duration-500 overflow-hidden ${
                    isBest
                      ? 'bg-gradient-to-r from-brand-gold to-[#d4922e] text-black hover:from-brand-gold-light hover:to-brand-gold shadow-[0_5px_20px_rgba(200,117,42,0.3)]'
                      : 'bg-white/5 border border-white/10 text-gray-300 hover:border-brand-gold/30 hover:text-white'
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover/btn:animate-shimmer"></div>
                  <span className="relative z-10">CLAIM ${t.reward}</span>
                  <ChevronRight className="w-3.5 h-3.5 relative z-10 group-hover/btn:translate-x-0.5 transition-transform duration-300" />
                </a>
              </div>
            );
          })}
        </div>

        {/* Bottom note */}
        <p className="text-center text-[11px] text-gray-600 max-w-lg mx-auto leading-relaxed">
          All tiers are 200% match. Slots contribute 100% to wager targets. Table games and live casino contribute 20%.
        </p>
      </div>
    </section>
  );
};

export default TierTable;
