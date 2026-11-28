import React, { useState } from 'react';
import { Calculator, Sparkles, DollarSign, Shield, Send, CheckCircle, BarChart2 } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid, PieChart, Pie, Cell } from 'recharts';
import { sendEmailNotification } from '../utils/emailService';

export const ZakatCalculatorPortal: React.FC = () => {
  const [cash, setCash] = useState<number>(5000);
  const [goldValue, setGoldValue] = useState<number>(3000);
  const [silverValue, setSilverValue] = useState<number>(500);
  const [businessAssets, setBusinessAssets] = useState<number>(2000);
  const [investments, setInvestments] = useState<number>(1000);
  const [liabilities, setLiabilities] = useState<number>(500);
  const [nisabThreshold, setNisabThreshold] = useState<number>(600); // Silver nisab benchmark approx
  const [calculationDone, setCalculationDone] = useState<boolean>(false);

  const totalAssets = cash + goldValue + silverValue + businessAssets + investments;
  const netWealth = Math.max(0, totalAssets - liabilities);
  const isEligible = netWealth >= nisabThreshold;
  const zakatDue = isEligible ? netWealth * 0.025 : 0;

  // Chart data for asset breakdown
  const assetPieData = [
    { name: 'Cash & Bank', value: cash, color: '#3b82f6' },
    { name: 'Gold', value: goldValue, color: '#f59e0b' },
    { name: 'Silver', value: silverValue, color: '#94a3b8' },
    { name: 'Business', value: businessAssets, color: '#10b981' },
    { name: 'Investments', value: investments, color: '#8b5cf6' },
  ].filter(item => item.value > 0);

  // Comparison bar chart data
  const comparisonData = [
    { category: 'Total Assets', amount: totalAssets },
    { category: 'Net Wealth', amount: netWealth },
    { category: 'Zakat Due (2.5%)', amount: zakatDue },
  ];

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setCalculationDone(true);
    sendEmailNotification({
      subject: 'Zakat Calculation Summary',
      message: `User calculated Zakat. Net Wealth: $${netWealth.toFixed(2)}, Zakat Due (2.5%): $${zakatDue.toFixed(2)} (Eligible: ${isEligible ? 'Yes' : 'No'})`
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/40 px-5 py-2 rounded-full text-emerald-300 text-xs font-bold shadow-lg">
          <Calculator className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span>Accurate Islamic Zakat Calculator & Visual Analytics</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Annual Zakat Calculator</h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          Calculate your annual Zakat precisely and view your asset breakdown charts and Zakat obligation instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Input Form */}
        <div className="lg:col-span-6 bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
          <h3 className="text-xl font-bold text-amber-300 flex items-center space-x-2">
            <DollarSign className="w-5 h-5 text-amber-400" />
            <span>Enter Your Wealth & Assets</span>
          </h3>

          <form onSubmit={handleCalculate} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Cash in Hand & Bank Accounts ($)</label>
              <input
                type="number"
                value={cash}
                onChange={(e) => setCash(Number(e.target.value))}
                className="w-full px-4 py-3 bg-slate-950 border border-emerald-900 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Gold Value ($)</label>
                <input
                  type="number"
                  value={goldValue}
                  onChange={(e) => setGoldValue(Number(e.target.value))}
                  className="w-full px-4 py-3 bg-slate-950 border border-emerald-900 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Silver Value ($)</label>
                <input
                  type="number"
                  value={silverValue}
                  onChange={(e) => setSilverValue(Number(e.target.value))}
                  className="w-full px-4 py-3 bg-slate-950 border border-emerald-900 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Business Merchandise / Inventory ($)</label>
                <input
                  type="number"
                  value={businessAssets}
                  onChange={(e) => setBusinessAssets(Number(e.target.value))}
                  className="w-full px-4 py-3 bg-slate-950 border border-emerald-900 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Investments & Shares ($)</label>
                <input
                  type="number"
                  value={investments}
                  onChange={(e) => setInvestments(Number(e.target.value))}
                  className="w-full px-4 py-3 bg-slate-950 border border-emerald-900 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-rose-400 mb-1">Liabilities & Short-Term Debts (-) ($)</label>
              <input
                type="number"
                value={liabilities}
                onChange={(e) => setLiabilities(Number(e.target.value))}
                className="w-full px-4 py-3 bg-slate-950 border border-rose-950 rounded-xl text-white text-xs focus:outline-none focus:border-rose-400"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-amber-600 text-white font-extrabold hover:from-emerald-500 hover:to-amber-500 shadow-xl shadow-emerald-600/30 transition-all text-xs uppercase tracking-wider flex items-center justify-center space-x-2"
            >
              <Calculator className="w-4 h-4" />
              <span>Calculate Annual Zakat</span>
            </button>
          </form>
        </div>

        {/* Right: Results Display & Summary */}
        <div className="lg:col-span-6 bg-slate-900 border border-amber-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col justify-between space-y-6">
          <div className="space-y-6">
            <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400 font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Zakat Calculation Results</h3>
                <p className="text-[10px] text-amber-400">Based on 2.5% rate upon reaching Nisab</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400">Total Assets</span>
                <span className="text-sm font-bold text-white">${totalAssets.toLocaleString()}</span>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400">Less Liabilities</span>
                <span className="text-sm font-bold text-rose-400">-${liabilities.toLocaleString()}</span>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400">Net Qualifying Wealth</span>
                <span className="text-sm font-bold text-cyan-300">${netWealth.toLocaleString()}</span>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400">Nisab Threshold Status</span>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${isEligible ? 'bg-emerald-950 text-emerald-300' : 'bg-slate-800 text-slate-400'}`}>
                  {isEligible ? 'Eligible (Above Nisab)' : 'Below Nisab'}
                </span>
              </div>
            </div>

            <div className="bg-gradient-to-r from-amber-500/20 to-emerald-500/20 border border-amber-500/50 p-6 rounded-2xl text-center space-y-2 shadow-lg">
              <p className="text-xs text-amber-300 uppercase tracking-widest font-bold">Annual Zakat Due (2.5%)</p>
              <p className="text-4xl font-extrabold text-amber-400">${zakatDue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 text-[11px] text-slate-500 flex items-center justify-between">
            <span>Results summary sent to sheikhabdulbasit585@gmail.com</span>
            <span className="text-emerald-400 font-semibold">100% Shariah Compliant</span>
          </div>
        </div>

      </div>

      {/* Visual Charts Section: Asset Breakdown & Zakat Obligation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
        
        {/* Chart 1: Asset Breakdown Bar Chart */}
        <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4">
          <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
            <BarChart2 className="w-4 h-4" />
            <span>Asset Breakdown Overview</span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={assetPieData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }} />
                <Bar dataKey="value" fill="#10b981" radius={[6, 6, 0, 0]} name="Value ($)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Net Wealth vs Zakat Obligation */}
        <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4">
          <div className="flex items-center space-x-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
            <BarChart2 className="w-4 h-4" />
            <span>Wealth vs Zakat Obligation</span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="category" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }} />
                <Bar dataKey="amount" fill="#f59e0b" radius={[6, 6, 0, 0]} name="Amount ($)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Zakat Beneficiaries (8 Categories - Surah At-Tawbah 9:60) */}
      <div className="bg-slate-900 border border-emerald-900/60 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        <h3 className="text-xl font-bold text-amber-300 flex items-center space-x-2">
          <Shield className="w-5 h-5 text-amber-400" />
          <span>8 Lawful Zakat Beneficiaries (Masarif - Surah At-Tawbah 9:60)</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
            <span className="text-amber-400 font-bold">1. Al-Fuqara (The Poor)</span>
            <p className="text-slate-400 text-[11px]">Those who lack basic necessities of life.</p>
          </div>
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
            <span className="text-amber-400 font-bold">2. Al-Masakin (The Needy)</span>
            <p className="text-slate-400 text-[11px]">Those in extreme need who cannot ask.</p>
          </div>
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
            <span className="text-amber-400 font-bold">3. Zakat Administrators</span>
            <p className="text-slate-400 text-[11px]">Those appointed to collect and distribute Zakat.</p>
          </div>
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
            <span className="text-amber-400 font-bold">4. Reconciliation of Hearts</span>
            <p className="text-slate-400 text-[11px]">New Muslims or those inclined towards Islam.</p>
          </div>
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
            <span className="text-amber-400 font-bold">5. Freeing Captives / Slaves</span>
            <p className="text-slate-400 text-[11px]">Helping people gain freedom from bondage.</p>
          </div>
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
            <span className="text-amber-400 font-bold">6. Al-Gharimin (Debtors)</span>
            <p className="text-slate-400 text-[11px]">Those overwhelmed by legitimate personal debts.</p>
          </div>
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
            <span className="text-amber-400 font-bold">7. Fisabilillah</span>
            <p className="text-slate-400 text-[11px]">In the cause of Allah, education, and charity.</p>
          </div>
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
            <span className="text-amber-400 font-bold">8. Ibn al-Sabil</span>
            <p className="text-slate-400 text-[11px]">Stranded travelers in need of assistance.</p>
          </div>
        </div>
      </div>

    </div>
  );
};
