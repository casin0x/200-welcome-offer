import React from 'react';
import { ShieldCheck, Zap, Flame, ChevronRight, ChevronDown, Gift } from 'lucide-react';
import { useSound } from '../hooks/useSound';
import { trackCTAClick } from '../lib/analytics';

const COIN_CDN = 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25fa5/128/color';

const Hero: React.FC = () => {
  const { playClick, playHover } = useSound();

  return (
    <section className="relative flex flex-col items-center overflow-hidden">
      {/* Warm Gold Background */}
      <div className="absolute inset-0 bg-casino-black z-0 pointer-events-none">
        {/* Gold-tinted grid */}
        <div className="absolute inset-0 bg-cyber-grid bg-[size:60px_60px] opacity-15"></div>
        {/* Main gold bloom */}
        <div className="absolute top-[-10%] right-[-10%] w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(200,117,42,0.15)_0%,rgba(200,117,42,0.05)_40%,transparent_70%)] mix-blend-screen"></div>
        {/* Secondary warm glow */}
        <div className="absolute bottom-0 left-[-5%] w-[500px] h-[400px] bg-[radial-gradient(circle,rgba(200,117,42,0.08)_0%,transparent_60%)] mix-blend-screen"></div>
        {/* Subtle red accent */}
        <div className="absolute top-[30%] left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-red/5 rounded-full blur-[100px] mix-blend-screen"></div>
      </div>

      {/* Gold Sparkle Particles */}
      <div className="absolute inset-0 pointer-events-none z-[1]">
        <div className="sparkle" style={{ top: '12%', left: '15%', '--dur': '2.5s', '--delay': '0s' } as React.CSSProperties}></div>
        <div className="sparkle" style={{ top: '8%', right: '20%', '--dur': '3.5s', '--delay': '0.8s' } as React.CSSProperties}></div>
        <div className="sparkle" style={{ top: '35%', right: '12%', '--dur': '2.8s', '--delay': '1.5s' } as React.CSSProperties}></div>
        <div className="sparkle" style={{ top: '55%', left: '8%', '--dur': '3.2s', '--delay': '0.3s' } as React.CSSProperties}></div>
        <div className="sparkle" style={{ top: '70%', right: '30%', '--dur': '4s', '--delay': '2s' } as React.CSSProperties}></div>
        <div className="sparkle" style={{ top: '25%', left: '40%', '--dur': '3s', '--delay': '1.2s' } as React.CSSProperties}></div>
        <div className="sparkle" style={{ top: '80%', left: '25%', '--dur': '2.6s', '--delay': '0.5s' } as React.CSSProperties}></div>
        <div className="sparkle" style={{ top: '45%', right: '5%', '--dur': '3.8s', '--delay': '1.8s' } as React.CSSProperties}></div>
      </div>

      {/* Floating Gold-Glow Coins */}
      <div className="absolute inset-0 pointer-events-none z-[2] overflow-hidden">
        <div className="absolute top-[8%] left-[5%] md:left-[10%] w-10 h-10 sm:w-14 sm:h-14 md:w-20 md:h-20 animate-float coin-glow opacity-50 sm:opacity-70 hidden sm:block">
          <img src={`${COIN_CDN}/btc.png`} alt="BTC" className="w-full h-full object-contain" />
        </div>
        <div className="absolute top-[15%] right-[5%] md:right-[10%] w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-24 animate-float-delayed coin-glow opacity-40 sm:opacity-60 rotate-12 hidden sm:block">
          <img src={`${COIN_CDN}/eth.png`} alt="ETH" className="w-full h-full object-contain" />
        </div>
        <div className="absolute bottom-[20%] left-[8%] md:left-[15%] w-8 h-8 sm:w-10 sm:h-10 md:w-14 md:h-14 animate-float coin-glow opacity-30 sm:opacity-50 -rotate-12 hidden sm:block">
          <img src={`${COIN_CDN}/usdt.png`} alt="USDT" className="w-full h-full object-contain" />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center pb-4 pt-8 md:pt-12">

        {/* Welcome Badge */}
        <div className="flex items-center justify-center gap-3 mb-5 animate-fade-in">
          <div className="flex items-center gap-3 px-5 py-1.5 rounded-full border border-brand-gold/30 bg-brand-gold/5 backdrop-blur-xl shadow-[0_0_20px_rgba(200,117,42,0.1)]">
            <Gift className="w-3.5 h-3.5 text-brand-gold" />
            <span className="text-brand-gold-light text-[10px] font-bold tracking-[0.2em] uppercase">Welcome Bonus</span>
          </div>
        </div>

        {/* Headline */}
        <h1 className="relative z-20 text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white mb-3 leading-[0.9] drop-shadow-2xl">
          200% FIRST DEPOSIT <br />
          <span className="relative inline-block mt-1">
            <span className="text-gradient-gold glow-text">
              BONUS
            </span>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-2/3 h-[2px] bg-gradient-to-r from-transparent via-brand-gold/60 to-transparent blur-[1px]"></div>
          </span>
        </h1>

        <p className="text-sm md:text-base text-gray-500 font-bold tracking-[0.15em] uppercase mt-3 mb-1.5">
          DEPOSIT $25 TO $100. UP TO $200 REWARD.
        </p>

        <p className="text-base md:text-lg text-gray-400 max-w-xl mx-auto mb-6 font-light leading-relaxed">
          Choose your tier from <span className="text-white font-medium">$25 to $100</span> and unlock a <span className="text-brand-gold font-semibold">200% reward</span> when you hit the wager target. <br className="hidden md:block" />
          Crypto deposits. No KYC under $10K. Start winning today.
        </p>

        {/* CTA Stack */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-md mx-auto">
          <a
            href="https://casin0x.com/join"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={playHover}
            onClick={() => {
              playClick();
              trackCTAClick('CLAIM BONUS', 'https://casin0x.com/join');
            }}
            className="group relative w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-brand-gold to-[#d4922e] text-black rounded-sm font-black text-sm tracking-[0.1em] hover:from-brand-gold-light hover:to-brand-gold transition-all duration-500 flex items-center justify-center gap-3 shadow-[0_5px_25px_rgba(200,117,42,0.4)] overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:animate-shimmer"></div>
            <span className="relative z-10">CLAIM BONUS</span>
            <ChevronRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
          </a>

          <button
            onMouseEnter={playHover}
            onClick={() => {
              playClick();
              trackCTAClick('HOW IT WORKS', '#how-it-works');
              document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group w-full sm:w-auto px-8 py-4 bg-transparent border border-brand-gold/40 text-brand-gold-light rounded-sm font-bold text-sm tracking-[0.1em] transition-all duration-500 hover:border-brand-gold hover:shadow-[0_0_20px_rgba(200,117,42,0.15)] flex items-center justify-center gap-3"
          >
            <ChevronDown className="w-4 h-4 text-brand-gold" />
            <span className="text-brand-gold-light font-bold tracking-widest">HOW IT WORKS</span>
          </button>
        </div>

        {/* VIP Dashboard Link */}
        <p className="text-center mt-4">
          <a
            href="https://vip.casin0x.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCTAClick('Check VIP Status — Hero', 'https://vip.casin0x.com')}
            className="text-[11px] text-gray-500 hover:text-brand-gold transition-colors font-medium tracking-wide"
          >
            Already a member? <span className="underline underline-offset-2">Check your VIP status</span>
          </a>
        </p>
      </div>

      {/* Trust Badges Bar */}
      <div className="relative w-full border-t border-brand-gold/10 bg-[#050507]/80 backdrop-blur-md py-3 z-20 mt-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap justify-center md:justify-between gap-y-2 sm:gap-y-3 gap-x-4 sm:gap-x-10 text-center">
          <div className="flex items-center gap-3 group cursor-default">
            <div className="p-1.5 bg-brand-gold/5 rounded-full border border-brand-gold/15">
              <Zap className="text-brand-gold w-3.5 h-3.5" />
            </div>
            <div className="text-left">
              <div className="text-white font-bold text-[11px] tracking-widest uppercase">4 Bonus Tiers</div>
              <div className="text-[8px] text-gray-500 font-medium tracking-wide">$25 — $100 DEPOSIT</div>
            </div>
          </div>
          <div className="flex items-center gap-3 group cursor-default">
            <div className="p-1.5 bg-accent-green/5 rounded-full border border-accent-green/15">
              <ShieldCheck className="text-accent-green w-3.5 h-3.5" />
            </div>
            <div className="text-left">
              <div className="text-white font-bold text-[11px] tracking-widest uppercase">Instant Crypto Deposits</div>
              <div className="text-[8px] text-gray-500 font-medium tracking-wide">BTC, ETH, USDT & MORE</div>
            </div>
          </div>
          <div className="flex items-center gap-3 group cursor-default">
            <div className="p-1.5 bg-brand-red/5 rounded-full border border-brand-red/15">
              <Flame className="text-red-400 w-3.5 h-3.5" />
            </div>
            <div className="text-left">
              <div className="text-white font-bold text-[11px] tracking-widest uppercase">No KYC Required</div>
              <div className="text-[8px] text-gray-500 font-medium tracking-wide">UNDER $10K USD</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;