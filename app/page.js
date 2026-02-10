'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, TrendingUp, CreditCard, PiggyBank, ShoppingCart, Lightbulb } from 'lucide-react';
import ScenarioInput from '@/components/ScenarioInput';
import Results from '@/components/Results';
import QuickScenarios from '@/components/QuickScenarios';
import { analyzeScenario } from '@/lib/calculations';

export default function Home() {
  const [results, setResults] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [simulationCount, setSimulationCount] = useState(0);

  const handleAnalyze = async (scenario) => {
    setIsAnalyzing(true);
    
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    const analysis = analyzeScenario(scenario);
    setResults(analysis);
    setSimulationCount(prev => prev + 1);
    setIsAnalyzing(false);
  };

  const handleQuickScenario = (scenario) => {
    handleAnalyze(scenario);
  };

  return (
    <div className="min-h-screen">
      {/* Background gradient effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Main content */}
      <div className="relative">
        {/* Header */}
        <header className="pt-12 pb-8 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary-500/30 mb-6">
                <Sparkles className="w-4 h-4 text-primary-400" />
                <span className="text-sm font-semibold text-primary-400">AI-Powered Financial Analysis</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold mb-4 font-[family-name:var(--font-outfit)]">
                <span className="gradient-text">Financial What-If</span>
                <br />
                <span className="text-white">Simulator</span>
              </h1>
              
              <p className="text-xl text-white/60 max-w-2xl mx-auto">
                Explore financial scenarios before making major decisions. Get AI-powered insights on savings, debt, investments, and purchases.
              </p>

              {/* Stats */}
              <div className="flex items-center justify-center gap-8 mt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text font-[family-name:var(--font-outfit)]">
                    {simulationCount}
                  </div>
                  <div className="text-sm text-white/40">Simulations Run</div>
                </div>
                <div className="w-px h-12 bg-white/10"></div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text font-[family-name:var(--font-outfit)]">
                    4
                  </div>
                  <div className="text-sm text-white/40">Scenario Types</div>
                </div>
                <div className="w-px h-12 bg-white/10"></div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text font-[family-name:var(--font-outfit)]">
                    AI
                  </div>
                  <div className="text-sm text-white/40">Powered Analysis</div>
                </div>
              </div>
            </motion.div>
          </div>
        </header>

        {/* Quick Scenarios */}
        <QuickScenarios onSelect={handleQuickScenario} />

        {/* Main input section */}
        <div className="max-w-4xl mx-auto px-6 py-12">
          <ScenarioInput onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
        </div>

        {/* Results section */}
        <AnimatePresence mode="wait">
          {results && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="max-w-7xl mx-auto px-6 pb-20"
            >
              <Results data={results} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty state */}
        {!results && !isAnalyzing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-4xl mx-auto px-6 py-20 text-center"
          >
            <div className="glass rounded-3xl p-12">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary-500/20 to-gold-500/20 flex items-center justify-center">
                <Lightbulb className="w-10 h-10 text-primary-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Ready to Simulate Your Financial Future?</h3>
              <p className="text-white/60 mb-8 max-w-lg mx-auto">
                Ask a financial "what-if" question or select a quick scenario above to get started with AI-powered insights.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
                {[
                  { icon: PiggyBank, label: 'Savings', color: 'from-green-500 to-emerald-500' },
                  { icon: CreditCard, label: 'Debt Payoff', color: 'from-red-500 to-rose-500' },
                  { icon: TrendingUp, label: 'Investments', color: 'from-purple-500 to-violet-500' },
                  { icon: ShoppingCart, label: 'Purchases', color: 'from-orange-500 to-amber-500' },
                ].map((item, i) => (
                  <div key={i} className="glass-hover rounded-xl p-4">
                    <div className={`w-12 h-12 mx-auto mb-2 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-sm font-semibold">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Footer */}
        <footer className="mt-20 py-8 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-6 text-center text-white/40 text-sm">
            <p>Built with Next.js, React, and Tailwind CSS • Educational purposes only • Not financial advice</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
