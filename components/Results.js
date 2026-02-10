'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Activity, AlertTriangle, Lightbulb, TrendingUp, X } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { getTips } from '@/lib/calculations';

const scenarioIcons = {
  savings: '💰',
  debt: '💳',
  investment: '📈',
  purchase: '🚗',
  general: '💡',
};

const scenarioLabels = {
  savings: 'Savings Scenario',
  debt: 'Debt Payoff Scenario',
  investment: 'Investment Scenario',
  purchase: 'Purchase Analysis',
  general: 'General Financial Scenario',
};

const outcomeColors = {
  Positive: { bg: 'bg-green-500/10', border: 'border-green-500/30', text: 'text-green-400', gradient: 'from-green-500 to-emerald-500' },
  Negative: { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400', gradient: 'from-red-500 to-rose-500' },
  Neutral: { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-400', gradient: 'from-blue-500 to-cyan-500' },
  Alternative: { bg: 'bg-orange-500/10', border: 'border-orange-500/30', text: 'text-orange-400', gradient: 'from-orange-500 to-amber-500' },
};

function TipsModal({ outcome, onClose }) {
  const tips = getTips(outcome);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="glass border border-white/20 rounded-3xl p-8 max-w-lg w-full max-h-[80vh] overflow-y-auto custom-scrollbar"
      >
        <div className="flex items-start justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold mb-2">💡 Smart Tips</h3>
            <p className="text-white/60">{outcome.title}</p>
          </div>
          <button
            onClick={onClose}
            className="glass-hover p-2 rounded-xl transition-all hover:rotate-90"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          {tips.map((tip, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-3 glass-hover rounded-xl p-4"
            >
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-primary-500 to-gold-500 flex items-center justify-center text-xs font-bold">
                {i + 1}
              </div>
              <p className="text-white/80">{tip}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function OutcomeCard({ outcome, index }) {
  const [showTips, setShowTips] = useState(false);
  const colors = outcomeColors[outcome.type] || outcomeColors.Neutral;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className={`card-hover ${colors.bg} border ${colors.border} relative overflow-hidden`}
      >
        {/* Gradient accent */}
        <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${colors.gradient}`}></div>

        <div className="relative">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-1">{outcome.title}</h3>
              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${colors.bg} border ${colors.border} text-sm font-semibold ${colors.text}`}>
                <Activity className="w-3 h-3" />
                {outcome.probability}% Probable
              </div>
            </div>
          </div>

          <p className="text-white/70 mb-4 leading-relaxed">
            {outcome.description}
          </p>

          <div className={`flex items-start gap-2 ${colors.bg} border ${colors.border} rounded-xl p-3 mb-4`}>
            <AlertTriangle className={`w-4 h-4 ${colors.text} flex-shrink-0 mt-0.5`} />
            <div>
              <div className="text-xs font-semibold text-white/40 mb-1">Risk Factor</div>
              <div className="text-sm text-white/70">{outcome.risk}</div>
            </div>
          </div>

          <button
            onClick={() => setShowTips(true)}
            className="btn-secondary w-full flex items-center justify-center gap-2"
          >
            <Lightbulb className="w-4 h-4" />
            View Smart Tips
          </button>
        </div>
      </motion.div>

      {showTips && <TipsModal outcome={outcome} onClose={() => setShowTips(false)} />}
    </>
  );
}

function Chart({ data, type }) {
  if (type === 'savings' && data.timeline) {
    return (
      <div className="card">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary-400" />
          Savings Growth Over Time
        </h3>
        
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data.timeline}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
            <XAxis 
              dataKey="year" 
              stroke="#ffffff40"
              label={{ value: 'Years', position: 'insideBottom', offset: -5, fill: '#ffffff60' }}
            />
            <YAxis 
              stroke="#ffffff40"
              tickFormatter={(value) => `£${(value / 1000).toFixed(0)}k`}
              label={{ value: 'Amount (£)', angle: -90, position: 'insideLeft', fill: '#ffffff60' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0a0e27',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
                padding: '12px',
              }}
              labelStyle={{ color: '#ffffff', marginBottom: '8px' }}
              formatter={(value) => [`£${value.toLocaleString()}`, '']}
            />
            <Line 
              type="monotone" 
              dataKey="total" 
              stroke="#00D9FF" 
              strokeWidth={3}
              dot={{ fill: '#00D9FF', r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line 
              type="monotone" 
              dataKey="invested" 
              stroke="#FFB800" 
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
        
        <div className="flex gap-4 mt-4 justify-center">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary-500"></div>
            <span className="text-sm text-white/60">Total Value</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gold-500"></div>
            <span className="text-sm text-white/60">Amount Invested</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'investment' && data.outcomes[0]?.data) {
    const chartData = data.outcomes[0].data.labels.map((label, i) => ({
      name: label,
      value: data.outcomes[0].data.values[i],
    }));

    return (
      <div className="card">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary-400" />
          Investment Strategy Comparison
        </h3>
        
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
            <XAxis dataKey="name" stroke="#ffffff40" />
            <YAxis 
              stroke="#ffffff40"
              tickFormatter={(value) => `£${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0a0e27',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
                padding: '12px',
              }}
              formatter={(value) => [`£${value.toLocaleString()}`, 'Portfolio Value']}
            />
            <Bar 
              dataKey="value" 
              fill="url(#colorGradient)"
              radius={[8, 8, 0, 0]}
            />
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00D9FF" stopOpacity={0.8}/>
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.8}/>
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }

  if (type === 'debt' && data.timeline) {
    return (
      <div className="card">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary-400" />
          Debt Payoff Progress
        </h3>
        
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data.timeline}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
            <XAxis 
              dataKey="month" 
              stroke="#ffffff40"
              label={{ value: 'Months', position: 'insideBottom', offset: -5, fill: '#ffffff60' }}
            />
            <YAxis 
              stroke="#ffffff40"
              tickFormatter={(value) => `${value}%`}
              label={{ value: 'Paid Off', angle: -90, position: 'insideLeft', fill: '#ffffff60' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0a0e27',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
                padding: '12px',
              }}
              formatter={(value) => [`${value}%`, 'Paid Off']}
            />
            <Line 
              type="monotone" 
              dataKey="percentPaid" 
              stroke="#10b981" 
              strokeWidth={3}
              dot={{ fill: '#10b981', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return null;
}

export default function Results({ data }) {
  const confidencePercent = Math.round(data.confidence * 100);

  return (
    <div className="space-y-8">
      {/* Header with scenario type and confidence */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="text-4xl">{scenarioIcons[data.type]}</div>
            <div>
              <div className="text-sm text-white/40 mb-1">Scenario Type</div>
              <div className="text-xl font-bold">{scenarioLabels[data.type]}</div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-sm text-white/40 mb-1">AI Confidence</div>
              <div className="text-2xl font-bold gradient-text font-[family-name:var(--font-outfit)]">
                {confidencePercent}%
              </div>
            </div>
            <div className="w-20 h-20 relative">
              <svg className="w-full h-full -rotate-90">
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  stroke="currentColor"
                  strokeWidth="6"
                  fill="none"
                  className="text-white/10"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  stroke="url(#confidence-gradient)"
                  strokeWidth="6"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 36}`}
                  strokeDashoffset={`${2 * Math.PI * 36 * (1 - data.confidence)}`}
                  strokeLinecap="round"
                  className="transition-all duration-1000"
                />
                <defs>
                  <linearGradient id="confidence-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00D9FF" />
                    <stop offset="100%" stopColor="#FFB800" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>

        <div className="mt-6 glass rounded-xl p-4">
          <p className="text-white/70 leading-relaxed">{data.analysis}</p>
        </div>
      </motion.div>

      {/* Outcomes grid */}
      <div>
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Activity className="w-6 h-6 text-primary-400" />
          Possible Outcomes
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.outcomes.map((outcome, index) => (
            <OutcomeCard key={outcome.id} outcome={outcome} index={index} />
          ))}
        </div>
      </div>

      {/* Chart */}
      {(data.timeline || (data.outcomes[0]?.data)) && (
        <Chart data={data} type={data.type} />
      )}
    </div>
  );
}
