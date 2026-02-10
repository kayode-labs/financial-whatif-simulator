'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Sparkles } from 'lucide-react';

export default function ScenarioInput({ onAnalyze, isAnalyzing }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !isAnalyzing) {
      onAnalyze(input);
    }
  };

  const examplePrompts = [
    'What if I save £500 per month for 10 years?',
    'What if I invest £10,000 in stocks?',
    'What if I pay off £8,000 debt at £400/month?',
  ];

  const handleExampleClick = (prompt) => {
    setInput(prompt);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-gold-500/20 rounded-2xl blur-xl"></div>
          
          <div className="relative glass border-2 border-white/10 rounded-2xl p-2 focus-within:border-primary-500/50 transition-all">
            <div className="flex items-center gap-3">
              <div className="pl-4">
                <Sparkles className={`w-5 h-5 ${isAnalyzing ? 'text-primary-400 animate-pulse' : 'text-white/40'}`} />
              </div>
              
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g., What if I save £300 monthly for 5 years?"
                className="flex-1 bg-transparent text-white placeholder-white/40 outline-none py-4 text-lg"
                disabled={isAnalyzing}
              />
              
              <button
                type="submit"
                disabled={!input.trim() || isAnalyzing}
                className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isAnalyzing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <span>Simulate</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Example prompts */}
        <div className="flex flex-wrap gap-2 justify-center">
          <span className="text-sm text-white/40">Try:</span>
          {examplePrompts.map((prompt, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleExampleClick(prompt)}
              className="text-sm px-3 py-1 glass-hover rounded-full text-white/70 hover:text-white transition-colors"
            >
              {prompt.split('?')[0].replace('What if I ', '')}
            </button>
          ))}
        </div>
      </form>

      {/* Loading animation */}
      {isAnalyzing && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 text-center"
        >
          <div className="inline-flex items-center gap-3 glass px-6 py-3 rounded-full">
            <div className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 bg-primary-400 rounded-full"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                />
              ))}
            </div>
            <span className="text-sm text-white/60">AI is analyzing your scenario...</span>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
