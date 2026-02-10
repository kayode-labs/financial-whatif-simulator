// Financial calculation utilities

/**
 * Extract the first number from a text string
 */
export function extractNumber(text) {
  const match = text.match(/[\d,]+(?:\.\d+)?/);
  return match ? parseFloat(match[0].replace(/,/g, '')) : null;
}

/**
 * Calculate compound interest with monthly contributions
 */
export function calculateCompoundInterest(principal, monthlyContribution, annualRate, years) {
  const monthlyRate = annualRate / 12 / 100;
  const months = years * 12;
  
  // Future value of initial principal
  const fvPrincipal = principal * Math.pow(1 + monthlyRate, months);
  
  // Future value of monthly contributions
  let fvContributions = 0;
  if (monthlyRate > 0) {
    fvContributions = monthlyContribution * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
  } else {
    fvContributions = monthlyContribution * months;
  }
  
  const total = fvPrincipal + fvContributions;
  const totalInvested = principal + (monthlyContribution * months);
  const gains = total - totalInvested;
  
  return {
    total: Math.round(total * 100) / 100,
    invested: Math.round(totalInvested * 100) / 100,
    gains: Math.round(gains * 100) / 100,
  };
}

/**
 * Calculate debt payoff timeline and total interest
 */
export function calculateDebtPayoff(principal, annualRate, monthlyPayment) {
  const monthlyRate = annualRate / 12 / 100;
  
  let balance = principal;
  let months = 0;
  let totalInterest = 0;
  
  while (balance > 0.01 && months < 600) {
    const interest = balance * monthlyRate;
    const principalPayment = monthlyPayment - interest;
    
    if (principalPayment <= 0) {
      return null; // Payment too small to ever pay off
    }
    
    balance -= principalPayment;
    totalInterest += interest;
    months++;
    
    if (balance < 0) {
      totalInterest += balance * monthlyRate;
      balance = 0;
    }
  }
  
  const years = months / 12;
  const totalPaid = principal + totalInterest;
  
  return {
    months: Math.round(months),
    years: Math.round(years * 10) / 10,
    totalInterest: Math.round(totalInterest * 100) / 100,
    totalPaid: Math.round(totalPaid * 100) / 100,
  };
}

/**
 * Generate timeline data for savings growth
 */
export function generateSavingsTimeline(monthly, rate, maxYears = 20) {
  const timeline = [];
  
  for (let year = 1; year <= maxYears; year++) {
    const result = calculateCompoundInterest(0, monthly, rate, year);
    timeline.push({
      year,
      total: result.total,
      invested: result.invested,
      gains: result.gains,
    });
  }
  
  return timeline;
}

/**
 * Generate debt payoff timeline
 */
export function generateDebtTimeline(principal, rate, monthlyPayment) {
  const monthlyRate = rate / 12 / 100;
  const timeline = [];
  
  let balance = principal;
  let month = 0;
  let totalInterest = 0;
  
  // Generate data points every 6 months
  while (balance > 0.01 && month < 600) {
    const interest = balance * monthlyRate;
    const principalPayment = monthlyPayment - interest;
    
    if (principalPayment <= 0) break;
    
    balance -= principalPayment;
    totalInterest += interest;
    month++;
    
    if (month % 6 === 0 || balance <= 0) {
      timeline.push({
        month,
        balance: Math.max(0, Math.round(balance * 100) / 100),
        totalInterest: Math.round(totalInterest * 100) / 100,
        percentPaid: Math.round(((principal - balance) / principal) * 100),
      });
    }
    
    if (balance < 0) balance = 0;
  }
  
  return timeline;
}

/**
 * Main scenario processor - determines type and generates outcomes
 */
export function analyzeScenario(scenario) {
  const scenarioLower = scenario.toLowerCase();
  const amount = extractNumber(scenario);
  
  // SAVINGS SCENARIO
  if (scenarioLower.includes('save') || scenarioLower.includes('saving') || 
      scenarioLower.includes('monthly') || scenarioLower.includes('per month')) {
    const monthly = amount || 500;
    
    const calc5yr = calculateCompoundInterest(0, monthly, 5.0, 5);
    const calc10yr = calculateCompoundInterest(0, monthly, 5.0, 10);
    const calc20yr = calculateCompoundInterest(0, monthly, 5.0, 20);
    const calcHigh = calculateCompoundInterest(0, monthly, 7.5, 20);
    
    return {
      type: 'savings',
      confidence: 0.87,
      analysis: `Analyzed savings trajectory with £${monthly}/month at a conservative 5% annual return.`,
      outcomes: [
        {
          id: 1,
          type: 'Positive',
          title: '20-Year Wealth Building',
          probability: 75,
          description: `In 20 years, you could have £${calc20yr.total.toLocaleString()} (£${calc20yr.gains.toLocaleString()} in gains).`,
          risk: 'Inflation may reduce purchasing power.',
          data: {
            labels: ['5 Years', '10 Years', '20 Years'],
            values: [calc5yr.total, calc10yr.total, calc20yr.total],
          },
        },
        {
          id: 2,
          type: 'Neutral',
          title: 'Medium-Term Growth',
          probability: 85,
          description: `After 10 years: £${calc10yr.total.toLocaleString()} total with £${calc10yr.gains.toLocaleString()} from compound interest.`,
          risk: 'Market fluctuations may temporarily reduce value.',
        },
        {
          id: 3,
          type: 'Alternative',
          title: 'High-Yield Strategy',
          probability: 60,
          description: `Higher-yield investments (7-8% return) could yield £${calcHigh.total.toLocaleString()} in 20 years.`,
          risk: 'Higher returns mean higher risk and volatility.',
        },
      ],
      timeline: generateSavingsTimeline(monthly, 5.0, 20),
    };
  }
  
  // DEBT SCENARIO
  if (scenarioLower.includes('debt') || scenarioLower.includes('loan') || 
      scenarioLower.includes('pay off') || scenarioLower.includes('payoff') || 
      scenarioLower.includes('owe')) {
    const debt = amount || 10000;
    const payment = scenarioLower.includes('pay') && scenario.split('pay')[1] 
      ? extractNumber(scenario.split('pay')[1]) 
      : debt * 0.05;
    
    const result = calculateDebtPayoff(debt, 18.0, payment);
    const fasterResult = calculateDebtPayoff(debt, 18.0, payment * 1.5);
    
    if (!result) {
      return null;
    }
    
    return {
      type: 'debt',
      confidence: 0.91,
      analysis: `Analyzed payoff strategy for £${debt.toLocaleString()} at 18% APR with £${payment.toLocaleString()}/month payments.`,
      outcomes: [
        {
          id: 1,
          type: 'Negative',
          title: 'Standard Payoff Timeline',
          probability: 80,
          description: `Paying £${payment.toLocaleString()}/month → debt-free in ${result.years} years, but pay £${result.totalInterest.toLocaleString()} in interest.`,
          risk: 'Long repayment period increases total cost significantly.',
        },
        {
          id: 2,
          type: 'Positive',
          title: 'Accelerated Payoff',
          probability: 65,
          description: `Increase to £${Math.round(payment * 1.5).toLocaleString()}/month → debt-free in ${fasterResult.years} years, save £${Math.round(result.totalInterest - fasterResult.totalInterest).toLocaleString()} in interest!`,
          risk: 'Requires tighter budget discipline.',
        },
        {
          id: 3,
          type: 'Alternative',
          title: 'Balance Transfer Strategy',
          probability: 55,
          description: 'Transfer to 0% APR card could save thousands in interest if paid during promotional period.',
          risk: 'Transfer fees and strict payment deadlines.',
        },
      ],
      timeline: generateDebtTimeline(debt, 18.0, payment),
    };
  }
  
  // INVESTMENT SCENARIO
  if (scenarioLower.includes('invest') || scenarioLower.includes('investment') || 
      scenarioLower.includes('stocks') || scenarioLower.includes('crypto') || 
      scenarioLower.includes('portfolio')) {
    const initial = amount || 5000;
    
    const conservative = calculateCompoundInterest(initial, 0, 5.0, 10);
    const moderate = calculateCompoundInterest(initial, 0, 8.0, 10);
    const aggressive = calculateCompoundInterest(initial, 0, 12.0, 10);
    
    return {
      type: 'investment',
      confidence: 0.82,
      analysis: `Modeled £${initial.toLocaleString()} across risk profiles over 10 years.`,
      outcomes: [
        {
          id: 1,
          type: 'Positive',
          title: 'Aggressive Growth',
          probability: 45,
          description: `12% return → £${aggressive.total.toLocaleString()} (£${aggressive.gains.toLocaleString()} profit). High risk, high reward.`,
          risk: 'Significant volatility and potential losses.',
          data: {
            labels: ['Conservative', 'Moderate', 'Aggressive'],
            values: [conservative.total, moderate.total, aggressive.total],
          },
        },
        {
          id: 2,
          type: 'Neutral',
          title: 'Balanced Portfolio',
          probability: 70,
          description: `8% return → £${moderate.total.toLocaleString()} (£${moderate.gains.toLocaleString()} profit). Balanced risk-reward.`,
          risk: 'Moderate market fluctuations expected.',
        },
        {
          id: 3,
          type: 'Alternative',
          title: 'Conservative Strategy',
          probability: 85,
          description: `5% return → £${conservative.total.toLocaleString()} (£${conservative.gains.toLocaleString()} profit). Stable returns.`,
          risk: 'May underperform inflation in some periods.',
        },
      ],
    };
  }
  
  // PURCHASE SCENARIO
  if (scenarioLower.includes('buy') || scenarioLower.includes('purchase') || 
      scenarioLower.includes('car') || scenarioLower.includes('house') || 
      scenarioLower.includes('home')) {
    const price = amount || 25000;
    const downPayment = price * 0.20;
    const loanAmount = price - downPayment;
    const monthlyLoan = (loanAmount * (0.06 / 12)) / (1 - Math.pow(1 + 0.06 / 12, -60));
    const monthsToSave = Math.ceil(price / 800);
    
    return {
      type: 'purchase',
      confidence: 0.85,
      analysis: `Analyzed £${price.toLocaleString()} purchase: financing vs. saving.`,
      outcomes: [
        {
          id: 1,
          type: 'Negative',
          title: 'Finance with Loan',
          probability: 70,
          description: `£${downPayment.toLocaleString()} down + £${Math.round(monthlyLoan).toLocaleString()}/month × 5 years. Total: £${Math.round(downPayment + monthlyLoan * 60).toLocaleString()}`,
          risk: `Pay £${Math.round((downPayment + monthlyLoan * 60) - price).toLocaleString()} extra in interest.`,
        },
        {
          id: 2,
          type: 'Positive',
          title: 'Save Then Buy',
          probability: 60,
          description: `Save £800/month → own in ${monthsToSave} months with no debt.`,
          risk: 'Delayed gratification, prices may rise.',
        },
        {
          id: 3,
          type: 'Alternative',
          title: 'Hybrid Approach',
          probability: 75,
          description: `Save for 40-50% down payment → reduce monthly to ~£${Math.round(monthlyLoan * 0.7).toLocaleString()}.`,
          risk: 'Moderate wait, balanced benefits.',
        },
      ],
    };
  }
  
  // GENERAL SCENARIO
  return {
    type: 'general',
    confidence: 0.75,
    analysis: 'General financial scenario analyzed. Try specific questions about savings, debt, investments, or purchases for detailed insights.',
    outcomes: [
      {
        id: 1,
        type: 'Positive',
        title: 'Potential Upside',
        probability: 60,
        description: 'Well-planned financial decisions typically lead to positive outcomes.',
        risk: 'Requires consistent execution and discipline.',
      },
      {
        id: 2,
        type: 'Neutral',
        title: 'Moderate Path',
        probability: 70,
        description: 'A balanced approach yields steady progress over time.',
        risk: 'May require patience for results.',
      },
      {
        id: 3,
        type: 'Alternative',
        title: 'Explore Options',
        probability: 55,
        description: 'Consider multiple alternatives before committing to best financial fit.',
        risk: 'Analysis paralysis can delay action.',
      },
    ],
  };
}

/**
 * Get contextual tips based on outcome
 */
export function getTips(outcome) {
  const title = outcome.title.toLowerCase();
  
  if (title.includes('wealth') || title.includes('growth') || title.includes('savings')) {
    return [
      'Start small and increase contributions as your income grows',
      'Automate your savings to remove the temptation to spend',
      'Take advantage of employer matching in retirement accounts',
      'Review and rebalance your portfolio annually',
      'Keep a long-term perspective and avoid panic selling',
    ];
  }
  
  if (title.includes('debt') || title.includes('payoff') || title.includes('loan')) {
    return [
      'Pay more than the minimum whenever possible to save on interest',
      'Focus on highest-interest debts first (avalanche method)',
      'Consider balance transfer offers for credit card debt',
      'Create a strict budget to free up extra payment money',
      'Avoid taking on new debt while paying off existing balances',
    ];
  }
  
  if (title.includes('invest') || title.includes('portfolio') || title.includes('stocks')) {
    return [
      'Diversify across different sectors and asset classes',
      'Consider low-cost index funds for long-term growth',
      "Don't try to time the market - stay invested",
      'Keep 3-6 months expenses in emergency fund before aggressive investing',
      'Rebalance your portfolio annually to maintain target allocation',
    ];
  }
  
  if (title.includes('purchase') || title.includes('buy') || title.includes('finance')) {
    return [
      'Calculate total cost of ownership, not just monthly payments',
      'Save for a larger down payment to reduce interest charges',
      'Compare multiple financing options before deciding',
      'Consider buying used or certified pre-owned to save significantly',
      'Factor in maintenance, insurance, and depreciation costs',
    ];
  }
  
  return [
    'Research thoroughly before making major financial decisions',
    'Consult with a financial advisor for personalized guidance',
    'Start with small tests before committing fully',
    'Build an emergency fund to handle unexpected outcomes',
    'Track your progress and adjust strategy as needed',
  ];
}
