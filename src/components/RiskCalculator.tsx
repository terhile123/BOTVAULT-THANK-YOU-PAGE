import React, { useState } from 'react';
import { Calculator, Shield, TrendingUp, Info, Zap, AlertCircle } from 'lucide-react';

export const RiskCalculator: React.FC = () => {
  const [balance, setBalance] = useState<number>(2500);
  const [pair, setPair] = useState<string>('EURUSD');
  const [leverage, setLeverage] = useState<number>(200);
  const [riskProfile, setRiskProfile] = useState<'conservative' | 'moderate' | 'aggressive'>('moderate');

  // Calculation parameters
  const riskPercentages = {
    conservative: 0.005, // 0.5%
    moderate: 0.015,     // 1.5%
    aggressive: 0.03,    // 3.0%
  };

  const pipValues: Record<string, { pipValuePerStandardLot: number; defaultStopLossPips: number }> = {
    EURUSD: { pipValuePerStandardLot: 10, defaultStopLossPips: 25 },
    GBPUSD: { pipValuePerStandardLot: 10, defaultStopLossPips: 30 },
    USDJPY: { pipValuePerStandardLot: 9.1, defaultStopLossPips: 35 },
    XAUUSD: { pipValuePerStandardLot: 10, defaultStopLossPips: 50 }, // Gold ($0.10 per pip)
    AUDUSD: { pipValuePerStandardLot: 10, defaultStopLossPips: 25 },
  };

  const selectedPairData = pipValues[pair] || pipValues['EURUSD'];
  const maxRiskAmount = balance * riskPercentages[riskProfile];
  const calculatedLotSize = Number(
    (maxRiskAmount / (selectedPairData.defaultStopLossPips * selectedPairData.pipValuePerStandardLot)).toFixed(2)
  );
  const safeLotSize = Math.max(0.01, calculatedLotSize);

  return (
    <section className="py-14 sm:py-20 bg-[#090D14] border-t border-gray-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive Setup Tool</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            BotVaultFX Lot Size & Risk Calculator
          </h2>
          <p className="mt-2 text-sm sm:text-base text-gray-400">
            Configure your trading account parameters now so you can plug in the exact lot sizes as soon as your EA arrives.
          </p>
        </div>

        {/* Main Tool Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#0E1420] border border-gray-800 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl">
          
          {/* Controls Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Account Balance */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs sm:text-sm font-semibold text-gray-200">
                  Account Starting Balance (USD)
                </label>
                <span className="text-base font-mono font-bold text-emerald-400">
                  ${balance.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min={200}
                max={50000}
                step={100}
                value={balance}
                onChange={(e) => setBalance(Number(e.target.value))}
                className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-[11px] font-mono text-gray-500 mt-1">
                <span>$200 (Cent)</span>
                <span>$10,000</span>
                <span>$50,000+</span>
              </div>
            </div>

            {/* Trading Pair Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-gray-200 mb-2">
                  Target Trading Instrument
                </label>
                <select
                  value={pair}
                  onChange={(e) => setPair(e.target.value)}
                  className="w-full bg-[#080C14] border border-gray-700/80 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-mono text-white focus:outline-none focus:border-emerald-500 transition-colors"
                >
                  <option value="EURUSD">EUR / USD (Forex Major)</option>
                  <option value="GBPUSD">GBP / USD (Forex Major)</option>
                  <option value="USDJPY">USD / JPY (Forex Major)</option>
                  <option value="XAUUSD">XAU / USD (Gold Spot)</option>
                  <option value="AUDUSD">AUD / USD (Forex Major)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold text-gray-200 mb-2">
                  Account Leverage
                </label>
                <select
                  value={leverage}
                  onChange={(e) => setLeverage(Number(e.target.value))}
                  className="w-full bg-[#080C14] border border-gray-700/80 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-mono text-white focus:outline-none focus:border-emerald-500 transition-colors"
                >
                  <option value={100}>1:100 (Conservative)</option>
                  <option value={200}>1:200 (Recommended)</option>
                  <option value={500}>1:500 (High Leverage)</option>
                </select>
              </div>
            </div>

            {/* Risk Profile Selector */}
            <div>
              <label className="block text-xs sm:text-sm font-semibold text-gray-200 mb-2.5">
                BotVaultFX Risk Profile Preset
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { key: 'conservative', label: 'Conservative', pct: '0.5%', desc: 'Low Drawdown' },
                  { key: 'moderate', label: 'Balanced', pct: '1.5%', desc: 'Recommended' },
                  { key: 'aggressive', label: 'Aggressive', pct: '3.0%', desc: 'High Growth' },
                ].map((item) => (
                  <button
                    key={item.key}
                    onClick={() => setRiskProfile(item.key as any)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      riskProfile === item.key
                        ? 'bg-emerald-500/15 border-emerald-500 text-white shadow-lg shadow-emerald-500/10'
                        : 'bg-[#080C14] border-gray-800 text-gray-400 hover:border-gray-700'
                    }`}
                  >
                    <div className="font-bold text-xs sm:text-sm flex items-center justify-between">
                      <span>{item.label}</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                        {item.pct}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-400 mt-1">{item.desc}</p>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Results Column */}
          <div className="lg:col-span-5 bg-[#080C14] border border-gray-800/90 rounded-2xl p-6 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between border-b border-gray-800/80 pb-3">
                <span className="text-xs font-mono uppercase text-gray-400">Calculated EA Parameters</span>
                <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5" />
                  BotVaultFX Preset
                </span>
              </div>

              <div className="mt-6 space-y-4">
                
                {/* Main Lot Size Display */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-950/60 to-gray-900 border border-emerald-500/40 text-center">
                  <span className="text-xs uppercase text-emerald-300 font-mono tracking-wider">Recommended Starting Lot Size</span>
                  <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono mt-1">
                    {safeLotSize} <span className="text-lg text-emerald-400">Lots</span>
                  </div>
                  <p className="text-[11px] text-gray-400 mt-1">
                    Set `FixLot` or `AutoLotRisk` = {riskPercentages[riskProfile] * 100}% in BotVaultFX inputs.
                  </p>
                </div>

                {/* Sub Metrics */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-gray-900 border border-gray-800">
                    <span className="text-gray-400 block text-[11px]">Max Risk Per Trade</span>
                    <span className="font-mono font-bold text-white text-base">${maxRiskAmount.toFixed(2)}</span>
                  </div>

                  <div className="p-3 rounded-lg bg-gray-900 border border-gray-800">
                    <span className="text-gray-400 block text-[11px]">Stop Loss Distance</span>
                    <span className="font-mono font-bold text-white text-base">{selectedPairData.defaultStopLossPips} Pips</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Safeguard Note */}
            <div className="p-3.5 rounded-xl bg-gray-900/80 border border-gray-800 flex items-start gap-2.5 text-xs text-gray-300">
              <Shield className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <p>
                <strong>Built-in Equity Protection:</strong> BotVaultFX includes automatic drawdown stop features that protect your balance from extreme market volatility.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
