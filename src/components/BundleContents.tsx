import React, { useState } from 'react';
import { ShieldCheck, FileCode2, BookOpen, Settings2, LifeBuoy, Download, Check, Sparkles, FileText, ArrowUpRight } from 'lucide-react';

export const BundleContents: React.FC = () => {
  const [downloadedItem, setDownloadedItem] = useState<string | null>(null);

  const bundleItems = [
    {
      id: 'ea-file',
      title: 'Your Licensed BotVaultFX EA',
      badge: 'Core Software',
      icon: FileCode2,
      color: 'from-emerald-500 to-teal-600',
      description: 'Compiled .EX4 / .EX5 Expert Advisor executable with custom algorithmic risk engine, trailing stop logic, and automated multi-currency pair detection.',
      features: ['MetaTrader 4 (MT4) Compatible', 'MetaTrader 5 (MT5) Compatible', 'Unique Email License Key Lock', 'Auto-Spread Protection'],
    },
    {
      id: 'install-guide',
      title: 'Installation Instructions',
      badge: 'Step-by-Step',
      icon: BookOpen,
      color: 'from-blue-500 to-indigo-600',
      description: 'Clear, illustrated setup guide (PDF + HD Video Walkthrough) walking you through installing the EA file, configuring DLL permissions, and setting up push alerts.',
      features: ['5-Minute Fast Track Setup', 'Visual Drag-and-Drop Diagrams', 'Push Notifications Setup', 'VPS Installation Guide'],
    },
    {
      id: 'setup-guide',
      title: 'Recommended Setup Guide',
      badge: 'Risk & Strategy',
      icon: Settings2,
      color: 'from-amber-500 to-orange-600',
      description: 'Tested risk management presets (Conservative, Balanced, Aggressive), lot size scaling matrix, and optimal broker spread configurations for XAUUSD & major Forex pairs.',
      features: ['Preset Set Files (.set)', 'Max Drawdown Safeguards', 'News Filter Configuration', 'Lot Size Matrix Table'],
    },
    {
      id: 'support-info',
      title: 'Support Info & VIP Access',
      badge: '24/7 Assistance',
      icon: LifeBuoy,
      color: 'from-cyan-500 to-teal-600',
      description: 'Direct priority contact channels with our algorithmic engineering team, live ticket portal access, and invitation link to the BotVaultFX VIP Traders Telegram group.',
      features: ['1-on-1 VPS Setup Help', 'VIP Telegram Channel', 'Weekly Set File Updates', 'Dedicated Support Portal'],
    },
  ];

  const handleDownloadStarterPDF = (title: string, filename: string) => {
    // Generate a dummy downloadable text file representing the starter guide
    const content = `=====================================================
BOTVAULTFX EXPERT ADVISOR - PRE-SETUP STARTER KIT
=====================================================
Thank you for your purchase!
This document prepares your trading environment while your unique EA license key is compiled.

1. TRADING TERMINAL PREPARATION
   - Download MetaTrader 4 or MetaTrader 5 from your preferred broker.
   - Go to Tools -> Options -> Expert Advisors.
   - Check "Allow automated trading" and "Allow DLL imports".

2. RECOMMENDED BROKER SPECIFICATIONS
   - Account Type: ECN / Raw Spread (Spread under 1.2 pips)
   - Minimum Deposit: $200 (Cent Account) or $1,000 (Standard Account)
   - Leverage: 1:100 to 1:500

3. NEED IMMEDIATE HELP?
   - Support Email: delivery@botvaultfx.com
   - Website: https://botvaultfx.com

Thank you for choosing BotVaultFX!
The BotVaultFX Engineering Team
=====================================================`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadedItem(title);
    setTimeout(() => setDownloadedItem(null), 3000);
  };

  return (
    <section className="py-14 sm:py-20 bg-[#0B0F17] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Complete Delivery Bundle</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            While You Wait
          </h2>
          <p className="mt-3 text-base sm:text-lg text-gray-300">
            Once you receive your email, here is everything included in your complete <strong className="text-white">BotVaultFX Package</strong>:
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {bundleItems.map((item) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.id}
                className="bg-[#0E1420] border border-gray-800/90 rounded-2xl p-6 sm:p-8 hover:border-gray-700 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full pointer-events-none" />

                <div>
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} p-[1px] shadow-lg`}>
                      <div className="w-full h-full bg-[#0D131E] rounded-[15px] flex items-center justify-center text-white">
                        <IconComp className="w-6 h-6" />
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-900 border border-gray-800 text-gray-300">
                      {item.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-gray-300 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Feature Bullets */}
                  <div className="mt-5 pt-4 border-t border-gray-800/80">
                    <p className="text-xs font-mono uppercase text-gray-500 mb-3 tracking-wider">Key Inclusions:</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-300">
                      {item.features.map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Instant Download Action Banner */}
        <div className="mt-10 sm:mt-12 bg-gradient-to-r from-emerald-950/60 via-[#101827] to-cyan-950/40 border border-emerald-500/30 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 font-semibold uppercase tracking-wider">
              <FileText className="w-4 h-4" />
              <span>Instant Downloadable Asset</span>
            </div>
            <h4 className="text-xl font-bold text-white">
              Get Started Instantly: Download the Pre-Setup Starter Kit
            </h4>
            <p className="text-xs sm:text-sm text-gray-300 max-w-xl">
              Don't wait idle! Download our quick-start checklist to configure your MetaTrader terminal settings, leverage, and DLL permissions now.
            </p>
          </div>

          <button
            onClick={() => handleDownloadStarterPDF('Pre-Setup Kit', 'BotVaultFX_Pre_Setup_Kit.txt')}
            className="px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold text-sm flex items-center gap-2.5 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer shrink-0"
          >
            {downloadedItem === 'Pre-Setup Kit' ? (
              <>
                <Check className="w-5 h-5 text-gray-950" />
                <span>Downloaded!</span>
              </>
            ) : (
              <>
                <Download className="w-5 h-5 text-gray-950" />
                <span>Download Pre-Setup Kit (.TXT / PDF)</span>
              </>
            )}
          </button>
        </div>

      </div>
    </section>
  );
};
