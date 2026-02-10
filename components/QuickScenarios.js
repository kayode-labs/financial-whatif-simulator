'use client';

import { motion } from 'framer-motion';
import { PiggyBank, CreditCard, TrendingUp, ShoppingCart } from 'lucide-react';

const scenarios = [
  {
    icon: PiggyBank,
    title: 'Savings Growth',
    description: 'Monthly savings analysis',
    prompt: 'What if I save £500 per month for 10 years?',
    color: 'from-green-500 to-emerald-500',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/30',
  },
  {
    icon: CreditCard,
    title: 'Debt Payoff',
    description: 'Calculate payoff timeline',
    prompt: 'What if I have £10,000 in debt and pay £500 monthly?',
    color: 'from-red-500 to-rose-500',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/30',
  },
  {
    icon: TrendingUp,
    title: 'Investment',
    description: 'Portfolio growth scenarios',
    prompt: 'What if I invest £5000 in stocks?',
    color: 'from-purple-500 to-violet-500',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/30',
  },
  {
    icon: ShoppingCart,
    title: 'Major Purchase',
    description: 'Finance vs save analysis',
    prompt: 'What if I buy a £25,000 car?',
    color: 'from-orange-500 to-amber-500',
    bgColor: 'bg-orange-500/10',
    borderColor: 'border-orange-500/30',
  },
];

export default function QuickScenarios({ onSelect }) {
  return (
    <div className="max-w-6xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {scenarios.map((scenario, index) => (
          <motion.button
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onSelect(scenario.prompt)}
            className={`group relative glass-hover ${scenario.bgColor} border ${scenario.borderColor} rounded-2xl p-6 text-left transition-all duration-300`}
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${scenario.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              <scenario.icon className="w-6 h-6 text-white" />
            </div>
            
            <h3 className="font-bold text-lg mb-1 group-hover:text-primary-400 transition-colors">
              {scenario.title}
            </h3>
            
            <p className="text-sm text-white/60 group-hover:text-white/80 transition-colors">
              {scenario.description}
            </p>

            {/* Hover effect */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${scenario.color} opacity-10`}></div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
