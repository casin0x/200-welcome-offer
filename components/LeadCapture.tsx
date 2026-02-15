import React, { useState } from 'react';
import { Mail, Send, CheckCircle, Loader2 } from 'lucide-react';
import { useSound } from '../hooks/useSound';
import { trackFormSubmit } from '../lib/analytics';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

const LeadCapture: React.FC = () => {
  const [email, setEmail] = useState('');
  const [telegram, setTelegram] = useState('');
  const [formState, setFormState] = useState<FormState>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const { playClick, playHover, playUnlock } = useSound();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    playClick();

    if (!email.trim()) {
      setErrorMsg('Email is required.');
      setFormState('error');
      return;
    }

    setFormState('submitting');
    setErrorMsg('');

    try {
      const res = await fetch('/api/capture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          telegram: telegram.trim() || undefined,
        }),
      });

      if (!res.ok) throw new Error('Submission failed');

      trackFormSubmit('lead_capture', {
        has_email: true,
        has_telegram: !!telegram.trim(),
      });

      playUnlock();
      setFormState('success');
    } catch {
      setErrorMsg('Something went wrong. Please try again.');
      setFormState('error');
    }
  };

  return (
    <section className="relative py-12 md:py-20 border-t border-brand-gold/10 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-[180px] pointer-events-none"></div>

      <div className="max-w-xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-brand-gold text-[11px] font-bold tracking-[0.3em] uppercase mb-4">
            Stay In The Loop
          </p>
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-3">
            Get <span className="text-gradient-gold">Exclusive</span> Offers
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed max-w-md mx-auto">
            Drop your email to receive VIP bonus drops, free spins, and early access to new promotions.
          </p>
        </div>

        {/* Form / Success State */}
        {formState === 'success' ? (
          <div className="glass-panel rounded-lg border border-accent-green/20 p-8 text-center animate-scale-in">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-accent-green/10 rounded-full border border-accent-green/20">
                <CheckCircle className="w-8 h-8 text-accent-green" />
              </div>
            </div>
            <h3 className="text-white font-bold text-lg mb-2">You are in!</h3>
            <p className="text-gray-400 text-sm">
              Watch your inbox for exclusive bonus drops and VIP offers.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="glass-panel rounded-lg border border-white/5 p-6 md:p-8 space-y-4">
            {/* Email */}
            <div>
              <label htmlFor="lead-email" className="block text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold mb-2">
                Email Address <span className="text-brand-gold">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                <input
                  id="lead-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (formState === 'error') setFormState('idle');
                  }}
                  placeholder="you@example.com"
                  required
                  className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-sm text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-brand-gold/40 focus:ring-1 focus:ring-brand-gold/20 transition-all duration-300"
                />
              </div>
            </div>

            {/* Telegram */}
            <div>
              <label htmlFor="lead-telegram" className="block text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold mb-2">
                Telegram Handle <span className="text-gray-700">(optional)</span>
              </label>
              <div className="relative">
                <Send className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                <input
                  id="lead-telegram"
                  type="text"
                  value={telegram}
                  onChange={(e) => setTelegram(e.target.value)}
                  placeholder="@username"
                  className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-sm text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-brand-gold/40 focus:ring-1 focus:ring-brand-gold/20 transition-all duration-300"
                />
              </div>
            </div>

            {/* Error */}
            {formState === 'error' && errorMsg && (
              <p className="text-red-400 text-xs font-medium">{errorMsg}</p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={formState === 'submitting'}
              onMouseEnter={playHover}
              className="group relative w-full py-4 bg-gradient-to-r from-brand-gold to-[#d4922e] text-black rounded-sm font-black text-sm tracking-[0.1em] hover:from-brand-gold-light hover:to-brand-gold transition-all duration-500 flex items-center justify-center gap-3 shadow-[0_5px_25px_rgba(200,117,42,0.4)] overflow-hidden disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:animate-shimmer"></div>
              {formState === 'submitting' ? (
                <>
                  <Loader2 className="w-4 h-4 relative z-10 animate-spin" />
                  <span className="relative z-10">SUBMITTING...</span>
                </>
              ) : (
                <>
                  <Mail className="w-4 h-4 relative z-10" />
                  <span className="relative z-10">GET EXCLUSIVE OFFERS</span>
                </>
              )}
            </button>

            <p className="text-[10px] text-gray-600 text-center">
              No spam. Unsubscribe anytime. We respect your privacy.
            </p>
          </form>
        )}
      </div>
    </section>
  );
};

export default LeadCapture;
