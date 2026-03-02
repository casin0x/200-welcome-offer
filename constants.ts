import { FaqItem, WelcomeTier } from './types';

export const WELCOME_TIERS: WelcomeTier[] = [
  { tier: 1, deposit: 25, wager: 150, reward: 50 },
  { tier: 2, deposit: 50, wager: 300, reward: 100 },
  { tier: 3, deposit: 75, wager: 450, reward: 150 },
  { tier: 4, deposit: 100, wager: 600, reward: 200 },
];

export const WELCOME_FAQ: FaqItem[] = [
  {
    question: 'What is the 200% Welcome Bonus?',
    answer: 'Our 200% Welcome Bonus rewards your first deposit with up to $200 in bonus funds. Choose from 4 tiers — deposit $25, $50, $75, or $100 — and receive a 200% match after hitting the wager target. The bonus is credited to your account once the requirement is met.',
  },
  {
    question: 'What is the minimum deposit to qualify?',
    answer: 'The minimum deposit to qualify is $25 USD (or equivalent in crypto) at Tier 1. Each tier has a fixed deposit amount: $25, $50, $75, or $100. Your deposit amount determines which tier and reward you unlock.',
  },
  {
    question: 'What is the maximum bonus I can receive?',
    answer: 'The maximum bonus is $200 at Tier 4 ($100 deposit). The 4 reward levels are: $50 (Tier 1), $100 (Tier 2), $150 (Tier 3), and $200 (Tier 4). Each tier has a fixed reward — pick the tier that fits your budget.',
  },
  {
    question: 'What are the wagering requirements?',
    answer: 'Each tier has its own wager target: Tier 1 ($25 deposit) requires $150 in wagers, Tier 2 ($50) requires $300, Tier 3 ($75) requires $450, and Tier 4 ($100) requires $600. Once you hit the target, your bonus reward is unlocked. Slots contribute 100%, table games contribute 20%.',
  },
  {
    question: 'Which games can I play with the bonus?',
    answer: 'You can use your welcome bonus on all games including slots, live casino, table games, and crash games. Slots contribute 100% toward wagering requirements, while table games and live casino contribute 20%.',
  },
  {
    question: 'Which cryptocurrencies do you accept?',
    answer: 'We accept Bitcoin (BTC), Ethereum (ETH), Tether (USDT), USD Coin (USDC), Tron (TRX), and Dogecoin (DOGE). All deposits are credited instantly and all payouts are processed with no delays.',
  },
  {
    question: 'How fast are withdrawals?',
    answer: 'All crypto withdrawals are processed instantly — no questions asked, no holding periods. Once you meet the wagering requirement for your tier, your reward is yours to withdraw immediately.',
  },
  {
    question: 'Can I combine this with the VIP program?',
    answer: 'Absolutely. Your welcome bonus play counts toward your VIP tier progression. Every wager you make — including bonus wagers — earns you rakeback, cashback, and moves you up the VIP ladder. It is the best way to jumpstart your VIP journey.',
  },
  {
    question: 'Is KYC required?',
    answer: 'No KYC is required for transactions under $10,000 USD. We operate on a crypto-first, privacy-respecting model. Larger withdrawals may require basic verification per standard compliance.',
  },
  {
    question: 'How long do I have to claim the bonus?',
    answer: 'The 200% Welcome Bonus must be claimed on your first deposit. Once your account is created, choose your tier ($25 to $100) and make your first deposit — no promo code needed. The bonus funds expire after 30 days if wagering requirements are not met.',
  },
];
