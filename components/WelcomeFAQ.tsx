import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { WELCOME_FAQ } from '../constants';
import { useSound } from '../hooks/useSound';

const WelcomeFAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { playClick } = useSound();

  return (
    <section id="faq" className="relative py-10 md:py-14 border-t border-brand-gold/10 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-red/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-8">
          <p className="text-brand-gold text-[11px] font-bold tracking-[0.3em] uppercase mb-4">Common Questions</p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            Welcome Bonus <span className="text-gradient-gold">FAQ</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
            Everything you need to know about the 200% first deposit bonus.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-2">
          {WELCOME_FAQ.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`glass-panel rounded-lg border transition-all duration-300 ${isOpen ? 'border-brand-gold/20' : 'border-white/5'}`}
              >
                <button
                  onClick={() => {
                    playClick();
                    setOpenIndex(isOpen ? null : index);
                  }}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between p-5 text-left group"
                >
                  <div className="flex items-start gap-3 flex-1">
                    <HelpCircle className={`w-4 h-4 mt-0.5 flex-shrink-0 transition-colors duration-300 ${isOpen ? 'text-brand-gold' : 'text-gray-600'}`} />
                    <span className={`text-sm font-bold transition-colors duration-300 ${isOpen ? 'text-white' : 'text-gray-300 group-hover:text-white'}`}>
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-gray-500 flex-shrink-0 ml-4 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-gold' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 animate-fade-in">
                    <div className="pl-7">
                      <p className="text-sm text-gray-400 leading-relaxed">{item.answer}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WelcomeFAQ;