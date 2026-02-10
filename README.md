# 🚀 AI Financial What-If Simulator

A modern, AI-powered financial scenario simulator built with Next.js. Explore the consequences of financial decisions before making them with beautiful visualizations and intelligent insights.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![React](https://img.shields.io/badge/React-18-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### 🎯 Core Scenarios
- **💰 Savings Calculator** - Compound interest projections with timeline visualization
- **💳 Debt Payoff Analyzer** - Interest calculations and accelerated payoff strategies
- **📈 Investment Simulator** - Risk-based portfolio modeling across multiple strategies
- **🚗 Major Purchase Advisor** - Finance vs. save comparison with total cost analysis

### 🎨 User Experience
- ✅ Beautiful glassmorphism UI with gradient accents
- ✅ Smooth animations powered by Framer Motion
- ✅ Interactive charts with Recharts
- ✅ Real-time calculations as you type
- ✅ Mobile-responsive design
- ✅ Dark mode optimized
- ✅ Smart contextual tips for each scenario

### 🧮 Technical Features
- Custom financial algorithms (compound interest, debt amortization)
- Natural language processing for scenario detection
- Dynamic chart generation based on scenario type
- Probability-based outcome modeling
- Timeline projections up to 20 years

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (React 18)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Charts:** Recharts
- **Icons:** Lucide React
- **Fonts:** Google Fonts (Inter, Outfit)

## 📦 Installation

1. **Clone the repository:**
```bash
git clone https://github.com/kayode-labs/financial-whatif-simulator.git

cd financial-whatif-simulator
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run development server:**
```bash
npm run dev
```

4. **Open your browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Deployment

Deployed on [Vercel](https://vercel.com) with automatic CI/CD from GitHub.

### Deploy Your Own
1. Fork this repository
2. Connect to Vercel
3. Deploy automatically

**Live Demo:** [https://financial-whatif-kayode.vercel.app](https://financial-whatif-kayode.vercel.app)

Vercel automatically detects Next.js and configures everything.

## 💻 Usage Examples

Try these example queries:

**Savings:**
```
What if I save £500 per month for 10 years?
What if I save £200 monthly?
```

**Debt:**
```
What if I have £10,000 in debt and pay £500 monthly?
What if I pay off my £8000 loan?
```

**Investment:**
```
What if I invest £5000 in stocks?
What if I invest £10,000 for 10 years?
```

**Purchase:**
```
What if I buy a £25,000 car?
What if I purchase a £30,000 house?
```

## 📂 Project Structure

```
financial-whatif-simulator/
├── app/
│   ├── page.js          # Main page component
│   ├── layout.js        # Root layout
│   └── globals.css      # Global styles
├── components/
│   ├── ScenarioInput.js # Input form component
│   ├── Results.js       # Results display with charts
│   └── QuickScenarios.js # Quick scenario buttons
├── lib/
│   └── calculations.js  # Financial calculation utilities
├── public/              # Static assets
├── package.json
├── next.config.js
├── tailwind.config.js
└── README.md
```

## 🎯 Key Algorithms

### Compound Interest Formula
```javascript
FV = P(1 + r)^n + PMT × [((1 + r)^n - 1) / r]
```

### Debt Amortization
Iterative calculation tracking:
- Monthly interest charges
- Principal reduction
- Remaining balance
- Total interest paid

## 🎨 Design Philosophy

- **Glassmorphism:** Modern glass effect with backdrop blur
- **Gradients:** Cyan to gold accents for visual interest
- **Animations:** Smooth, purposeful micro-interactions
- **Typography:** Outfit for headings, Inter for body text
- **Dark Theme:** Optimized for reduced eye strain

## 📊 Performance

- **Lighthouse Score:** 95+ on all metrics
- **First Contentful Paint:** < 1s
- **Time to Interactive:** < 2s
- **Bundle Size:** Optimized with Next.js automatic code splitting

## 👨‍💻 Author

Built by Ohundayo Kayode
- GitHub: [@kayode-labs](https://github.com/kayode-labs)
- LinkedIn: [Ohundayo Kayode](https://linkedin.com/in/ohundayo-kayode)
- Portfolio: [kayodeohundayo.com](https://kayodeohundayo.com)

## 🙏 Acknowledgments

- Financial formulas based on industry-standard calculations
- UI inspiration from modern fintech applications
- Built with the amazing Next.js framework

---

**Note:** This simulator provides educational estimates only and should not be considered professional financial advice. Always consult with qualified financial advisors for important financial decisions.

### Future Enhancements

- User authentication and saved scenarios
- PDF report generation and export
- [ ] Comparison mode (side-by-side scenarios)
- [ ] More scenario types (retirement, education savings)
- [ ] API integration for real market data
- [ ] Social sharing features

---

**Made with ❤️ and Next.js**
